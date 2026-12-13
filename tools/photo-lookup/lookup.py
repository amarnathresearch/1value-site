import json, urllib.request, urllib.parse, os, re, html
UA={"User-Agent":"1value-photo-lookup/1.0 (https://1value.in; contact via GitHub amarnathresearch)"}
def get(url,params):
    q=urllib.parse.urlencode(params)
    with urllib.request.urlopen(urllib.request.Request(url+"?"+q,headers=UA),timeout=30) as r: return json.load(r)
def strip(s): return html.unescape(re.sub(r"<[^>]+>","",s or "")).strip()
arts=json.load(open("articles.json")); out={}
os.makedirs("thumbs",exist_ok=True)
for uid,titles in arts.items():
    rec={"tried":titles}
    for t in titles:
        d=get("https://en.wikipedia.org/w/api.php",{"action":"query","titles":t,"prop":"pageimages","piprop":"name","pilicense":"free","redirects":1,"format":"json"})
        pages=d["query"].get("pages",{})
        name=next((p.get("pageimage") for p in pages.values() if p.get("pageimage")),None)
        if not name: continue
        m=get("https://commons.wikimedia.org/w/api.php",{"action":"query","titles":"File:"+name,"prop":"imageinfo","iiprop":"extmetadata|url|size","iiurlwidth":640,"format":"json"})
        pg=next(iter(m["query"]["pages"].values()))
        if "imageinfo" not in pg: continue
        ii=pg["imageinfo"][0]; em=ii.get("extmetadata",{})
        v=lambda k: strip(em.get(k,{}).get("value",""))
        rec.update({"article":t,"file":name,"artist":v("Artist"),"credit":v("Credit"),"license":v("LicenseShortName"),"licenseUrl":v("LicenseUrl"),"date":v("DateTimeOriginal"),"desc":v("ImageDescription")[:300],"categories":v("Categories")[:300],"w":ii.get("width"),"h":ii.get("height"),"page":ii.get("descriptionurl")})
        try:
            with urllib.request.urlopen(urllib.request.Request(ii["thumburl"],headers=UA),timeout=60) as r: open("thumbs/"+uid+".jpg","wb").write(r.read())
        except Exception as e: rec["thumbError"]=str(e)
        break
    out[uid]=rec; print(uid, rec.get("file"), rec.get("license"))
json.dump(out,open("photos.json","w"),indent=1,ensure_ascii=False)
