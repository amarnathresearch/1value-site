import json, urllib.request, urllib.parse
UA={"User-Agent":"1value-photo-lookup/1.0 (https://1value.in)"}
files=["File:Kandiyur_vimana.jpg"]
q=urllib.parse.urlencode({"action":"query","titles":"|".join(files),"prop":"categories|imageinfo","iiprop":"extmetadata","cllimit":50,"format":"json"})
with urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+q,headers=UA)) as r: d=json.load(r)
json.dump(d,open("cats.json","w"),indent=1)
