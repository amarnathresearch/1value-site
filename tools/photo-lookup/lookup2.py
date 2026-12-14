import json, urllib.request, urllib.parse, os, re, html
UA={"User-Agent":"1value-photo-lookup/1.0 (https://1value.in; contact via GitHub amarnathresearch)"}
def get(params):
    with urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(params),headers=UA),timeout=30) as r: return json.load(r)
def strip(s): return html.unescape(re.sub(r"<[^>]+>","",s or "")).strip()
OK=re.compile(r"^(CC BY(-SA)? [0-9.]+( [a-z]+)?|CC0|Public domain|GODL-India)$",re.I)
qs=json.load(open("queries.json")); out={}; os.makedirs("cands",exist_ok=True)
for uid,queries in qs.items():
    cands=[]
    for q in queries:
        d=get({"action":"query","generator":"search","gsrsearch":q+" filetype:bitmap","gsrnamespace":6,"gsrlimit":8,"prop":"imageinfo","iiprop":"extmetadata|url|size","iiurlwidth":320,"format":"json"})
        for p in sorted(d.get("query",{}).get("pages",{}).values(),key=lambda p:p.get("index",0)):
            ii=p["imageinfo"][0]; em=ii.get("extmetadata",{}); v=lambda k: strip(em.get(k,{}).get("value",""))
            lic=v("LicenseShortName")
            if not OK.match(lic) or ii.get("width",0)<800: continue
            if any(c["file"]==p["title"] for c in cands): continue
            cands.append({"file":p["title"][5:],"artist":v("Artist"),"license":lic,"licenseUrl":v("LicenseUrl"),"date":v("DateTimeOriginal"),"desc":v("ImageDescription")[:250],"w":ii["width"],"h":ii["height"],"page":ii["descriptionurl"],"thumb":ii["thumburl"]})
            if len(cands)>=6: break
        if len(cands)>=6: break
    for i,c in enumerate(cands):
        try:
            with urllib.request.urlopen(urllib.request.Request(c["thumb"],headers=UA),timeout=60) as r: open(f"cands/{uid}_{i}.jpg","wb").write(r.read())
        except Exception as e: c["thumbError"]=str(e)
    out[uid]=cands; print(uid,len(cands))
json.dump(out,open("cands.json","w"),indent=1,ensure_ascii=False)
