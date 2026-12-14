<?php
/*
 * 1value visit counter. One PHP file, stores counts in SQLite next to it.
 * Runs on any host with PHP 7.4+ and the pdo_sqlite extension (most shared hosting and any VPS).
 *
 *   POST counter.php?hit=/story/tn-2026-003/slug/   counts one visit, returns {"path":..,"visits":N}
 *   GET  counter.php?get=/story/a/,/person/1/b/     returns {"/story/a/":N, ...}  (up to 50 paths)
 *   GET  counter.php?stats=1&key=YOUR_KEY           private page: every page by visits
 *
 * A visit is counted once per visitor, per page, per day. Visitors are told apart by a salted hash
 * of IP address + browser that changes every day; no IP address is ever stored.
 * English and Tamil pages share one count (/ta/story/... counts as /story/...).
 */

// ---- settings: edit these two lines ----
const ADMIN_KEY = 'CHANGE-ME-to-a-long-random-string';   // needed to open the private stats page
const ALLOWED_ORIGINS = ['https://1value.in', 'https://www.1value.in'];
// ----------------------------------------

// The counts are kept outside the public web folder when the host allows it, so nobody can download them.
define('DB_FILE', is_writable(dirname(__DIR__)) ? dirname(__DIR__) . '/1value-counter-data/visits.sqlite' : __DIR__ . '/counter-data/visits.sqlite');

function out($code, $data) { http_response_code($code); header('Content-Type: application/json'); echo json_encode($data); exit; }

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ALLOWED_ORIGINS, true)) {
  header('Access-Control-Allow-Origin: ' . $origin);
  header('Vary: Origin');
  header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
}
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') { http_response_code(204); exit; }
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function db() {
  static $pdo = null; if ($pdo) return $pdo;
  if (!is_dir(dirname(DB_FILE))) { mkdir(dirname(DB_FILE), 0700, true); file_put_contents(dirname(DB_FILE) . '/.htaccess', "Require all denied\nDeny from all\n"); }
  $pdo = new PDO('sqlite:' . DB_FILE, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
  $pdo->exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=3000;
    CREATE TABLE IF NOT EXISTS pages (path TEXT PRIMARY KEY, visits INTEGER NOT NULL DEFAULT 0, first_day TEXT, last_day TEXT);
    CREATE TABLE IF NOT EXISTS daily (path TEXT, day TEXT, visits INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (path, day));
    CREATE TABLE IF NOT EXISTS seen (h TEXT PRIMARY KEY, day TEXT);
    CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT);');
  return $pdo;
}

// Only story and person pages are counted. Returns the shared English path, or null.
function clean_path($p) {
  $p = strtolower(trim((string)$p));
  $p = preg_replace('#^https?://[^/]+#', '', $p);
  $p = preg_replace('#[?\#].*$#', '', $p);
  $p = preg_replace('#^/ta/#', '/', $p);
  if (strlen($p) > 200) return null;
  return preg_match('#^/(story|person)/[a-z0-9-]+/[a-z0-9-]*/?$#', $p) ? rtrim($p, '/') . '/' : null;
}

function daily_salt($pdo, $day) {
  $row = $pdo->query("SELECT v FROM meta WHERE k='salt'")->fetchColumn();
  if ($row && substr($row, 0, 10) === $day) return substr($row, 11);
  $salt = bin2hex(random_bytes(16));
  $pdo->prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('salt', ?)")->execute(["$day $salt"]);
  $pdo->prepare('DELETE FROM seen WHERE day < ?')->execute([$day]);     // yesterday's visitors are forgotten
  return $salt;
}

function counts($pdo, $paths) {
  $res = array_fill_keys($paths, 0);
  if (!$paths) return $res;
  $q = $pdo->prepare('SELECT path, visits FROM pages WHERE path IN (' . implode(',', array_fill(0, count($paths), '?')) . ')');
  $q->execute($paths);
  foreach ($q->fetchAll(PDO::FETCH_NUM) as [$p, $n]) $res[$p] = (int)$n;
  return $res;
}

date_default_timezone_set('Asia/Kolkata');
$day = date('Y-m-d');

// ---- count a visit ----
if (isset($_GET['hit'])) {
  if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['error' => 'use POST']);
  if ($origin && !in_array($origin, ALLOWED_ORIGINS, true)) out(403, ['error' => 'origin']);
  $path = clean_path($_GET['hit']);
  if (!$path) out(400, ['error' => 'path']);
  $pdo = db();
  $ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
  $isBot = $ua === '' || preg_match('/bot|crawl|spider|slurp|preview|fetch|headless|python|curl|wget/i', $ua);
  if (!$isBot) {
    $h = hash('sha256', daily_salt($pdo, $day) . '|' . ($_SERVER['REMOTE_ADDR'] ?? '') . '|' . $ua . '|' . $path);
    $ins = $pdo->prepare('INSERT OR IGNORE INTO seen (h, day) VALUES (?, ?)');
    $ins->execute([$h, $day]);
    if ($ins->rowCount() === 1) {
      $pdo->prepare('INSERT INTO pages (path, visits, first_day, last_day) VALUES (?, 1, ?, ?)
                     ON CONFLICT(path) DO UPDATE SET visits = visits + 1, last_day = excluded.last_day')->execute([$path, $day, $day]);
      $pdo->prepare('INSERT INTO daily (path, day, visits) VALUES (?, ?, 1)
                     ON CONFLICT(path, day) DO UPDATE SET visits = visits + 1')->execute([$path, $day]);
    }
  }
  out(200, ['path' => $path, 'visits' => counts($pdo, [$path])[$path]]);
}

// ---- read counts ----
if (isset($_GET['get'])) {
  $paths = array_values(array_unique(array_filter(array_map('clean_path', array_slice(explode(',', $_GET['get']), 0, 50)))));
  out(200, counts(db(), $paths));
}

// ---- private stats page ----
if (isset($_GET['stats'])) {
  header('Content-Type: text/html; charset=utf-8');
  header('X-Robots-Tag: noindex');
  if (ADMIN_KEY === 'CHANGE-ME-to-a-long-random-string' || !hash_equals(ADMIN_KEY, (string)($_GET['key'] ?? ''))) { http_response_code(403); echo 'Not allowed.'; exit; }
  $pdo = db();
  $kind = in_array($_GET['kind'] ?? '', ['story', 'person'], true) ? $_GET['kind'] : '';
  $since7 = date('Y-m-d', strtotime('-6 days'));
  $sql = "SELECT p.path, p.visits, p.first_day, p.last_day,
            COALESCE((SELECT visits FROM daily d WHERE d.path = p.path AND d.day = :today), 0) AS today,
            COALESCE((SELECT SUM(visits) FROM daily d WHERE d.path = p.path AND d.day >= :since7), 0) AS week
          FROM pages p " . ($kind ? "WHERE p.path LIKE :k " : '') . "ORDER BY p.visits DESC LIMIT 1000";
  $q = $pdo->prepare($sql);
  $args = [':today' => $day, ':since7' => $since7]; if ($kind) $args[':k'] = "/$kind/%";
  $q->execute($args);
  $rows = $q->fetchAll(PDO::FETCH_ASSOC);
  $tot = $pdo->query('SELECT COALESCE(SUM(visits),0) FROM pages')->fetchColumn();
  $tToday = $pdo->prepare('SELECT COALESCE(SUM(visits),0) FROM daily WHERE day = ?'); $tToday->execute([$day]);
  $days = $pdo->prepare('SELECT day, SUM(visits) FROM daily WHERE day >= ? GROUP BY day ORDER BY day'); $days->execute([date('Y-m-d', strtotime('-29 days'))]);
  $days = $days->fetchAll(PDO::FETCH_NUM); $max = max(array_merge([1], array_column($days, 1)));
  $e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES);
  $key = $e($_GET['key']);
  echo "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><meta name=robots content=noindex><title>1value visits</title>
  <style>body{font:15px/1.45 system-ui,sans-serif;margin:0 auto;max-width:960px;padding:20px;color:#1d1b17;background:#FBF8F2}
  h1{font-size:22px;margin:0 0 4px}.k{display:flex;gap:12px;flex-wrap:wrap;margin:14px 0}.k div{background:#fff;border:1px solid #E6DED0;border-radius:10px;padding:10px 14px}
  .k b{display:block;font-size:22px}.k span{font-size:12px;color:#6B6356;text-transform:uppercase;letter-spacing:.04em}
  .bars{display:flex;align-items:flex-end;gap:3px;height:80px;margin:8px 0 18px}.bars i{flex:1;max-width:28px;background:#B3261E;border-radius:3px 3px 0 0;min-height:2px}
  nav a{margin-right:12px;color:#B3261E}table{width:100%;border-collapse:collapse;background:#fff}td,th{padding:7px 8px;border-bottom:1px solid #EEE7DA;text-align:left}
  td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}a{color:#1d1b17}</style>
  <h1>1value visits</h1><p style='color:#6B6356;margin:0'>One visit = one visitor on one page on one day. English and Tamil are added together.</p>
  <div class=k><div><span>All time</span><b>" . number_format($tot) . "</b></div><div><span>Today</span><b>" . number_format($tToday->fetchColumn()) . "</b></div><div><span>Pages counted</span><b>" . number_format($pdo->query('SELECT COUNT(*) FROM pages')->fetchColumn()) . "</b></div></div>
  <p style='margin:0;color:#6B6356;font-size:13px'>Last 30 days</p><div class=bars>";
  foreach ($days as [$d, $n]) echo "<i title='" . $e("$d: $n") . "' style='height:" . round(100 * $n / $max) . "%'></i>";
  echo "</div><nav><a href='?stats=1&key=$key'>All pages</a><a href='?stats=1&key=$key&kind=story'>Stories</a><a href='?stats=1&key=$key&kind=person'>People</a></nav>
  <table><tr><th>#</th><th>Page</th><th class=n>Today</th><th class=n>7 days</th><th class=n>All time</th><th>Since</th></tr>";
  foreach ($rows as $i => $r) {
    $label = preg_replace('#^/(story|person)/([^/]+)/([^/]*)/$#', '$1 $2 · $3', $r['path']);
    echo '<tr><td>' . ($i + 1) . "</td><td><a href='https://1value.in" . $e($r['path']) . "'>" . $e($label) . '</a></td><td class=n>' . $r['today'] . '</td><td class=n>' . $r['week'] . '</td><td class=n>' . number_format($r['visits']) . '</td><td>' . $e($r['first_day']) . '</td></tr>';
  }
  echo '</table>';
  exit;
}

out(400, ['error' => 'use ?hit=, ?get= or ?stats=']);
