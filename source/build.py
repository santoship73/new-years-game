import re,os,shutil
r=lambda p:open(p,encoding='utf8').read()
net=r('net.js');mare=r('mare.svg')
# marigold garland along the neck
import math
pts=[]
for i in range(15):
    t=i/14;x=(1-t)**2*196+2*(1-t)*t*250+t*t*452;y=(1-t)**2*330+2*(1-t)*t*640+t*t*470
    c='#ff9a00' if i%2 else '#ffc02e'
    pts.append(f'<g transform="translate({x:.0f} {y:.0f})"><circle r="23" fill="{c}"/><circle r="15" fill="none" stroke="#d96a00" stroke-width="4" stroke-dasharray="7 4"/><circle r="6" fill="#d96a00"/></g>')
for i in range(5): # sehra strings off the bridle
    x=440+i*24
    for j in range(3+i%2): pts.append(f'<circle cx="{x}" cy="{292+j*13+ (i*2)}" r="5.5" fill="{"#fff6ee" if j%2 else "#ffb21a"}" stroke="#d96a00" stroke-width="1.5"/>')
mare=mare.replace('<g id="beads"></g>',''.join(pts))
os.makedirs('../game',exist_ok=True)
d='../game/'
open(d+'index.html','w').write(r('phone.html').replace('//NET',net))
open(d+'tv.html','w').write(r('tv.html').replace('//QR\n',r('vendor/qrcode.js')).replace('//NET',net).replace('//QUESTIONS',r('questions.js')).replace('//MARE',mare))

import base64,glob
F='vendor/'
def face(n,w,p): return "@font-face{font-family:'%s';font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s)}"%(n,w,base64.b64encode(open(F+p,'rb').read()).decode())
css=face('Rozha One',400,'rozha-one-latin-400-normal.woff2')+''.join(face('Mukta',w,f'mukta-latin-{w}-normal.woff2') for w in(500,700,800))
for f in('index.html','tv.html'):
    s=open(d+f).read();s=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n','',s).replace('<style>','<style>\n'+css+'\n',1);open(d+f,'w').write(s)
