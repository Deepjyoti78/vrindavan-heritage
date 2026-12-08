from urllib.request import Request,urlopen
from urllib.parse import urljoin,urlsplit,unquote
from html.parser import HTMLParser
from pathlib import Path
import csv, re, hashlib
BASE='https://www.vhtofficial.com/'
ROOT=Path(__file__).resolve().parent/'Vrindavan_Heritage_Tower_Assets'
ROOT.mkdir(exist_ok=True)
seeds={'Tower_Renders':['images/archi_small-img.jpg','images/video_thumb.jpg','images/share_img_new.jpg','includefiles/menus/Ammenities.jpg','includefiles/news/Untitled_design_%281%29.jpg'], 'Logos':['includes/image/logo.png'], 'Architectural_Drawings':['asset/image/temple-1-left.jpg','asset/image/temple-1-right.jpg','includes/image/holy-2.png']+['includefiles/evolution/'+x+'.jpg' for x in ['a18','a21','a31','a41','a52','a6','a71','a81','a91','a101']]}
pages={'Homepage':'','Architecture':'architecture-of-vht','Gallery':'gallery','Skyscraper':'skyscraper-cultural-heritage','Exhibitions':'exhibitions-expos','Milestones':'journey-and-milestones','Accommodation':'guest-accommodation','Education':'cultural-education-centre','Biodiversity':'biodiversity-park'}
def get(url):
    with urlopen(Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=30) as r: return r.read(),r.headers.get_content_type()
class Parser(HTMLParser):
    def __init__(self): super().__init__(); self.urls=[]
    def handle_starttag(self,tag,attrs):
        for k,v in attrs:
            if not v: continue
            if k in ('src','href','data-src','data-original','data-lazy','poster','data-srcset','srcset','style'):
                self.urls.extend(re.findall(r'[^\s,\"\'()<>]+\.(?:jpe?g|png|webp|avif|gif|svg|pdf|mp4|webm|woff2?)(?:\?[^\s,\"\'()<>]*)?',v,re.I))
rows=[]; seen=set(); hashes=set()
def save(url,category):
    if url in seen: return
    seen.add(url)
    try:
        data,typ=get(url)
        if not (typ.startswith(('image/','video/','font/')) or typ in ('application/pdf','application/octet-stream','application/font-woff')): raise ValueError('Unexpected content: '+typ)
        h=hashlib.sha256(data).hexdigest()
        if h in hashes: return
        hashes.add(h)
        name=unquote(urlsplit(url).path.rsplit('/',1)[-1]); name=re.sub(r'[^\w.()-]+','_',name)
        dest=ROOT/category/name; dest.parent.mkdir(exist_ok=True,parents=True)
        if dest.exists(): dest=dest.with_name(dest.stem+'_'+h[:8]+dest.suffix)
        dest.write_bytes(data); rows.append([str(dest.relative_to(ROOT)),url,len(data),'Downloaded']); print('OK',dest.name)
    except Exception as e: rows.append(['',url,0,str(e)]); print('FAILED',url,e)
for cat,paths in seeds.items():
    for path in paths: save(urljoin(BASE,path),cat)
for cat,path in pages.items():
    try:
        url=urljoin(BASE,path); data,_=get(url); p=Parser(); p.feed(data.decode('utf-8','replace'))
        for item in p.urls:
            u=urljoin(url,item)
            if urlsplit(u).hostname in ('www.vhtofficial.com','vhtofficial.com'): save(u,cat)
    except Exception as e: print('Page failed',path,e)
with (ROOT/'asset_inventory.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f); w.writerow(['File','Source URL','Bytes','Status']); w.writerows(rows)
print('Finished:',ROOT)
