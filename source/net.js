/* Live link: a tiny MQTT 3.1.1 client over secure WebSocket. Every message goes through two public relays at once. */
const RELAYS=(new URLSearchParams(location.search).get('relay')||'wss://broker.emqx.io:8084/mqtt,wss://broker.hivemq.com:8884/mqtt').split(',');
const enc=new TextEncoder,dec=new TextDecoder;
const str=s=>{const b=enc.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,body)=>{let n=body.length,l=[];do{let d=n%128;n=Math.floor(n/128);l.push(n?d|128:d)}while(n);const o=new Uint8Array(1+l.length+body.length);o[0]=h;o.set(l,1);o.set(body,1+l.length);return o};
function link(room,me,them,onMsg,onUp){
  const base='kaun-banega-unicorn/v1/'+room+'/',socks=[];
  let bc=null;try{bc=new BroadcastChannel(base);bc.onmessage=e=>{if(e.data.to===me)onMsg(e.data.m)}}catch{}
  const up=()=>onUp&&onUp(socks.filter(s=>s.ok).length);
  RELAYS.forEach(url=>{
    const s={ok:false,ws:null,seen:0,wait:1000};socks.push(s);
    const go=()=>{
      let ws;try{ws=new WebSocket(url,'mqtt')}catch{return}
      s.ws=ws;s.at=Date.now();ws.binaryType='arraybuffer';let buf=new Uint8Array(0);
      ws.onopen=()=>ws.send(pkt(0x10,[...str('MQTT'),4,2,0,60,...str('kbu'+Math.random().toString(36).slice(2,12))]));
      ws.onmessage=e=>{
        s.seen=Date.now();const a=new Uint8Array(e.data),j=new Uint8Array(buf.length+a.length);j.set(buf);j.set(a,buf.length);buf=j;
        for(;;){
          if(buf.length<2)return;let n=0,m=1,i=1,b;do{if(i>=buf.length)return;b=buf[i++];n+=(b&127)*m;m*=128}while(b&128&&i<5);
          if(buf.length<i+n)return;const type=buf[0]>>4,p=buf.subarray(i,i+n);buf=buf.slice(i+n);
          if(type===2){if(p[1]){ws.close();return}ws.send(pkt(0x82,[0,1,...str(base+me),0]))}
          else if(type===9){s.ok=true;s.wait=1000;up()}
          else if(type===3){const t=(p[0]<<8)+p[1];try{onMsg(JSON.parse(dec.decode(p.subarray(2+t))))}catch(x){console.error(x)}}
        }};
      ws.onclose=()=>{if(s.ws!==ws)return;s.ok=false;up();setTimeout(go,s.wait);s.wait=Math.min(s.wait*1.6,8000)};
    };
    s.go=go;go();
  });
  setInterval(()=>socks.forEach(s=>{
    if(s.ok&&Date.now()-s.seen>40000){s.ws.close()}else if(s.ok)s.ws.send(new Uint8Array([0xC0,0]));
    else if(s.ws&&s.ws.readyState===0&&Date.now()-s.at>10000)s.ws.close();
  }),12000);
  return{send(m){const b=pkt(0x30,[...str(base+them),...enc.encode(JSON.stringify(m))]);
    socks.forEach(s=>{if(s.ok&&s.ws.readyState===1)s.ws.send(b)});if(bc)bc.postMessage({to:them,m})}};
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TRIBES=[['eng','Engineers'],['pm','Product'],['biz','Money and sales'],['wild','Wild cards']];
const STAGES=[[9000,'Unicorn'],[7000,'Soonicorn'],[5000,'Series B'],[3000,'Series A'],[1500,'Seed'],[500,'Angel round'],[0,'Bootstrapped']];
const stage=v=>STAGES.find(s=>v>=s[0])[1];
const cr=v=>'₹'+Math.round(v).toLocaleString('en-IN')+' Cr';
async function awake(){try{await navigator.wakeLock.request('screen')}catch{}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)awake()});
/* The guide on the first screen, TV and phones: six tickets [colour, name, line, pay, drawing] */
const TICKETS=[
['#ffb21a','Pitch Day','Films, as startups','₹250–500 Cr','<path d="M22 44h76v42H22z" fill="#2a0618"/><path d="M20 30l74-15 3 13-74 15z" fill="#2a0618"/><path d="M34 27l10 12M52 23l10 12M70 19l10 12" stroke="#fff6ee" stroke-width="7"/><path d="M32 76l16-13 12 8 26-19" fill="none" stroke="#ffb21a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M76 50h12v12" fill="none" stroke="#ffb21a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'],
['#ff8fb4','Gaana.exe','Hit songs, as code','₹250–500 Cr','<rect x="16" y="24" width="88" height="58" rx="8" fill="#2a0618"/><rect x="25" y="32" width="70" height="30" rx="4" fill="#fff6ee"/><circle cx="43" cy="47" r="9" fill="#c2104f"/><circle cx="77" cy="47" r="9" fill="#c2104f"/><circle cx="43" cy="47" r="3" fill="#fff6ee"/><circle cx="77" cy="47" r="3" fill="#fff6ee"/><path d="M50 74l-6 4 6 4M70 74l6 4-6 4" transform="translate(0 -6)" fill="none" stroke="#ff8fb4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'],
['#ffd9e6','Emoji Talkies','A film, told in emojis','₹250–500 Cr','<rect x="10" y="14" width="100" height="66" rx="8" fill="#2a0618"/><path d="M17 22h86M17 72h86" stroke="#fff6ee" stroke-width="6" stroke-dasharray="8 7"/><circle cx="37" cy="47" r="16" fill="#ffb21a"/><circle cx="83" cy="47" r="16" fill="#ffb21a"/><path d="M27 42l5-3 5 3M37 42l5-3 5 3" fill="none" stroke="#2a0618" stroke-width="3" stroke-linecap="round"/><path d="M28 49c2 10 16 10 18 0z" fill="#2a0618"/><path d="M83 57c-15-9-9-19 0-12 9-7 15 3 0 12z" fill="#c2104f"/>'],
['#6fd3c6','Bollywood Explains AI','Film scenes, decoded','₹250–500 Cr','<path d="M60 12v12" stroke="#2a0618" stroke-width="5"/><circle cx="60" cy="11" r="6" fill="#c2104f"/><rect x="28" y="23" width="64" height="60" rx="14" fill="#fff6ee"/><path d="M18 44h8v18h-8zM94 44h8v18h-8z" fill="#2a0618"/><path d="M32 39h56v6c0 13-24 15-26 2h-4c-2 13-26 11-26-2z" fill="#2a0618"/><path d="M39 43l9 0M69 43l9 0" stroke="#6fd3c6" stroke-width="4" stroke-linecap="round"/><path d="M47 69c8 6 18 6 26 0" fill="none" stroke="#2a0618" stroke-width="4" stroke-linecap="round"/>'],
['#d9c2ff','Meme Poora Karo','Finish the famous line','₹250–500 Cr','<path d="M10 14h72c6 0 10 4 10 10v28c0 6-4 10-10 10H44L28 78V62H18c-5 0-8-4-8-10z" fill="#2a0618"/><path d="M26 32h34M26 45h20" stroke="#fff6ee" stroke-width="7" stroke-linecap="round"/><circle cx="58" cy="45" r="4" fill="#ffb21a"/><circle cx="70" cy="45" r="4" fill="#ffb21a"/><path d="M66 56h36c6 0 9 4 9 9v11c0 5-3 9-9 9H78c-7 0-12-4-12-9z" fill="#c2104f"/><path d="M80 70c0-9 14-9 14-1 0 5-7 5-7 9" transform="translate(1 -1) scale(1 .85) translate(0 11)" fill="none" stroke="#fff6ee" stroke-width="5" stroke-linecap="round"/>'],
['#f4e3c1','Invest Ya Pass','Shark Tank US pitches','₹250–500 Cr','<path d="M34 64C36 34 56 14 84 10c-8 18-6 36 4 54z" fill="#2a0618"/><path d="M48 58c3-16 12-28 24-35" fill="none" stroke="#7a5a6c" stroke-width="5" stroke-linecap="round"/><path d="M8 62c10-9 18-9 26 0s16 9 26 0 16-9 26 0 16 9 26 0v24H8z" fill="#00857a"/><path d="M8 74c10-9 18-9 26 0s16 9 26 0 16-9 26 0 16 9 26 0" fill="none" stroke="#6fd3c6" stroke-width="4"/>'],
['#a9c8ff','Home Ground','A question made for you','Double for you','<path d="M28 48h64v38H28z" fill="#00857a"/><path d="M16 52L60 14l44 38z" fill="#2a0618"/><path d="M50 86V64c0-14 20-14 20 0v22z" fill="#ffb21a"/><path d="M20 53c5 11 14 11 20 1c5 10 15 10 20 0c5 10 15 10 20 0c6 10 15 10 20-1" fill="none" stroke="#ff8a00" stroke-width="6" stroke-dasharray="1 8" stroke-linecap="round"/>'],
['#ff7a45','Hot Seat','Predict a friend’s pick','₹400 Cr','<path d="M60 0L102 90H18z" fill="#fff6ee" opacity=".55"/><path d="M38 24c0-10 44-10 44 0v34H38z" fill="#c2104f"/><path d="M26 44c0-8 13-8 13 0v14h42V44c0-8 13-8 13 0v32H26z" fill="#2a0618"/><path d="M34 76h7v10h-7zM79 76h7v10h-7z" fill="#2a0618"/><circle cx="52" cy="36" r="3" fill="#ffb21a"/><circle cx="68" cy="36" r="3" fill="#ffb21a"/>'],
['#c6e05a','The last question','Bet your crores on it','All or nothing','<ellipse cx="42" cy="80" rx="26" ry="8" fill="#c76a00"/><path d="M16 68h52v12H16z" fill="#c76a00"/><ellipse cx="42" cy="68" rx="26" ry="8" fill="#ffb21a"/><path d="M16 56h52v12H16z" fill="#e88400"/><ellipse cx="42" cy="56" rx="26" ry="8" fill="#ffd36b"/><circle cx="76" cy="36" r="26" fill="#ffb21a"/><circle cx="76" cy="36" r="20" fill="none" stroke="#c76a00" stroke-width="3"/><path d="M67 24h18M67 32h18M69 24c14 0 14 16 0 16h-2l15 12" fill="none" stroke="#2a0618" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>']];
const guide=()=>`<div class="tix">${TICKETS.map(t=>`<div class="tk" style="background:${t[0]}"><div class="art"><svg viewBox="0 0 120 92" aria-hidden="true">${t[4]}</svg></div><h2>${t[1]}</h2><p>${t[2]}</p><strong>${t[3]}</strong></div>`).join('')}<p class="tip"><b>Lock faster, earn more.</b> Three right in a row adds ₹100 Cr. A wrong answer costs nothing until the last bet.</p></div>`;
