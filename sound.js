// 음악, 바탕 소리, 효과음. 모두 이 게임을 위해 직접 만든 소리이며 media/sound에 있다.
// 파일로 바로 열어도 들리도록, 필요할 때 그 소리만 스크립트로 불러온다.
var Sound=(function(){
 var ac,mus,amb,eff,vol={m:.6,e:.7},data={},want={},M=null,A=null,mk=null,ak=null,runs=[],awake=false,quiet=false;
 function init(){if(ac)return true;var C=window.AudioContext||window.webkitAudioContext;if(!C)return false;try{ac=new C();mus=ac.createGain();amb=ac.createGain();eff=ac.createGain();[mus,amb,eff].forEach(function(g){g.connect(ac.destination)});level()}catch(e){ac=null;return false}return true}
 function level(){if(!ac)return;var t=ac.currentTime;mus.gain.setTargetAtTime(quiet?0:vol.m*.85,t,.08);amb.gain.setTargetAtTime(quiet?0:vol.e*1.1,t,.08);eff.gain.setTargetAtTime(quiet?0:vol.e,t,.05)}
 // 소리 하나를 불러와 풀고 f에 넘긴다. 실패하면 조용히 넘어간다
 function load(k,f){if(data[k])return f(data[k]);if(want[k]){want[k].push(f);return}want[k]=[f];var s=document.createElement('script');s.src='media/sound/'+k+'.js';s.onerror=function(){delete want[k];s.remove()};s.onload=function(){s.remove()};document.head.append(s)}
 function put(k,b,again){var q=want[k]||[],s=atob(b),u=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)u[i]=s.charCodeAt(i);if(!ac){delete want[k];return}
  var j=ac.decodeAudioData(u.buffer,function(d){delete want[k];data[k]=d;q.forEach(function(f){f(d)});trim(k)},function(){if(again)delete want[k];else setTimeout(function(){put(k,b,true)},700)});if(j&&j.catch)j.catch(function(){})}
 // 긴 소리는 기억 공간을 많이 쓰므로 지금 나는 것만 남긴다
 function trim(k){Object.keys(data).forEach(function(x){if(x!==k&&x!==mk&&x!=='a_'+ak&&x.indexOf('f_')!==0)delete data[x]})}
 function start(d,out,o){var s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime+(o.wait||0);s.buffer=d;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(o.g||1,t+(o.fade||.01));if(o.loop){s.loop=true;s.loopStart=.15;s.loopEnd=14.15}s.connect(g);g.connect(out);s.start(t,o.loop?.15:0);return{s:s,g:g,stop:function(f){var n=ac.currentTime;clearTimeout(this.t);this.dead=true;g.gain.cancelScheduledValues(n);g.gain.setTargetAtTime(0,n,f/3);try{s.stop(n+f*1.6)}catch(e){}}}}
 function music(k){if(k===mk&&(M||!k))return;mk=k;if(M){M.stop(1.8);M=null}if(!k||!awake)return;load(k,function(d){if(mk!==k||M)return;(function turn(first){if(mk!==k)return;var r=M=start(d,mus,{g:k==='alarm'?.45:1,fade:first?1.6:.3});r.s.onended=function(){if(!r.dead)r.t=setTimeout(function(){turn(false)},7000)}})(true)})}
 function bed(k){if(k===ak&&(A||!k))return;ak=k;if(A){A.stop(1.2);A=null}if(!k||!awake)return;load('a_'+k,function(d){if(ak===k&&!A)A=start(d,amb,{g:k==='bigfire'?.35:1,loop:true,fade:1.4})})}
 function hush(){runs.forEach(function(r){if(!r.dead)r.stop(.5)});runs=[]}
 function fx(k,o){if(!k||!awake||!init())return;o=o||{};var asked=Date.now(),at=o.scene;load('f_'+k,function(d){if(Date.now()-asked>1500||at&&at!==cue.at)return;var r=start(d,eff,{g:o.g||{boom:.6,snowstep:.55,pencil:.7,whistle:.7,chapter:.75,puff:.45,bang:.55,horn:.8,knock:.8}[k]||1,wait:o.wait});if(at)runs.push(r)})}
 // 장면이 바뀌면 음악과 바탕 소리를 바꾸고, 대사마다 정한 효과음을 낸다
 function scene(node,bg,kind){hush();cue.at='';var m=CUE.node[node]||bg&&CUE.bg[bg]||CUE.kind[kind]||[null,null];music(m[0]);bed(m[1])}
 function cue(node,i){var c=CUE.line[node+'.'+i];hush();cue.at=node+'.'+i;if(c)[].concat(c).forEach(function(x){var p=x.split('@');if(p[0]==='-')return music(null);fx(p[0],{wait:+p[1]||.15,scene:cue.at})})}
 function wake(){if(!init())return;if(ac.state!=='running')ac.resume();if(!awake){awake=true;var m=mk,a=ak;mk=ak=null;music(m);bed(a)}}
 document.addEventListener('visibilitychange',function(){if(!ac||!awake)return;if(document.hidden)ac.suspend();else ac.resume()});
 ['pointerup','keydown'].forEach(function(e){document.addEventListener(e,wake,{capture:true})});
 return{put:put,wake:wake,scene:scene,cue:cue,fx:fx,none:function(){hush();cue.at='';music(null);bed(null)},volume:function(m,e,q){vol.m=m;vol.e=e;quiet=q;level()},
  react:function(k){fx(CUE.react[k])},state:function(){return{music:mk,bed:ak,on:!!M,awake:awake,ctx:ac&&ac.state}}}
})();
// 장면마다 [음악, 바탕 소리]. null은 일부러 비운 고요
var CUE={
 bg:{title:['road','snow'],first:['friend','wind'],sew:['friend','birds'],gate:['home','birds'],house50:['worry','room'],kitchen50:['worry','room'],yard50:['worry','crowd'],mine50:['worry','room'],gate2:['worry','crowd'],bridge:['worry','rain'],summer:['worry','night'],leaf50:[null,'wind'],leafread50:['worry','night'],autumn:['warm','birds'],school:['warm','birds'],farewell:['letter','snow'],
  home:['letter','snow'],station:['road','station'],cargo:['train','train'],road:['road','snow'],vacant:['letter','wind'],barn:['letter','wind'],night:['worry','wind'],door:[null,'wind'],blanket:['warm','wind'],letter:['letter','wind'],morning:['warm','wind'],winter:['road','snow'],truck:['road','snow'],depot:['letter','station'],daegu:['desk','crowd'],ddt51:[null,'station'],
  arrive:['busan','harbor'],hill:['busan','sea'],dock:['busan','harbor'],pier51:['busan','harbor'],museum:['desk',null],reunion:['warm','sea'],tent_sept:['warm','tent'],tent:['warm','tent'],yeongdo:['letter','harbor'],lift51:[null,'harbor'],market:['busan','market'],
  reply:['letter','room'],money53:['worry','room'],bank53:['worry','crowd'],part:['letter','station'],hospital:['warm',null],july:['desk','night'],graves:['desk','wind'],grave_col:['desk','wind'],fire:['alarm','bigfire'],relief:['warm','crowd'],danny53:['warm','fire'],seat:['busan','birds'],letters:['letter','birds'],care54:['friend','birds'],letter54:['letter','birds'],ask54:['friend','crowd']},
 node:{y1:['home','birds'],qy1:['home','birds'],a5:['letter','wind'],g1:['letter','harbor'],p1:['letter','harbor'],d1:[null,'sea'],y2z:['friend','birds'],a1:['friend','birds'],qa2:['friend','birds'],n9:[null,'wind'],s2:[null,'wind'],u2re:['desk','wind'],d9:['peace','birds']},
 kind:{open:[null,'wind'],cards:['desk',null],judge:['desk',null],vets:['desk',null],now:['desk',null],museum:['desk',null],end:['desk',null],book:['peace',null],path:['desk',null]},
 react:{wave:'radio',pour:'rice',steam:'cloth',leafy:'leaves',step:'walk',dust:'cloth',spark:'pick',talk:'lift',page:'page',trace:'pencil',water:'water',flip:'page'},
 line:{'y1.3':'page','y1.6':'page','y2wi.3':'pencil','a4go.1':'cloth','a6.0':'cart','a6.1':'boom@0.6','k2ho.0':'page','k2ho.1':'knock@0.5','k3.2':'latch','a8wr.0':'pencil','l1.0':'plane','l2ke.0':'page','l2ke.2':'page','l2in.1':'page','a9.0':'booms','a10hi.0':'booms','y6.0':'door','y7si.0':'pencil','y7sw.0':'broom','y7sw.1':['broom','broom@0.35','broom@0.8'],'y9do.0':'pencil','a11.1':'page',
  'n2.2':'cloth','n4.0':'whistle','n4bo.1':'page','n4ph.1':'pencil','n5.0':['truck','snowstep@2.4'],'v2no.1':'pencil','n8.4':'snowstep@0.7','n9.0':'door','n10.0':['door','cloth@1.6'],'s1.2':'page','s2.0':'door','n11.3':'pencil','n13.0':'booms','n12sh.0':'snowstep','v8.0':'truck','v9wa.0':'truck','r3.0':'whistle','l3.0':'puff@1.6',
  'g3ti.0':'hammer','p1.2':'horn','p2dr.1':'pencil','b8.0':'pencil','l6ho.0':'horn@0.5','w3a.1':'pencil','o2da.0':'pencil','o3.4':'pencil','l7.0':'bang','z1.8':'pencil','z2br.0':'page','z2ma.0':'page','z2st.0':'page','z3.1':'pencil','m3.0':'pencil','u2wr.0':'pencil','d4.9':'-','d8.6':'pencil','d8.7':'whistle','f3li.0':'pencil','e3.1':'page','e3.2':'pencil','v9wr.5':'pencil','d9.3':'page','d9.11':'pencil','d9.14':'pencil'}};
