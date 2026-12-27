// 실시간 진도 주고받기(수파베이스). 주소와 키(config.js)가 없으면 아무 일도 하지 않는다.
// 보내는 것: 번호, 고른 이름, 지금 장면, 고른 수, 쓴 글의 수, 판단한 문장 수, 걸린 시간. 학생이 쓴 글은 보내지 않는다.
// 학생은 보내기만 하고, 보기·열기·지우기는 선생님 기기에만 있는 열쇠로 한다.
var Live=(function(){
 var base=String(window.LIVE_URL||'').replace(/\/+$/,''),key=String(window.LIVE_KEY||''),last=0,timer=0,wait=null,GAP=4000;
 function on(){return /^https?:\/\//.test(base)&&!!key}
 function call(fn,body,keep){var c=window.AbortController?new AbortController():null,t=c&&setTimeout(function(){c.abort()},12000);
  return fetch(base+'/rest/v1/rpc/story_'+fn,{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:!!keep,signal:c?c.signal:undefined}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(v){clearTimeout(t);return v},function(e){clearTimeout(t);throw e})}
 function later(ms){clearTimeout(timer);timer=setTimeout(flush,ms)}
 // 못 보냈으면 잠시 뒤 다시 보낸다. 그사이 새 소식이 생겼으면 새 소식만 보낸다.
 function flush(){if(!wait)return;var p=wait;wait=null;last=Date.now();call('beam',p,true).catch(function(){if(!wait){wait=p;later(GAP*2)}})}
 function send(room,id,d){if(!on())return;wait={p_room:room,p_id:id,p_no:d.no,p_name:d.name,p_node:d.node,p_pick:d.pick,p_write:d.write,p_judge:d.judge,p_sec:d.sec};later(Math.max(0,GAP-(Date.now()-last)))}
 // cb(학급) 학급이 null이면 없는 코드이거나 열쇠가 다르다. bad()는 연결이 끊겼을 때.
 function watch(room,k,cb,bad){var end=false,t=0,turn=0;
  function ask(){clearTimeout(t);var me=++turn;call('watch',{p_room:room,p_key:k}).then(function(v){if(end||me!==turn)return;if(v)v.kids.forEach(function(o){o.t=Date.now()-o.ago*1000});cb(v);if(v)t=setTimeout(ask,GAP)},function(){if(end||me!==turn)return;bad();t=setTimeout(ask,GAP*2)})}
  ask();return{stop:function(){end=true;clearTimeout(t)},now:ask}}
 function secret(){var a=new Uint8Array(24);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
 function yes(v){if(v!==true)throw new Error('no');return v}
 return{on:on,send:send,watch:watch,secret:secret,
  make:function(room,k){return call('make',{p_room:room,p_key:k})},
  has:function(room){return call('has',{p_room:room})},
  opened:function(room,ch){return call('opened',{p_room:room,p_ch:ch})},
  open:function(room,k,ch,is){return call('open',{p_room:room,p_key:k,p_ch:ch,p_on:is}).then(yes)},
  clear:function(room,k){return call('clear',{p_room:room,p_key:k}).then(yes)}}
})();
