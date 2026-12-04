/* ================= DigiSapienHR · Tek Bir Tık · course logic ================= */
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const h=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild;};
const ICON={
  mail:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  chat:'<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12z"/></svg>',
  web:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  files:'<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  sound:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>',
  shield:'<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M12 8v5M12 16h.01"/></svg>',
  check:'<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  reply:'<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 5 5v6"/></svg>',
  fwd:'<svg viewBox="0 0 24 24"><path d="m15 14 5-5-5-5"/><path d="M20 9H9a5 5 0 0 0-5 5v6"/></svg>',
  del:'<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  chev:'<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  bld:'<svg viewBox="0 0 24 24"><path d="M4 21V5l8-2v18M12 9h8v12M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01"/></svg>',
  globe:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/></svg>',
  lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  inbox:'<svg viewBox="0 0 24 24"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/></svg>',
  search:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  warn:'<svg viewBox="0 0 24 24"><path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/></svg>'
};

/* ---------- stage scaling ---------- */
function fit(){const s=Math.min(innerWidth/1280,innerHeight/720)*.98;$('#stage').style.transform=`translate(-50%,-50%) scale(${Math.min(s,1.6)})`;
  const r=$('#rotate'); if(r) r.classList.toggle('show', !rotDismissed && innerHeight>innerWidth && innerWidth<760);}
let rotDismissed=false;
document.body.insertAdjacentHTML('beforeend',`<div id="rotate"><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg><b data-tr="Telefonunu yatay çevir" data-en="Turn your phone sideways"></b><p data-tr="Bu eğitim yatay ekranda en iyi görünür. En iyi deneyim için bilgisayar önerilir." data-en="This course looks best in landscape. A computer is recommended for the best experience."></p><button type="button" data-tr="Yine de devam et" data-en="Continue anyway"></button></div>`);
document.querySelector('#rotate button').addEventListener('click',()=>{rotDismissed=true;fit();});
const TOUCH=matchMedia('(hover: none)').matches;
addEventListener('resize',fit);fit();

/* ---------- sound (synthesised, no files) ---------- */
const AU={ctx:null,muted:false,
  c(){ if(!this.ctx){ try{ this.ctx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(this.ctx&&this.ctx.state==='suspended') this.ctx.resume(); return this.ctx; },
  tone(f,d=.12,type='sine',g=.12,when=0,f2){ if(this.muted) return; const c=this.c(); if(!c) return; const t=c.currentTime+when, o=c.createOscillator(), a=c.createGain();
    o.type=type; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d); a.gain.setValueAtTime(0,t); a.gain.linearRampToValueAtTime(g,t+.01); a.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(a).connect(c.destination); o.start(t); o.stop(t+d+.02); },
  noise(d=.2,g=.1,lp=2000){ if(this.muted) return; const c=this.c(); if(!c) return; const n=c.sampleRate*d, b=c.createBuffer(1,n,c.sampleRate), x=b.getChannelData(0); for(let i=0;i<n;i++) x[i]=(Math.random()*2-1)*(1-i/n);
    const s=c.createBufferSource(); s.buffer=b; const f=c.createBiquadFilter(); f.type='lowpass'; f.frequency.value=lp; const a=c.createGain(); a.gain.value=g; s.connect(f).connect(a).connect(c.destination); s.start(); },
  click(){this.tone(1800,.03,'square',.03);},
  notify(){this.tone(880,.18,'sine',.12);this.tone(1318,.25,'sine',.1,.09);},
  ding(){this.tone(988,.2,'triangle',.12);this.tone(1480,.3,'triangle',.1,.08);},
  whoosh(){this.noise(.45,.12,1400);this.tone(600,.4,'sine',.05,0,180);},
  chime(){[523,659,784,1046].forEach((f,i)=>this.tone(f,.6,'sine',.07,i*.12));},
  type(){this.tone(2600+Math.random()*600,.015,'square',.015);},
  glitch(){this.noise(.9,.25,6000);this.tone(90,.9,'sawtooth',.18,0,40);for(let i=0;i<6;i++)this.tone(200+Math.random()*900,.06,'square',.05,i*.09);},
  boom(){this.tone(70,1.1,'sine',.35,0,30);this.noise(.6,.2,900);},
  swell(){this.tone(220,1.2,'sine',.06,0,440);}
};

/* ---------- state ---------- */
SCORM.init();
let data=SCORM.load(); let L=data.lang||'tr';
const nm=SCORM.learnerName();
const slug=s=>s.toLowerCase().replace(/ç/g,'c').replace(/ğ/g,'g').replace(/[ıi̇]/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z0-9]+/g,'.').replace(/^\.|\.$/g,'');
const ME=()=>({first:'Nis', email:'nis@digisapienhr.com', initials:'N', display:'Nis'});
const S=()=>STR[L];
function persist(extra){Object.assign(data,extra||{},{lang:L});SCORM.save(data);}

/* ---------- navigation ---------- */
const ORDER=['s-start','s-video','s-brief','s-sim','s-debrief','s-close'];
let cur='s-start';
function go(id){ $$('.screen').forEach(s=>s.classList.toggle('on',s.id===id)); cur=id;
  const tb=$('#topbar'); tb.classList.toggle('off',id==='s-start'||id==='s-sim');
  const idx={'s-ov':0,'s-video':1,'s-brief':2,'s-sim':2,'s-debrief':3,'s-close':3}[id]??0;
  $$('#steps .step').forEach((st,i)=>{st.classList.toggle('on',i===idx);st.classList.toggle('done',i<idx);});
  const step={'s-video':'video','s-brief':'brief','s-sim':'brief','s-debrief':'debrief','s-close':'close'}[id]; if(step){persist({step}); SCORM.set('cmi.core.lesson_location',step);} }

/* ---------- static text ---------- */
function renderText(){ const t=S(); document.documentElement.lang=L; document.title=(L==='tr'?'Tek Bir Tık':'One Single Click')+' · DigiSapienHR';
  $('#tb-course').textContent=t.course;
  $('#steps').innerHTML=t.steps.map((s,i)=>`<div class="step"><i>${i+1}</i>${s}</div>`).join('');
  $('#st-pill').textContent=t.start.pill; $('#st-title').textContent=t.start.title; $('#st-sub').textContent=t.start.sub; $('#st-lang').textContent=t.start.lang;
  const oi=[ICON.clock,ICON.inbox,ICON.check];
  $('#st-obj').innerHTML=t.start.obj.map((o,i)=>`<div class="obj"><b>${oi[i]}</b><span>${o}</span></div>`).join('');
  const o=t.ov; $('#ov-title').textContent=o.title; ['whyK','why','objK','objLead','flowK','total','doneK'].forEach(k=>$('#ov-'+k).textContent=o[k]); $('#ov-done').innerHTML=o.done;
  $('#ov-obj').innerHTML=o.obj.map(x=>`<li><span>${x}</span></li>`).join('');
  $('#ov-flow').innerHTML=o.flow.map((f,i)=>`<div class="fstep"><div class="n">${i+1}</div><div><div class="v">${f[0]} · <span>${f[1]}</span></div><div class="d">${f[3]}</div></div><div class="t">${f[2]}</div></div>`).join('');
  $('#ov-tips').innerHTML=`<span>${ICON.sound}${o.tips[0]}</span><span>${ICON.clock}${o.tips[1]}</span>`; $('#ov-go span').textContent=o.go;
  $('#st-go span').textContent=t.start.go; $('#st-meta').textContent=t.start.meta; $('#st-resume button').textContent=t.start.resume;
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===L));
  $('#v-speedlbl').textContent=t.video.speed; $('#v-title').textContent=t.video.title; $('#v-sub').textContent=t.video.sub; $('#vplay .lbl').textContent=t.video.play; $('#v-skip').textContent=t.video.skip;
  $('#v-next span').textContent=videoDone?t.video.next:t.video.wait;
  $('#b-pill').textContent=t.brief.pill; $('#b-title').textContent=t.brief.title; $('#b-story').innerHTML=t.brief.story;
  $('#b-h1').innerHTML=t.brief.how[0][0]; $('#b-h2').innerHTML=t.brief.how[1][0]; $('#b-h3').innerHTML=t.brief.how[2][0];
  $('#b-rep').textContent='⚑ '+t.mail.report; $('#b-safe').textContent='✓ '+t.mail.safe; $('#b-timer').textContent=t.brief.timer; $('#b-go span').textContent=t.brief.go;
  document.querySelector('#s-brief .demo .chip').textContent='Fisun ▾';
  document.querySelector('#s-brief .demo .addr').innerHTML='fisun.office@<b style="color:#C8402A">gmail.com</b>';
  document.querySelector('#s-brief .demo .lnk').textContent=L==='tr'?'Şifremi koru':'Keep my password';
  $('#mute').title=t.mute; document.querySelectorAll('#rotate [data-tr]').forEach(e=>e.textContent=e.dataset[L]); }

/* ---------- start ---------- */
$$('.lang button').forEach(b=>b.addEventListener('click',()=>{L=b.dataset.lang;persist();renderText();loadVideo();AU.click();}));
$('#st-go').addEventListener('click',()=>{AU.c();AU.chime();go('s-ov');});
$('#ov-go').addEventListener('click',()=>{AU.click();go('s-video');});
if(data.step && ['brief','debrief','close'].includes(data.step)){ $('#st-resume').hidden=false; $('#st-resume button').addEventListener('click',()=>{AU.c();go('s-brief');}); }
$('#mute').addEventListener('click',()=>{AU.muted=!AU.muted;$('#muteic').style.opacity=AU.muted?.35:1;});

/* ---------- video (must be watched once) ---------- */
let videoDone=!!data.videoDone, maxT=0;
const vid=$('#vid');
function loadVideo(){ const src=`media/video_${L}.mp4`; if(!vid.src.endsWith(src)){ vid.src=src; vid.poster=`media/poster_${L}.jpg`; maxT=0; $('#vplay').hidden=false; } $('#v-skip').hidden=!videoDone; setNext(); }
function setNext(){ const b=$('#v-next'); b.disabled=!videoDone; b.classList.toggle('pulse',videoDone); $('#v-next span').textContent=videoDone?S().video.next:S().video.wait; }
$('#vplay').addEventListener('click',()=>{ $('#vplay').hidden=true; vid.play(); });
$$('#vspeed button').forEach(b=>b.addEventListener('click',()=>{ const r=parseFloat(b.dataset.r); vid.playbackRate=r; vid.defaultPlaybackRate=r; $$('#vspeed button').forEach(x=>x.setAttribute('aria-pressed',x===b)); AU.click(); }));
vid.addEventListener('loadedmetadata',()=>{ const on=document.querySelector('#vspeed button[aria-pressed="true"]'); if(on) vid.playbackRate=parseFloat(on.dataset.r); });
vid.addEventListener('play',()=>{$('#vplay').hidden=true;});
vid.addEventListener('timeupdate',()=>{ if(!vid.seeking && vid.currentTime>maxT && vid.currentTime-maxT<3) maxT=vid.currentTime;
  $('#vprog').style.width=(videoDone?100:(vid.duration?maxT/vid.duration*100:0))+'%';
  if(!videoDone && vid.duration && maxT>=vid.duration-1.2){ videoDone=true; persist({videoDone:true}); setNext(); } });
vid.addEventListener('seeking',()=>{ if(!videoDone && vid.currentTime>maxT+1){ vid.currentTime=maxT; } });
vid.addEventListener('ended',()=>{ videoDone=true; persist({videoDone:true}); setNext(); AU.ding(); });
$('#v-skip').addEventListener('click',()=>{ vid.pause(); go('s-brief'); });
$('#v-next').addEventListener('click',()=>{ vid.pause(); AU.click(); go('s-brief'); });

/* ---------- brief ---------- */
$('#b-go').addEventListener('click',()=>{ AU.c(); go('s-sim'); new Sim().start(); });

/* =====================================================================
   SIMULATION
   ===================================================================== */
const TOTAL=240; // seconds until the 10:00 meeting
class Sim{
  constructor(){ this.t=S(); this.me=ME(); this.mails=MAILS(L,this.me); this.state={}; this.mails.forEach(m=>this.state[m.id]={read:false,decision:null,sender:false,link:false,arrived:!m.arrivesAt});
    this.left=TOTAL; this.sel=null; this.done=false; window.__sim=this; this.os=$('#os'); this.counts={rep:0,del:0,sent:0}; }
  rel(el){ const o=this.os.getBoundingClientRect(), r=el.getBoundingClientRect(), k=o.width/1280; return {x:(r.left-o.left)/k,y:(r.top-o.top)/k,w:r.width/k,h:r.height/k}; }
  async start(){
    const t=this.t, lid=$('#lid'), rig=$('#rig'), off=$('#scroff');
    rig.style.transition='none'; lid.style.transition='none'; rig.className='small'; lid.classList.remove('open'); off.classList.remove('lit'); void rig.offsetWidth; rig.style.transition=''; lid.style.transition=''; $('#lidhint').textContent=t.os.open; $('#lidhint').style.opacity=1;
    this.buildOS(); await sleep(600);
    lid.classList.add('open'); AU.swell(); await sleep(1500);
    off.classList.add('lit'); AU.chime(); await sleep(1100);
    $('#lidhint').style.opacity=0; rig.className=''; await sleep(900);
    this.os.querySelector('.boot').style.opacity=0; await sleep(500); this.os.querySelector('.boot').remove();
  }
  clockStr(){ const e=TOTAL-this.left, s=56*60+e, m=Math.floor(s/60), ss=s%60; return {hm:`09:${String(m).padStart(2,'0')}`.replace('09:60','10:00'), full:`09:${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}`}; }
  buildOS(){ const t=this.t, me=this.me;
    this.os.innerHTML=`<div class="wall"></div>
      <div class="dicons"><button class="dicon" id="dic-files" type="button"><div>${ICON.files}</div>${t.os.files}</button><button class="dicon" id="dic-web" type="button"><div>${ICON.web}</div>${t.os.web}</button></div>
      <div class="boot"><img src="assets/logo.png" alt=""><div class="bar"><i></i></div></div>
      <div class="lock"><div class="lt" id="lt">09:56</div><div class="ld">${t.os.date}</div>
        <div class="who"><div class="avatar">${me.initials}</div><div class="nm">${me.display}</div>
        <div class="pw" id="pw"><span class="ph">${t.os.pwd}</span></div><button class="lockbtn" id="signin" type="button">${t.os.signin} →</button></div></div>
      <div class="taskbar" hidden>
        <button class="tapp" id="app-mail" title="${t.os.mail}">${ICON.mail}<span class="badge" id="badge">4</span></button>
        <button class="tapp" id="app-cal" title="${t.os.cal}">${ICON.cal}</button>
        <button class="tapp" id="app-chat" title="${t.os.chat}">${ICON.chat}</button>
        <button class="tapp" id="app-web" title="${t.os.web}">${ICON.web}</button>
        <div class="meetchip" id="meet">${ICON.cal}<span>${t.os.meeting}</span><b id="cd">4:00</b></div>
        <button class="tapp" id="snd" title="${t.mute}">${ICON.sound}</button>
        <div class="sysclock"><span id="sysclock">09:56</span><br>${t.os.mon}</div>
      </div>
      <div class="toasts" id="toasts"></div>`;
    this.os.querySelector('#signin').addEventListener('click',()=>this.signIn());
    this.os.querySelector('#app-mail').addEventListener('click',()=>{ if(!this.ready) return; if(!this.win) this.openMail(); else this.front(this.win); });
    const on=(sel,fn)=>this.os.querySelector(sel).addEventListener('click',e=>{ if(this.ready&&!this.done) fn(e.currentTarget); });
    on('#app-cal',el=>this.calendar(el)); on('#app-chat',el=>this.chat(el)); on('#app-web',el=>this.webHome(el)); on('#dic-web',el=>this.webHome(el)); on('#dic-files',el=>this.files(el));
    this.os.querySelector('#meet').addEventListener('click',()=>{ if(this.doneShown&&!this.done) this.finish(); else if(this.ready&&!this.done) this.calendar(this.os.querySelector('#meet')); });
    this.os.querySelector('#snd').addEventListener('click',()=>{AU.muted=!AU.muted;this.os.querySelector('#snd').style.opacity=AU.muted?.4:1;});
  }
  async signIn(){ const b=this.os.querySelector('#signin'); b.disabled=true; AU.click(); const pw=this.os.querySelector('#pw'); pw.innerHTML='';
    for(let i=0;i<9;i++){ pw.appendChild(h('<i></i>')); AU.type(); await sleep(70+Math.random()*50); }
    await sleep(250); b.textContent=this.t.os.welcome+'!'; AU.ding(); await sleep(500);
    this.os.querySelector('.lock').classList.add('gone'); AU.whoosh(); await sleep(700);
    this.os.querySelector('.lock').remove(); this.os.querySelector('.taskbar').hidden=false;
    await sleep(300); this.os.querySelector('#badge').classList.add('show'); AU.notify();
    this.toast(ICON.mail,this.t.os.mail,this.t.os.newMails(4)); this.toast(ICON.mail,'',this.t.os.openMail,6000);
    const app=this.os.querySelector('#app-mail'); app.classList.add('bounce');
    this.ready=true;
    this.timer=setInterval(()=>this.tick(),1000); }
  tick(){ if(this.done) return; this.left--; const c=this.clockStr(); const cd=this.os.querySelector('#cd'); if(cd){ cd.textContent=`${Math.floor(this.left/60)}:${String(this.left%60).padStart(2,'0')}`; }
    const sc=this.os.querySelector('#sysclock'); if(sc) sc.textContent=c.hm;
    const mc=this.os.querySelector('#meet'); mc.classList.toggle('warn',this.left<=60&&this.left>30); mc.classList.toggle('crit',this.left<=30);
    if(this.left===TOTAL-60) this.arrive();
    if(this.left===60){ this.toast(ICON.cal,this.t.toast.meetT,this.t.toast.meetS); AU.notify(); }
    if(this.left<=0) this.timeUp(); }
  toast(icon,title,sub,ms=4200,bad){ const box=this.os.querySelector('#toasts'); if(!box) return; const el=h(`<div class="toast ${bad?'bad':''}"><div class="ti">${icon}</div><div><div class="tt">${title}</div><div class="ts">${sub}</div></div></div>`);
    box.appendChild(el); setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),400);},ms); }

  /* ----- mail window ----- */
  openMail(){ this.os.querySelectorAll('.toast').forEach(x=>x.remove()); const t=this.t, app=this.os.querySelector('#app-mail'); app.classList.remove('bounce'); app.classList.add('on'); AU.whoosh();
    const ir=this.rel(app); const wx=28+612, wy=20+316; const from=`translate(${ir.x+22-wx}px,${ir.y+22-wy}px) scale(.04)`;
    const w=h(`<div class="win opening" id="mail" style="--from:${from}">
      <div class="wbar"><div class="wctl"><i></i><i></i><i></i></div><div class="ttl">${t.os.mail} — ${this.me.email}</div><span style="width:50px"></span></div>
      <div class="mtool">
        <button class="tb new" disabled>${ICON.plus}${t.mail.newBtn}</button><span class="tsep"></span>
        <button class="tb" data-act="reply">${ICON.reply}${t.mail.reply}</button>
        <button class="tb" disabled>${ICON.fwd}${t.mail.fwd}</button>
        <button class="tb" data-act="delete">${ICON.del}${t.mail.del}</button><span class="tsep"></span>
        <button class="tb rep" data-act="report">${ICON.shield}${t.mail.report}</button>
        <button class="tb safe" data-act="safe">${ICON.check}${t.mail.safe}</button>
      </div>
      <div class="mbody">
        <div class="folders"><div class="acct">${this.me.email}</div>
          <div class="fld on" id="f-inbox"><span>${t.mail.inbox}</span><span class="c" id="c-inbox"></span></div>
          <div class="fld"><span>${t.mail.drafts}</span><span class="c"></span></div>
          <div class="fld" id="f-sent"><span>${t.mail.sent}</span><span class="c" id="c-sent"></span></div>
          <div class="fld" id="f-rep"><span>${t.mail.reported}</span><span class="c" id="c-rep"></span></div>
          <div class="fld" id="f-del"><span>${t.mail.deleted}</span><span class="c" id="c-del"></span></div></div>
        <div class="mlist"><div class="lh"><b>${t.mail.inbox}</b><span id="unr"></span></div><div class="msearch">${ICON.search}${t.mail.search}</div><div class="rows" id="rows"></div></div>
        <div class="reader" id="reader"><div class="empty"><div>${ICON.inbox}${t.mail.empty}</div></div></div>
      </div>
      <div class="mstatus" id="mstatus">&nbsp;</div></div>`);
    this.os.appendChild(w); this.win=w; w.addEventListener('mousedown',()=>this.front(w)); this.front(w);
    w.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>this.decide(b.dataset.act)));
    this.renderRows(true); this.updTool();
    setTimeout(()=>w.classList.remove('opening'),600); }
  inboxList(){ return this.mails.filter(m=>this.state[m.id].arrived && !['report','deleted'].includes(this.state[m.id].decision)).sort((a,b)=>b.time.localeCompare(a.time)); }
  renderRows(first,incomingId){ const rows=this.win.querySelector('#rows'); const list=this.inboxList(); const t=this.t;
    rows.innerHTML=''; list.forEach((m,i)=>{ const st=this.state[m.id];
      const tag=st.decision==='safe'||st.decision==='ask'?`<span class="tag safe">✓ ${t.mail.tagSafe}</span>`:st.decision==='clicked'?`<span class="tag bad">⚠ ${t.mail.tagClicked}</span>`:st.decision==='replied'?`<span class="tag safe">↩ ${t.mail.tagReplied}</span>`:'';
      const r=h(`<div class="row ${st.read?'':'unread'} ${this.sel===m.id?'sel':''} ${first||m.id===incomingId?'incoming':''}" data-id="${m.id}" style="animation-delay:${first?i*90:0}ms">
        <div class="avatar" style="background:${m.col}">${m.ini}</div>
        <div style="min-width:0"><div class="r1"><span class="fr">${m.from}</span><span class="tm">${m.time}</span></div><div class="sj">${m.subject}</div><div class="pv">${m.preview}</div>${tag}</div></div>`);
      r.addEventListener('click',()=>this.open(m.id)); rows.appendChild(r); });
    this.updCounts(); }
  updCounts(){ const w=this.win; if(!w) return; const list=this.inboxList(), unread=list.filter(m=>!this.state[m.id].read).length;
    w.querySelector('#c-inbox').textContent=unread||''; w.querySelector('#unr').textContent=this.t.mail.unread(unread);
    w.querySelector('#c-rep').textContent=this.counts.rep||''; w.querySelector('#c-del').textContent=this.counts.del||''; w.querySelector('#c-sent').textContent=this.counts.sent||'';
    const bd=this.os.querySelector('#badge'); bd.textContent=unread; bd.classList.toggle('show',unread>0); }
  updTool(){ const st=this.sel&&this.state[this.sel]; const dis=!st||!!st.decision; this.win.querySelectorAll('[data-act]').forEach(b=>b.disabled=dis); }
  async open(id){ if(this.busy) return; AU.click(); const m=this.mails.find(x=>x.id===id), st=this.state[id]; this.sel=id; st.read=true;
    this.win.querySelectorAll('.row').forEach(r=>{r.classList.toggle('sel',r.dataset.id===id); if(r.dataset.id===id){r.classList.remove('unread','incoming');}});
    this.updCounts(); this.updTool(); this.checkDone();
    const rd=this.win.querySelector('#reader'); rd.innerHTML='<div class="skel"><i style="width:60%;height:20px"></i><i style="width:35%"></i><i style="width:90%;margin-top:30px"></i><i style="width:84%"></i><i style="width:70%"></i></div>';
    await sleep(320); if(this.sel!==id) return;
    const t=this.t;
    rd.innerHTML=`<div class="rd"><div class="subj">${m.subject}</div>
      <div class="hdr"><div class="avatar" style="background:${m.col}">${m.ini}</div>
        <div style="min-width:0"><button class="sender" type="button">${m.from}${ICON.chev}</button><div class="addr" id="addr">&lt;${m.addr}&gt;</div>
        <div class="meta">${t.mail.to}: ${t.mail.me} &lt;${this.me.email}&gt; · ${t.mail.today} ${m.time}</div></div></div>
      <div class="bd">${m.body}</div></div>`;
    rd.querySelector('.sender').addEventListener('click',e=>{e.stopPropagation();this.senderCard(m,rd);});
    rd.querySelectorAll('[data-link]').forEach(a=>{
      if(!TOUCH){ a.addEventListener('mouseenter',()=>this.linkTip(m,a,true)); a.addEventListener('mouseleave',()=>this.linkTip(m,a,false)); }
      a.addEventListener('click',e=>{e.preventDefault(); e.stopPropagation(); if(TOUCH && !a.dataset.peek){ rd.querySelectorAll('[data-peek]').forEach(x=>delete x.dataset.peek); a.dataset.peek=1; this.linkTip(m,a,true); return; } delete a.dataset.peek; this.linkTip(m,a,false);this.browse(m,a);}); });
    rd.querySelectorAll('[data-att]').forEach(a=>a.addEventListener('click',()=>this.pdf(a)));
    rd.addEventListener('click',()=>{const p=rd.querySelector('.card-pop');if(p)p.remove(); if(TOUCH){ rd.querySelectorAll('[data-peek]').forEach(x=>delete x.dataset.peek); this.linkTip(m,null,false); }}); }
  domHTML(addr,dom,ok){ const i=addr.lastIndexOf(dom); return i<0?addr:`${addr.slice(0,i)}<b class="${ok?'ok':''}">${dom}</b>${addr.slice(i+dom.length)}`; }
  senderCard(m,rd){ const st=this.state[m.id]; st.sender=true; AU.click(); const btn=rd.querySelector('.sender'), ad=rd.querySelector('#addr'); btn.classList.add('open'); ad.classList.add('show');
    const old=rd.querySelector('.card-pop'); if(old){old.remove();btn.classList.remove('open');return;}
    const internal=m.dom==='digisapienhr.com'; const t=this.t;
    const pop=h(`<div class="card-pop"><div class="top"><div class="avatar" style="background:${m.col}">${m.ini}</div><div><div class="n">${m.from}</div><div class="e">${this.domHTML(m.addr,m.dom,internal)}</div></div></div>
      <div class="org">${internal?ICON.bld:ICON.globe}<span>${internal?t.mail.org+': '+t.mail.int:t.mail.ext}</span></div></div>`);
    rd.querySelector('.hdr').appendChild(pop); }
  linkTip(m,a,on){ const rd=this.win.querySelector('#reader'); const old=this.os.querySelector('.linktip'); if(old) old.remove(); const ms=this.win.querySelector('#mstatus');
    if(!on){ ms.innerHTML='&nbsp;'; return; }
    this.state[m.id].link=true; const u=m.link.url, html=this.domHTML(u,m.link.host,m.link.ok);
    const r=this.rel(a); const tip=h(`<div class="linktip" style="left:${r.x}px;top:${r.y+r.h+8}px"><div class="u">${html}</div><div class="h">${TOUCH?this.t.mail.tipTouch:this.t.mail.tipHint}</div></div>`);
    this.os.appendChild(tip); ms.innerHTML=html; }

  /* ----- decisions ----- */
  async decide(act){ if(!this.sel||this.busy) return; const m=this.mails.find(x=>x.id===this.sel), st=this.state[m.id]; if(st.decision) return; const t=this.t;
    if(act==='report'){ if(!await this.confirm(t.dlg.repT,t.dlg.repP,t.dlg.repOk,'red')) return; st.decision='report'; this.counts.rep++; setTimeout(()=>this.thanks(m),2200); await this.fly(m,'#f-rep','⚑ '+t.mail.tagRep); AU.whoosh(); this.toast(ICON.shield,t.toast.repT,t.toast.repS); }
    else if(act==='delete'){ if(!await this.confirm(t.dlg.delT,t.dlg.delP,t.dlg.delOk,'')) return; st.decision='deleted'; this.counts.del++; await this.fly(m,'#f-del','🗑 '+t.mail.tagDel); AU.whoosh(); }
    else if(act==='safe'||act==='ask'){ st.decision='safe'; AU.ding(); this.renderRows(); }
    else if(act==='reply'){ await this.compose(m); return; }
    this.afterDecision(); }
  afterDecision(){ this.sel=null; this.renderRows(); this.updTool(); const rd=this.win.querySelector('#reader'); rd.innerHTML=`<div class="empty"><div>${ICON.inbox}${this.t.mail.empty}</div></div>`;
    this.checkDone(); }
  /* Ready for the meeting once every email has been opened (or acted on). Safe emails need no button press. */
  checkDone(){ if(this.done||this.doneShown) return; const arrived=this.mails.filter(m=>this.state[m.id].arrived);
    const pending=arrived.filter(m=>!this.state[m.id].read && !this.state[m.id].decision);
    if(pending.length) return;
    if(this.mails.some(m=>!this.state[m.id].arrived)){ if(!this.arriving){ this.arriving=true; setTimeout(()=>{this.arriving=false;this.arrive();},2600);} }
    else setTimeout(()=>this.allDone(),400); }
  thanks(m){ if(this.done) return; const tx=THANKS(L,m); if(!tx) return; const id='thx_'+m.id; if(this.state[id]) return;
    const mail={id, info:true, isPhish:false, from:L==='tr'?'Kaan · BT Güvenlik':'Kaan · IT Security', addr:L==='tr'?'guvenlik@digisapienhr.com':'security@digisapienhr.com', dom:'digisapienhr.com', ini:'K', col:'#C97A2B', time:this.clockStr().hm, subject:tx.subject, preview:tx.preview, body:tx.body};
    this.mails.push(mail); this.state[id]={read:false,decision:'info',sender:false,link:false,arrived:true};
    AU.notify(); this.toast(ICON.shield,mail.from,tx.subject,5000); if(this.win) this.renderRows(false,id); }
  arrive(){ const m=this.mails.find(x=>!this.state[x.id].arrived); if(!m||this.done) return; this.state[m.id].arrived=true; m.time=this.clockStr().hm;
    AU.notify(); this.toast(ICON.mail,m.from,m.subject,5000); if(this.win) this.renderRows(false,m.id); }
  confirm(title,text,ok,cls){ return new Promise(res=>{ this.busy=true; const t=this.t; const d=h(`<div class="dlg-back"><div class="dlg"><h4>${cls==='red'?ICON.shield:ICON.del}${title}</h4><p>${text}</p><div class="row2"><button class="dbtn" data-v="0">${t.dlg.cancel}</button><button class="dbtn ${cls||'green'}" data-v="1">${ok}</button></div></div></div>`);
    d.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{d.remove();this.busy=false;AU.click();res(b.dataset.v==='1');})); this.os.appendChild(d); }); }
  async fly(m,target,label){ const row=this.win.querySelector(`.row[data-id="${m.id}"]`), tg=this.win.querySelector(target); if(!row||!tg){this.renderRows();return;}
    const a=this.rel(row), b=this.rel(tg); const g=h(`<div class="flyghost" style="left:${a.x+20}px;top:${a.y+10}px">${label} · ${m.subject.slice(0,26)}…</div>`); this.os.appendChild(g);
    row.classList.add('leaving'); await sleep(30); g.style.transform=`translate(${b.x-a.x-10}px,${b.y-a.y-10}px) scale(.35)`; g.style.opacity='.2';
    await sleep(720); g.remove(); tg.classList.add('bump'); setTimeout(()=>tg.classList.remove('bump'),500); this.renderRows(); }

  /* ----- compose / reply ----- */
  async compose(m){ this.busy=true; const t=this.t, st=this.state[m.id]; const txt=m.replyText||(m.isPhish?(L==='tr'?'Merhaba, şifremi nasıl doğrulayacağım?':'Hi, how do I verify my password?'):(L==='tr'?'Teşekkürler!':'Thank you!'));
    const w=h(`<div class="win opening" id="compose" style="--from:scale(.6) translateY(80px)"><div class="wbar"><div class="wctl"><i class="x"></i><i></i><i></i></div><div class="ttl">${t.mail.reply}: ${m.subject}</div><span style="width:50px"></span></div>
      <div class="fields"><div><b>${t.mail.to}:</b> ${m.from} &lt;${m.addr}&gt;</div><div><b>Re:</b> ${m.subject}</div></div><div class="txt" id="ctxt"></div>
      <div class="cf"><button class="dbtn green" id="csend" disabled>${t.dlg.send} ➤</button><button class="dbtn" id="ccancel">${t.dlg.cancel}</button></div></div>`);
    this.os.appendChild(w); this.front(w); const box=w.querySelector('#ctxt');
    const close=()=>{w.classList.add('closing');setTimeout(()=>w.remove(),350);this.busy=false;};
    w.querySelector('#ccancel').addEventListener('click',()=>{close();});
    w.querySelector('.x').addEventListener('click',()=>{close();});
    await sleep(500); for(const ch of txt){ if(!w.isConnected) return; box.textContent+=ch; if(ch!==' ')AU.type(); await sleep(38); }
    const sb=w.querySelector('#csend'); sb.disabled=false;
    sb.addEventListener('click',async()=>{ close(); AU.whoosh(); st.decision='replied'; this.counts.sent++; this.toast(ICON.mail,t.toast.sentT,`${t.mail.to}: ${m.addr}`);
      if(m.isPhish){ await sleep(700); if(await this.consequence('reply')==='retry'){ this.retry(m,'replied'); this.counts.sent--; return; } }
      this.afterDecision(); }); }
  retry(m,kind){ const st=this.state[m.id]; st.decision=null; st.first=st.first||kind; this.busy=false; this.renderRows(); this.open(m.id); }

  /* ----- browser / link click ----- */
  async browse(m,a){ if(this.busy) return; this.busy=true; const t=this.t; AU.click(); const ex=this.os.querySelector('#browser'); if(ex) ex.remove(); const r=this.rel(a); const bx=90+550,by=40+300;
    const w=h(`<div class="win opening" id="browser" style="--from:translate(${r.x-bx}px,${r.y-by}px) scale(.05)"><div class="wbar"><div class="wctl"><i class="x"></i><i></i><i></i></div><div class="ttl">${t.os.web}</div><span style="width:50px"></span></div>
      <div class="addrbar"><div class="url">${ICON.lock}<span id="burl"></span></div></div><div class="load"><i id="bload"></i></div><div class="bpage" id="bpage"><div class="empty">${t.browserLoading}</div></div></div>`);
    this.os.appendChild(w); this.front(w); const bu=w.querySelector('#burl'); const url=m.link.url;
    await sleep(450); for(let i=1;i<=url.length;i++){ bu.textContent=url.slice(0,i); await sleep(14); } bu.innerHTML=this.domHTML(url,m.link.host,m.link.ok);
    w.querySelector('#bload').style.width='100%'; await sleep(1200);
    const pg=w.querySelector('#bpage');
    const closeB=()=>{w.classList.add('closing');setTimeout(()=>w.remove(),350);this.busy=false;};
    if(m.link.ok){ pg.innerHTML=this.portalHTML(); w.addEventListener('mousedown',()=>this.front(w)); this.front(w);
      w.querySelector('.x').addEventListener('click',closeB); this.busy=false; return; }
    pg.innerHTML=`<div class="fakelogin"><div class="box"><div class="lg"><img src="assets/logo.png" alt="">DigiSapienHR</div><div class="in">${L==='tr'?'İş e-postası':'Work email'}</div><div class="in">${L==='tr'?'Şifre':'Password'}</div><div class="go">${L==='tr'?'Giriş yap':'Sign in'}</div></div></div><div class="glitch" id="gl"></div>`;
    await sleep(1300); w.querySelector('#gl').classList.add('on'); this.os.classList.add('shake'); AU.glitch(); await sleep(1100); this.os.classList.remove('shake');
    this.state[m.id].decision='clicked'; const ch=await this.consequence('click'); closeB(); if(ch==='retry'){ this.retry(m,'clicked'); return; } this.afterDecision(); }
  consequence(kind){ return new Promise(res=>{ const c=this.t.conseq, k=c[kind]; AU.boom();
    const d=h(`<div class="conseq"><div class="box"><h3>${c.title}</h3><div class="lead">${k.lead}</div><div class="tline">${k.tl.map((x,i)=>`<div style="animation-delay:${.3+i*.45}s"><b>${x[0]}</b>${x[1]}</div>`).join('')}</div><div class="row2" style="justify-content:space-between;align-items:center;gap:12px"><span style="font-size:13px;color:#7D8A82">${c.retryHint}</span><span style="display:flex;gap:10px"><button class="dbtn" data-c="continue">${c.ok}</button><button class="dbtn green" data-c="retry">↺ ${c.retry}</button></span></div></div></div>`);
    d.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{d.remove();AU.click();res(b.dataset.c);})); this.os.appendChild(d); }); }
  async pdf(a){ if(this.busy) return; AU.click(); const t=this.t, r=this.rel(a);
    const w=h(`<div class="win opening" id="pdfv" style="--from:translate(${r.x-630}px,${r.y-335}px) scale(.05)"><div class="wbar"><div class="wctl"><i class="x"></i><i></i><i></i></div><div class="ttl">${a.querySelector('b').textContent}</div><span style="width:50px"></span></div>
      <div class="pdfpage"><div class="pg"><h5>${t.pdf.t}</h5>${t.pdf.items.map(x=>`<div>• ${x}</div>`).join('')}<p style="margin-top:22px;color:#7D8A82">DigiSapienHR · ${L==='tr'?'Oda':'Room'} 2.04</p></div></div></div>`);
    this.os.appendChild(w); this.front(w); w.addEventListener('mousedown',()=>this.front(w)); w.querySelector('.x').addEventListener('click',()=>{w.classList.add('closing');setTimeout(()=>w.remove(),350);}); }

  /* ----- other desktop apps ----- */
  front(w){ this.z=(this.z||20)+1; w.style.zIndex=this.z; }
  mkWin(id,title,inner,R,fromEl){ const old=this.os.querySelector('#'+id); if(old){ this.front(old); return null; }
    let from='scale(.6)'; if(fromEl){ const f=this.rel(fromEl); from=`translate(${f.x+f.w/2-(R.x+R.w/2)}px,${f.y+f.h/2-(R.y+R.h/2)}px) scale(.05)`; }
    const w=h(`<div class="win opening" id="${id}" style="left:${R.x}px;top:${R.y}px;width:${R.w}px;height:${R.h}px;--from:${from}"><div class="wbar"><div class="wctl"><i class="x"></i><i></i><i></i></div><div class="ttl">${title}</div><span style="width:50px"></span></div>${inner}</div>`);
    this.os.appendChild(w); this.front(w); AU.whoosh();
    w.addEventListener('mousedown',()=>this.front(w));
    w.querySelector('.x').addEventListener('click',e=>{e.stopPropagation();AU.click();w.classList.add('closing');setTimeout(()=>w.remove(),350);});
    setTimeout(()=>w.classList.remove('opening'),600); return w; }
  calendar(el){ const A=APPS(L).cal;
    this.mkWin('calw',A.title,`<div class="calw"><div class="calhead"><div><b>${A.day}</b><span>${A.today}</span></div><div class="now">${this.clockStr().hm}</div></div>
      <div class="cal-ev">${A.events.map(e=>`<div class="ev ${e[4]}"><div class="tm">${e[0]}<small>${e[1]}</small></div><div class="bar"></div><div><b>${e[4]==='done'?'✓ ':''}${e[2]}</b><span>${e[3]}</span></div>${e[4]==='next'?`<em>${L==='tr'?'Sıradaki':'Up next'}</em>`:''}</div>`).join('')}</div></div>`,{x:380,y:40,w:520,h:560},el); }
  files(el){ const A=APPS(L).files;
    this.mkWin('filesw',A.title,`<div class="filesw">${A.items.map(f=>`<div class="file"><div class="fi ${f[1].toLowerCase()}">${f[1]}</div><span>${f[0]}</span></div>`).join('')}</div>`,{x:150,y:70,w:600,h:360},el); }
  webHome(el){ const w=this.mkWin('browser',this.t.os.web,`<div class="addrbar"><div class="url">${ICON.lock}<span>https://<b class="ok">portal.digisapienhr.com</b>/</span></div></div><div class="load"><i style="width:100%"></i></div><div class="bpage">${this.portalHTML()}</div>`,{x:90,y:40,w:1100,h:600},el); }
  portalHTML(){ const P=APPS(L).portal;
    const node=(n,r,c,me)=>`<div class="onode ${me?'me':''}"><div class="avatar" style="background:${c}">${n[0]}</div><div><b>${n}</b><span>${r}</span></div></div>`;
    return `<div class="portal"><div class="ptop"><img src="assets/logo.png" alt=""><b>DigiSapienHR</b><nav>${P.nav.map((x,i)=>`<span class="${i?'':'on'}">${x}</span>`).join('')}</nav><div class="avatar pav">N</div></div>
      <div class="pbody"><div class="phero"><div><h3>${P.hello}</h3><p>${P.sub}</p></div><img src="assets/logo.png" alt=""></div>
      <div class="pgrid"><div class="pcard"><h4>${P.checkT}</h4><ul>${P.check.map(c=>`<li class="${c[1]?'ok':''}"><i>${c[1]?'✓':''}</i>${c[0]}</li>`).join('')}</ul></div>
      <div class="pcard"><h4>${P.teamT}</h4><div class="org"><div class="orow">${node(P.top[0],P.top[1],'#7A4FB3')}</div><div class="oline"></div>
        <div class="orow three">${P.mid.map(m=>node(m[0],m[1],m[2],m[0]==='Nis')).join('')}</div>
        <div class="osup">${ICON.shield}<b>${P.support[0]}</b><span>${P.support[1]}</span></div></div></div></div>
      <div class="psec">${ICON.shield}<b>${P.secT}:</b> ${P.sec}</div></div></div>`; }
  chat(el){ const A=APPS(L).chat;
    const w=this.mkWin('chatw',A.title,`<div class="chatw"><div class="clist">${A.people.map((p,i)=>`<button class="cp ${i?'':'on'}" data-p="${p.id}" type="button"><div class="avatar" style="background:${p.col}">${p.n[0]}</div><div><b>${p.n}</b><span>${p.st}</span></div></button>`).join('')}</div>
      <div class="cconv"><div class="chead" id="chead"></div><div class="cmsgs" id="cmsgs"></div><div class="cinput"><input id="cin" type="text" placeholder="${A.ph}" autocomplete="off"><button type="button" id="csend2">➤</button></div></div></div>`,{x:190,y:46,w:720,h:560},el);
    if(!w) return; this.chatLog=this.chatLog||{};
    const show=id=>{ this.chatSel=id; const p=A.people.find(x=>x.id===id); w.querySelectorAll('.cp').forEach(b=>b.classList.toggle('on',b.dataset.p===id));
      w.querySelector('#chead').innerHTML=`<div class="avatar" style="background:${p.col}">${p.n[0]}</div><div><b>${p.n}</b><span>${p.st}</span></div>`;
      const log=this.chatLog[id]=this.chatLog[id]||p.msgs.map(m=>['them',m]);
      const box=w.querySelector('#cmsgs'); box.innerHTML=log.map(m=>`<div class="bub ${m[0]}">${m[1]}</div>`).join(''); box.scrollTop=box.scrollHeight; };
    w.querySelectorAll('.cp').forEach(b=>b.addEventListener('click',()=>{AU.click();show(b.dataset.p);}));
    const send=async()=>{ const inp=w.querySelector('#cin'), v=inp.value.trim(); if(!v) return; inp.value=''; const id=this.chatSel, p=A.people.find(x=>x.id===id);
      this.chatLog[id].push(['me',v.replace(/</g,'&lt;')]); show(id); AU.type();
      const box=w.querySelector('#cmsgs'); const ty=h('<div class="bub them typing"><i></i><i></i><i></i></div>'); await sleep(500); if(!w.isConnected) return; box.appendChild(ty); box.scrollTop=box.scrollHeight;
      await sleep(1100+Math.random()*700); if(!w.isConnected) return; const r=this.botReply(id,v);
      this.chatLog[id].push(['them',r]); show(id); AU.notify(); };
    w.querySelector('#cin').addEventListener('keydown',e=>{ if(e.key==='Enter') send(); e.stopPropagation(); });
    w.querySelector('#csend2').addEventListener('click',send); show('kaan'); }
  botReply(id,text){ const B=CHATBOT(L), P=B.people[id]; if(!P) return '…';
    const f=(' '+text+' ').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/[^a-z0-9:.@ ]/g,' ');
    const ctx={ceoArrived:!!(this.state.ceo&&this.state.ceo.arrived), ceoReported:!!(this.state.ceo&&this.state.ceo.decision==='report'), reports:this.counts.rep};
    let intent=P.order.find(k=>B.intents[k].some(w=>f.includes(w))); if(!intent) intent='fallback';
    let opts=P[intent]; if(typeof opts==='function') opts=opts(ctx);
    this.botMem=this.botMem||{}; const mem=this.botMem[id]=this.botMem[id]||{used:{},last:''};
    let pool=opts.filter(o=>!mem.used[o]); if(!pool.length){ pool=opts.filter(o=>o!==mem.last); if(!pool.length) pool=P.fallback.filter(o=>o!==mem.last); }
    const r=pool[0]; mem.used[r]=1; mem.last=r; return r; }
  timeUp(){ if(this.timeIsUp||this.done) return; this.timeIsUp=true; clearInterval(this.timer); const A=APPS(L).timeup; AU.notify();
    const dc=this.os.querySelector('.donecard'); if(dc) dc.remove(); this.os.querySelectorAll('.dlg-back,.conseq,#compose').forEach(x=>x.remove()); this.busy=false;
    const d=h(`<div class="dlg-back"><div class="dlg"><h4 style="color:var(--amber)">${ICON.clock}${A.t}</h4><p>${A.s}</p><div class="row2"><button class="dbtn green" type="button">${A.go} →</button></div></div></div>`);
    d.querySelector('h4 svg').style.stroke='var(--amber)'; d.querySelector('button').addEventListener('click',()=>{d.remove();AU.click();this.finish();}); this.os.appendChild(d); }
  allDone(){ if(this.done||this.doneShown) return; this.doneShown=true; const A=APPS(L).done; AU.chime();
    const mc=this.os.querySelector('#meet'); mc.classList.add('go');
    if(this.win){ const tb=h(`<button class="tb meetbtn" type="button">${ICON.cal}${A.go} →</button>`); tb.addEventListener('click',()=>{AU.click();this.finish();}); this.win.querySelector('.mtool').appendChild(tb); }
    this.os.classList.add('hasdone');
    const d=h(`<div class="donecard"><div class="dic">${ICON.check}</div><div class="dtx"><b>${A.t}</b><span>${A.s}</span></div><button class="dbtn green" id="gomeet" type="button">${A.go} →</button></div>`);
    d.querySelector('#gomeet').addEventListener('click',()=>{AU.click();this.finish();}); this.os.appendChild(d); }

  /* ----- end ----- */
  async finish(){ if(this.done) return; this.done=true; clearInterval(this.timer); this.busy=true; const dc=this.os.querySelector('.donecard'); if(dc) dc.remove();
    this.os.querySelectorAll('.win:not(#mail)').forEach(w=>w.classList.add('closing'));
    await sleep(900); if(this.win) this.win.classList.add('min'); AU.whoosh(); await sleep(900);
    showDebrief(this.mails.filter(m=>!m.info),this.state); }
}

/* =====================================================================
   DEBRIEF + SCORM RESULT
   ===================================================================== */
function showDebrief(mails,state){ const t=S().debrief; go('s-debrief');
  let correct=0, phishOk=0, safeOk=0, cues=0;
  const res=mails.map(m=>{ const st=state[m.id]; let d=st.decision||(m.isPhish?'none':'trusted'); if(d==='ask') d='safe';
    const ok=m.isPhish? d==='report' : (d==='safe'||d==='replied'||d==='trusted'); if(ok) correct++; if(ok&&m.isPhish) phishOk++; if(ok&&!m.isPhish) safeOk++;
    cues+=(st.sender?1:0)+(st.link?1:0);
    SCORM.interaction('mail_'+m.id,d,m.isPhish?'report':'safe',ok); return {m,st,d,ok}; });
  const score=Math.round(correct/mails.length*100), pass=score>=80;
  data.best=Math.max(data.best||0,score); persist();
  SCORM.score(data.best, data.best>=80);
  $('#d-head').textContent=pass?t.pass:t.fail; $('#d-para').textContent=pass?t.passP:t.failP;
  $('#d-stats').innerHTML=`<div class="stat"><b>${phishOk}/2</b><span>${t.sPhish}</span></div><div class="stat"><b>${safeOk}/3</b><span>${t.sSafe}</span></div><div class="stat"><b>${cues}</b><span>${t.sCues}</span></div>`;
  const fg=$('#ringfg'); fg.classList.toggle('fail',!pass); fg.style.strokeDashoffset=578; let n=0; const num=$('#d-num');
  setTimeout(()=>{fg.style.strokeDashoffset=578*(1-score/100);},200);
  const iv=setInterval(()=>{n=Math.min(score,n+2);num.innerHTML=`${n}<small>%</small>`; if(n>=score) clearInterval(iv);},28);
  $('#d-results').innerHTML=`<h3>${t.results}</h3>`+res.map((r,i)=>{ const m=r.m, internal=m.dom==='digisapienhr.com';
    const addr=m.addr.replace(m.dom,`<b class="${internal?'ok':''}">${m.dom}</b>`);
    return `<div class="res ${r.ok?'ok':'no'}" style="animation-delay:${.3+i*.12}s"><div class="ic">${r.ok?ICON.check:ICON.x}</div>
      <div><div class="s">${m.subject}</div><div class="a">${m.from} &lt;${addr}&gt;</div><div class="x">${m.explain}</div></div>
      <div class="chips"><span class="chipx truth ${m.isPhish?'':'safe'}">${m.isPhish?'⚑ '+t.phish:'✓ '+t.safe}</span><span class="chipx k">${t.act[r.d]}</span>${r.st.first?`<span class="chipx truth">${t.firstTry[r.st.first]}</span>`:''}
        <span class="chipx ${r.st.sender?'y':'n'}">${r.st.sender?'✓ ':''}${r.st.sender?t.checkedSender:t.notChecked}</span>${m.link?`<span class="chipx ${r.st.link?'y':'n'}">${r.st.link?'✓ '+t.checkedLink:t.notChecked}</span>`:''}</div></div>`; }).join('');
  $('#d-retry').textContent=t.retry; $('#d-finish').textContent=t.finish;
  $('#d-retry').className=pass?'btn ghost':'btn'; $('#d-finish').className=pass?'btn':'btn ghost';
  if(pass) AU.chime();
}
$('#d-retry').addEventListener('click',()=>{AU.click();go('s-brief');});
$('#d-finish').addEventListener('click',()=>{AU.click();showClose();});

function showClose(){ const t=S().close; go('s-close');
  $('#c-title').innerHTML=t.title; $('#c-take').innerHTML=t.t.map(x=>`<div class="take"><b>${x[0]}</b><p>${x[1]}</p></div>`).join('');
  $('#c-pill').textContent=t.pill; $('#c-done').textContent=t.done;
  if((data.best||0)>=80){ const cf=$('#confetti'); cf.innerHTML=''; const cols=['#53805E','#75C281','#DAF6E0','#F7E9A8','#EFB3E6'];
    for(let i=0;i<70;i++){ const c=document.createElement('i'); c.style.left=Math.random()*100+'%'; c.style.background=cols[i%5]; c.style.animationDuration=(2.2+Math.random()*2)+'s'; c.style.animationDelay=(Math.random()*.8)+'s'; cf.appendChild(c);} AU.chime(); }
  if(!SCORM.get('cmi.core.lesson_status') || SCORM.get('cmi.core.lesson_status')==='incomplete') SCORM.set('cmi.core.lesson_status','completed');
  SCORM.commit(); setTimeout(()=>SCORM.finish(),400);
}

/* ---------- boot ---------- */
renderText(); loadVideo();
window.__course={go,showDebrief,Sim,get L(){return L;}};
})();
