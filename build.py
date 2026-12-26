"""python build.py → docs/（GitHub Pages 預覽站）、dist/（網站資料夾）＋ dist/勁香團首頁-單檔預覽.html"""
import json,re,subprocess,base64,os,shutil,sys,html
S=os.environ.get('TOOLS','.tools').rstrip('/')+'/'  # esbuild 與原始字型檔所在資料夾
D=json.load(open('src/data.json')); L=json.load(open('src/logo.json')); T=open('src/index.html').read(); C=open('src/style.css').read()
logo=f'<svg viewBox="0 0 {L["w"]} {L["h"]}" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="{L["d"]}"/></svg>'
e=html.escape
ser=''.join(f'<li><a href="{s["u"]}" style="--k:{s["c"]}">{e("".join(s["l"]).replace("TOP 40","TOP 40 ").replace("No.1"," No.1"))}</a></li>' for s in D['series'])
shop=''.join(f'<li><a href="{p["u"]}"><div class="im"><img src="assets/pd_{p["id"]}.webp" alt="{e(p["o"]+" "+p["n"])} 商品海報" loading="lazy" decoding="async"></div><div class="tx"><p class="o">{p["o"]}</p><h3>{e(p["n"])}</h3><p class="m">{p["alt"]}　{p["pr"]}</p><p>{p["fl"]}</p><p class="pr">{p["p"]}<small>{p["q"]}</small></p></div></a></li>' for p in D['shop'])
T=T.replace('<!--LOGO-->',logo).replace('<!--SERIES-->',ser).replace('<!--SHOP-->',shop)
if '--fonts' in sys.argv or not os.path.exists('assets/fonts/serif.woff2'):
    os.makedirs('assets/fonts',exist_ok=True)
    chars=''.join(sorted(set(T+open('src/scenes/descent.js').read()+''.join(''.join(s['l']) for s in D['series'])+''.join(map(chr,range(32,127)))+'–—…・．、。，；：？！「」（）©')))
    open(S+'chars.txt','w').write(chars)
    from fontTools.ttLib import TTFont; from fontTools.varLib.instancer import instantiateVariableFont
    for w in (500,700):
        f=S+f'tgz/Sans-{w}.ttf'
        if not os.path.exists(f): instantiateVariableFont(TTFont(S+'tgz/NotoSansTC.ttf'),{'wght':w}).save(f)
    J=[(S+'tgz/NotoSerifTC-900.ttf','serif'),(S+'tgz/Sans-500.ttf','sans500'),(S+'tgz/Sans-700.ttf','sans700'),(S+'tgz/LondrinaSolid-Black.ttf','cut')]
    for p in [subprocess.Popen([os.path.dirname(sys.executable)+'/pyftsubset',a,'--text-file='+S+'chars.txt','--flavor=woff2','--layout-features=*',f'--output-file=assets/fonts/{b}.woff2']) for a,b in J]: p.wait()
os.makedirs('dist/assets',exist_ok=True)
subprocess.run([S+'esbuild','src/main.js','--define:TIGER=false','--bundle','--minify','--format=iife','--target=es2022','--alias:three=./vendor/three/three.module.js','--alias:lenis=./vendor/lenis/lenis.mjs','--outfile=dist/app.js','--log-level=warning','--legal-comments=none'],check=True)
shutil.copytree('assets','dist/assets',dirs_exist_ok=True)
open('dist/style.css','w').write(C)
open('dist/index.html','w').write(T.replace('<!--CSS-->','<link rel="stylesheet" href="style.css">').replace('<!--JS-->','<script src="app.js"></script>'))
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
C1=re.sub(r'url\((assets/fonts/[^)]+)\)',lambda m:f'url(data:font/woff2;base64,{b(m[1])})',C)
T1=re.sub(r'src="(assets/[^"]+\.webp)"',lambda m:f'src="data:image/webp;base64,{b(m[1])}"',T)
A={n:'data:image/webp;base64,'+b(f'assets/{n}.webp') for n in ('ethiopia','sidama','kenya','colombia','costarica','machine')}
js=open('dist/app.js').read().replace('</script','<\\/script')
one=T1.replace('<!--CSS-->','<style>'+C1+'</style>').replace('<!--JS-->','<script>window.__A='+json.dumps(A)+'</script><script>'+js+'</script>')
open('dist/勁香團首頁-單檔預覽.html','w').write(one)
print({f:os.path.getsize('dist/'+f)//1024 for f in ('app.js','index.html','style.css','勁香團首頁-單檔預覽.html')},'KB', {f:os.path.getsize('assets/fonts/'+f)//1024 for f in os.listdir('assets/fonts')})

# GitHub Pages 預覽站：同一頁，標明預覽稿、不讓搜尋引擎收錄，免得和正式官網打架
P=open('dist/index.html').read()
P=re.sub(r'<title>.*?</title>','<title>勁香團首頁預覽稿</title>\n<meta name="robots" content="noindex,nofollow">',P,count=1); assert 'noindex' in P
import hashlib  # 版本號：更新後一重新整理就是新的，不會新舊混用
for f in ('app.js','style.css'):
    n=P.count(f'"{f}"'); assert n==1,(f,n); P=P.replace(f'"{f}"',f'"{f}?v={hashlib.sha256(open("dist/"+f,"rb").read()).hexdigest()[:8]}"')
os.makedirs('docs',exist_ok=True); shutil.copytree('assets','docs/assets',dirs_exist_ok=True)
for f in ('app.js','style.css'): shutil.copy('dist/'+f,'docs/'+f)
open('docs/index.html','w').write(P); open('docs/.nojekyll','w').close()

# ---------- 虎袋版：同一套場景，配色與主角換成銀色豆袋 → dist/tiger、docs/tiger ----------
def swap(t,pairs):
    for a,c in pairs:
        assert t.count(a)>=1,a; t=t.replace(a,c)
    return t
os.makedirs('dist/tiger',exist_ok=True)
subprocess.run([S+'esbuild','src/main.js','--define:TIGER=true','--bundle','--minify','--format=iife','--target=es2022','--alias:three=./vendor/three/three.module.js','--alias:lenis=./vendor/lenis/lenis.mjs','--outfile=dist/tiger/app.js','--log-level=warning','--legal-comments=none'],check=True)
V=swap(T,[('content="#fff0d2"','content="#e4e8ee"'),("fill='%23c4161c'","fill='%231c3a9e'"),('src="assets/','src="../assets/'),
 ('--c:#bf2f2a','--c:#1c3a9e'),('--c:#c9341f','--c:#1c3a9e'),('--c:#1d3f94','--c:#1c3a9e'),('--c:#1d6a4b','--c:#1c3a9e'),
 ('往下滑，打開它','往下滑，跟他們出發'),('>跟著牠，<','>跟著他們，<'),
 ('保住剛到港的新鮮。</p>','保住剛到港的新鮮。到你手上時，裝的是這隻老虎。</p>')])
if '--fonts' in sys.argv or not os.path.exists('assets-tiger/fonts/serif.woff2'):
    os.makedirs('assets-tiger/fonts',exist_ok=True); open(S+'chars-tiger.txt','w').write(''.join(sorted(set(V+open(S+'chars.txt').read()))))
    for a,f in ((S+'tgz/NotoSerifTC-900.ttf','serif'),(S+'tgz/Sans-500.ttf','sans500'),(S+'tgz/Sans-700.ttf','sans700')):
        subprocess.run([os.path.dirname(sys.executable)+'/pyftsubset',a,'--text-file='+S+'chars-tiger.txt','--flavor=woff2','--layout-features=*',f'--output-file=assets-tiger/fonts/{f}.woff2'],check=True)
VC=C.replace('url(assets/fonts/cut','url(../assets/fonts/cut').replace('url(assets/fonts/','url(fonts/')+open('src/tiger.css').read()
for d in ('dist/tiger','docs/tiger'):
    shutil.copytree('assets-tiger',d,dirs_exist_ok=True); open(d+'/style.css','w').write(VC)
    if d!='dist/tiger': shutil.copy('dist/tiger/app.js',d+'/app.js')
h=lambda f:hashlib.sha256(open('dist/tiger/'+f,'rb').read()).hexdigest()[:8]
V=V.replace('<!--CSS-->',f'<link rel="stylesheet" href="style.css?v={h("style.css")}">').replace('<!--JS-->',f'<script src="app.js?v={h("app.js")}"></script>')
V=re.sub(r'<title>.*?</title>','<title>勁香團首頁預覽稿・虎袋版</title>\n<meta name="robots" content="noindex,nofollow">',V,count=1); assert 'noindex' in V
for d in ('dist/tiger','docs/tiger'): open(d+'/index.html','w').write(V)
print('tiger',{f:os.path.getsize('dist/tiger/'+f)//1024 for f in ('app.js','style.css','foil.webp')},'KB')
