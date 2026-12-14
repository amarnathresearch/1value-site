# 1value visit counter

`counter.php` counts visits to story and person pages and shows the totals on 1value.in.
It is one PHP file that keeps its numbers in a small SQLite database. No outside service is used.

## Put it on your server

1. Needs PHP 7.4 or newer with `pdo_sqlite` (installed on almost every PHP host).
2. Open `counter.php` and change `ADMIN_KEY` to a long random password of your own.
3. Upload `counter.php` to your server, for example as `https://stats.1value.in/counter.php`.
   It must be served over **https**, or browsers on 1value.in will block it.
4. In `build.js`, set `COUNTER_URL` to that address and publish the site.

The database is created by itself on the first visit, one folder above `counter.php` when the host
allows it (`1value-counter-data/`), so it can't be downloaded. If it lands next to `counter.php`
instead (`counter-data/`), Apache hosts block it with the included `.htaccess`; on nginx add
`location ^~ /counter-data/ { deny all; }`.

## See the numbers

Open `https://YOUR-SERVER/counter.php?stats=1&key=YOUR_ADMIN_KEY`.
It shows totals, the last 30 days and every story and person page by visits, with Stories and People filters.

## How a visit is counted

- One visitor on one page on one day counts once. English and Tamil pages share one count.
- Search-engine bots and empty browser names are not counted.
- No IP address is stored. Visitors are told apart for one day by a salted hash; the salt and the hashes are deleted the next day.
- Pages show their count once it reaches `SHOW_VIEWS_FROM` in `build.js` (100).
