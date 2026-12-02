/* Minimal SCORM 1.2 wrapper. Works without an LMS (all calls become no-ops). */
window.SCORM = (function(){
  let api=null, inited=false, finished=false, t0=Date.now();
  function find(w){let n=0;while(w && !w.API && w.parent && w.parent!==w && n<10){w=w.parent;n++;}return w && w.API ? w.API : null;}
  function locate(){try{api=find(window);}catch(e){} if(!api){try{if(window.opener)api=find(window.opener);}catch(e){}} return api;}
  function fmtTime(ms){let s=Math.round(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60);s=s%60;const p=n=>String(n).padStart(2,'0');return `${String(h).padStart(4,'0')}:${p(m)}:${p(s)}`;}
  const S={
    get available(){return !!api;},
    init(){ if(inited) return true; locate(); if(api){ try{ const r=api.LMSInitialize(""); if(!(r==="true"||r===true)) api=null; }catch(e){ api=null; } }
      inited=true; const st=S.get('cmi.core.lesson_status'); if(!st || st==='not attempted') S.set('cmi.core.lesson_status','incomplete'); S.commit(); return true;},
    get(k){ if(!api) return ''; try{ return api.LMSGetValue(k)||''; }catch(e){ return ''; } },
    set(k,v){ if(!api) return false; try{ return api.LMSSetValue(k,String(v)); }catch(e){ return false; } },
    commit(){ if(!api) return; try{ api.LMSCommit(""); }catch(e){} },
    finish(){ if(finished) return; finished=true; S.set('cmi.core.session_time',fmtTime(Date.now()-t0)); S.commit(); if(api){ try{ api.LMSFinish(""); }catch(e){} } },
    learnerName(){ const n=S.get('cmi.core.student_name'); if(!n) return {first:'',last:''}; const p=n.split(','); return p.length>1?{first:p[1].trim(),last:p[0].trim()}:{first:n.trim().split(' ')[0],last:''}; },
    load(){ try{ return JSON.parse(S.get('cmi.suspend_data')||'{}'); }catch(e){ return {}; } },
    save(o){ S.set('cmi.suspend_data',JSON.stringify(o).slice(0,4000)); S.commit(); },
    score(raw,passed){ S.set('cmi.core.score.min',0); S.set('cmi.core.score.max',100); S.set('cmi.core.score.raw',Math.round(raw));
      S.set('cmi.core.lesson_status',passed?'passed':'failed'); S.commit(); },
    interaction(id,response,correctPattern,result){ const n=parseInt(S.get('cmi.interactions._count')||'0',10)||0; const b=`cmi.interactions.${n}.`;
      S.set(b+'id',id); S.set(b+'type','choice'); S.set(b+'student_response',response); S.set(b+'correct_responses.0.pattern',correctPattern); S.set(b+'result',result?'correct':'wrong'); }
  };
  window.addEventListener('beforeunload',()=>S.finish());
  window.addEventListener('pagehide',()=>S.finish());
  return S;
})();
