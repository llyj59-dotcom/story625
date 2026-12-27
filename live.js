// 실시간 진도 주고받기. 저장소 주소(config.js)가 없으면 아무 일도 하지 않는다.
// 보내는 것: 번호, 고른 이름, 지금 장면, 고른 수, 쓴 글의 수, 걸린 시간. 학생이 쓴 글은 보내지 않는다.
var Live=(function(){
 var base=String(window.LIVE_URL||'').replace(/\/+$/,''),last=0,timer=0,wait=null;
 function on(){return /^https?:\/\//.test(base)}
 function url(room,sub){return base+'/rooms/'+encodeURIComponent(room)+(sub||'')+'.json'}
 function req(m,room,sub,body){return fetch(url(room,sub),{method:m,body:body===undefined?undefined:JSON.stringify(body),keepalive:m!=='GET'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
 function flush(){if(!wait)return;var p=wait;wait=null;last=Date.now();req('PUT',p.room,'/kids/'+p.id,p.data).catch(function(){})}
 function send(room,id,data){if(!on())return;data.t={'.sv':'timestamp'};wait={room:room,id:id,data:data};clearTimeout(timer);timer=setTimeout(flush,Math.max(0,4000-(Date.now()-last)))}
 function put(o,path,data,merge){var ks=path.split('/').filter(Boolean),i,k;if(!ks.length){if(merge&&o.v&&typeof o.v==='object')Object.keys(data||{}).forEach(function(x){if(data[x]===null)delete o.v[x];else o.v[x]=data[x]});else o.v=data;return}
  if(!o.v||typeof o.v!=='object')o.v={};var at=o.v;for(i=0;i<ks.length-1;i++){k=ks[i];if(!at[k]||typeof at[k]!=='object')at[k]={};at=at[k]}k=ks[ks.length-1];
  if(data===null)delete at[k];else if(merge&&data&&typeof data==='object'&&at[k]&&typeof at[k]==='object')Object.keys(data).forEach(function(x){if(data[x]===null)delete at[k][x];else at[k][x]=data[x]});else at[k]=data}
 function watch(room,cb,bad){var es=new EventSource(url(room)),o={v:null};
  function got(merge){return function(e){try{var m=JSON.parse(e.data);put(o,m.path,m.data,merge);cb(o.v||{})}catch(x){}}}
  es.addEventListener('put',got(false));es.addEventListener('patch',got(true));es.onerror=function(){if(bad)bad()};es.onopen=function(){if(bad)bad(true)};
  return function(){es.close()}}
 return{on:on,send:send,watch:watch,get:function(room,sub){return req('GET',room,sub)},set:function(room,sub,v){return req('PUT',room,sub,v)},clear:function(room){return req('DELETE',room,'')}}
})();
