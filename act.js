// 대사마다 이어지는 동작. 장면 이름 → { 대사 번호: 컷 }. 적지 않은 대사는 앞의 컷을 이어 간다.
// 컷: bg 배경 그림 / near 가까이 잡은 흐린 배경 / walk 옆으로 흐르는 배경 / a 인물마다의 동작 차례
// 동작: s 그림표, f 칸 번호들, d 길이(초), fps, x [처음,끝] 가로 자리, y 발밑, h 키(모두 화면을 100으로), flip 좌우 바꿈
//       talk [입 벌린 칸, 다문 칸], blink 가끔 끼워 넣는 눈 감은 칸
STORY.cels={give_b:[8,510,720,.497],give_g:[8,482,720,.506],run_b:[8,393,440,.586],run_g:[8,348,440,.631],look_b:[4,261,440,.539],look_g:[4,266,440,.52],pair:[8,460,460,.548],walk_a:[6,239,340,.478],walk_c:[6,253,320,.516],stand_b:[4,481,720,0.529],stand_g:[4,458,720,0.532]};
(function(){
 var N={y:84,h:77,x:[50,50]};
 function g(o){return Object.assign({s:'give'},N,o)}
 var arrive=[g({f:[0],d:1.3}),g({f:[2],d:.14}),g({f:[1],d:9,blink:[2,3,2]})],
  offer=[g({f:[1],d:.45}),g({f:[4],d:.2}),g({f:[6],d:9,talk:[5,6]})];
 var hike={walk:'snowfield',v:7,a:[
  [{s:'walk_a',f:[0,1,2,3,4,5],fps:6,x:[88,80],d:60,y:60,h:22}],[{s:'walk_c',f:[0,1,2,3,4,5],fps:5,x:[22,16],d:60,y:61,h:21}],
  [{s:'pair',f:[0,1,2,3,4,5,6,7],fps:7,x:[47,52],d:14,y:72,h:50}]]};
 function stand(near,smile){return{near:near,a:[[g({s:'stand',f:[0],d:30,talk:[1,0],blink:[2],after:smile?3:null})]]}}
 // 손동작: 네 장으로 그린 동작을 차례로 이어 보여 준다 [왼쪽, 위, 너비, 높이(%), 칸 수, 한 바퀴 초]
 STORY.loops={farewell:[42.5,17.778,30,35.556,7,1.25],part:[51.25,1.111,48.75,57.778,7,1.2],letter:[50,44.444,30,35.556,7,2.2],market:[3.75,15.556,30,35.556,7,2.6],hospital1:[33.75,37.778,31.875,37.778,4,2.2],house50:[66.25,36.667,33.75,40,6,3.4],reunion:[38.75,20,39.375,46.667,6,1.8],relief:[2.5,21.111,30,35.556,7,2.8],teach50:[40,28.889,39.375,46.667,4,1.6],empty50:[60,24.444,39.375,46.667,6,3],reunion3:[43.75,13.333,30,35.556,7,3.6],farewell1:[40.625,22.222,31.875,37.778,4,3],tent2:[56.25,37.778,39.375,46.667,7,3.4],summer2:[15.625,6.667,39.375,46.667,6,2],daegu:[53.125,47.778,31.875,37.778,4,2.8],blanket:[31.25,33.333,37.5,44.444,7,4.2]};
 STORY.act={
  y1:{2:stand('sew_near'),3:{bg:'sew'}},y2ma:{2:stand('sew_near',1),3:{bg:'firstpage'}},y2wi:{0:stand('sew_near'),2:stand('sew_near',1),3:{bg:'firstpage'}},y2ru:{1:stand('sew_near',1),2:{bg:'firstpage'}},
  a5:{0:stand(1),1:stand(1,1),2:{bg:'gate2'}},
  y2z:{0:{near:1,a:[[g({f:[0],d:.5}),g({f:[4],d:.2}),g({f:[7],d:9})]]},
   1:{bg:'alley',a:[[{s:'run',f:[0,1,2,3,4,5,6,7],fps:12,x:[-14,114],d:2.6,y:71,h:46},{s:'',d:.5},{s:'run',f:[0,1,2,3,4,5,6,7],fps:12,x:[114,-14],d:2.6,y:71,h:46,flip:1},{s:'',d:.5}]],loop:1}},
  a1:{0:{bg:'alley'},
   1:{bg:'alley',a:[[{s:'run',f:[0,1,2,3,4,5,6,7],fps:12,x:[-14,47],d:1.9,y:71,h:46},{cut:'near'},arrive[0],arrive[1],arrive[2]]]},
   2:{near:1,a:[offer]},
   3:{near:1,a:[[g({f:[6],d:9})]]},
   4:{near:1,a:[[g({f:[6],d:9,talk:[5,6],after:7})]]},
   5:{bg:'alley',a:[[{s:'look',f:[0,1],fps:4,x:[56,45],d:2.2,y:71,h:46},{s:'look',f:[1],d:.5,x:[45,45],y:71,h:46},{s:'look',f:[2],d:.35,x:[45,45],y:71,h:46},{s:'look',f:[3],d:9,x:[45,45],y:71,h:46}]]},
   6:{bg:'alley'}},
  v3:{0:hike,1:hike,2:{bg:'road'},3:hike},v10:{0:hike},v9wa:{0:hike,1:{bg:'road'},2:hike},n12ke:{0:{bg:'road'},1:hike,2:{bg:'road'}}
 };
})();
// 그림에서 떼어 낸 물건. 옆 그림은 그대로 두고 이것만 움직인다. [그림, 왼쪽, 위, 너비, 축 x, 축 y, 움직임]
STORY.props={summer:[['fan',37.2,23.13,14,8,76,'fanning']]};
// 말하는 사람의 얼굴 자리. 대사마다 화면이 그 사람을 향한다
STORY.at={sprout:{'할머니':[39,22],'동생':[66,40]},dock_talk:{'군인':[50,25]},hut_five:{'아버지':[57,22],'할머니':[82,24],'어머니':[23,20],'동생':[37,32]},bridge_two:{'친구':[45,28],'새 짝':[45,28]},bridge_aunt:{'친구의 이모':[54,28],'친구':[37,22]},hut_in:{'어머니':[37,22],'동생':[75,26]},vacant_eat:{'동생':[31,30],'어머니':[67,22]},cargo_photo:{'어머니':[63,28],'동생':[41,38]},persimmon:{'어머니':[31,14],'동생':[48,28]},pack50:{'아버지':[27,22],'어머니':[69,22]},trade50:{'동생':[86,27]},distant50:{'아버지':[84,14],'어머니':[28,22]},gran50:{'할머니':[51,27]},hide50:{'할머니':[29,24]},news50:{'이웃 아주머니':[78,30],'아버지':[31,30]},lost50:{'어머니':[29,22]},summer2:{'동생':[62,27],'할머니':[31,18]},empty50:{'아버지':[22,25],'어머니':[78,24],'이웃 아주머니':[50,13]},barley50:{'어머니':[54,24],'할머니':[35,20],'아버지':[54,24]},teach50:{'동생':[57,30]},write50:{'할머니':[31,22]},home2:{'어머니':[29,22],'동생':[71,34]},farewell:{'아버지':[87,22],'할머니':[59,32],'어머니':[17,20]},farewell1:{'어머니':[49,30]},reunion3:{'할머니':[51,25]},door:{'군인':[71,14],'병사':[71,14]},door2:{'군인':[73,26],'병사':[73,26]},part2:{'친구':[75,22]},house2:{'아버지':[35,20],'어머니':[64,22]},house50:{'아버지':[21,20],'어머니':[83,20]},home:{'어머니':[29,22],'동생':[78,36]},summer:{'할머니':[33,16],'동생':[43,49],'어머니':[33,16]}};
// 동작을 그리는 곳
var Cel=(function(){
 var c=document.createElement('canvas'),x=c.getContext('2d'),pic={},shot=null,t0=0,run=0,talk=0,who='g',last=0,spoke=0;c.className='cel';c.setAttribute('aria-hidden','true');
 function im(n,dir){var k=n;if(!pic[k]){pic[k]=new Image();pic[k].src='media/cel/'+n+'.webp'}return pic[k]}
 function name(s){return STORY.cels[s]?s:s+'_'+(who==='g'?'b':'g')}   // 단짝은 주인공과 다른 아이
 function cover(m,dx,z){var W=c.width,H=c.height;x.drawImage(m,(dx||0)*W/100-W*(z-1)/2,-H*(z-1)/2,W*z,H*z)}
 function beat(tr,t,loop){var i=0,sum=tr.reduce(function(a,b){return a+(b.d||0)},0),near=false;if(loop)t=t%sum;for(;i<tr.length;i++){if(tr[i].cut){near=true;continue}if(t<tr[i].d||i===tr.length-1)return{b:tr[i],t:t,near:near};t-=tr[i].d}}
 function draw(now){var W=c.width,H=c.height,t=now-t0,quiet=c.closest('.calm')||calmNow;x.clearRect(0,0,W,H);
  if(shot.walk){var m=im(shot.walk);if(m.naturalWidth){var w=H*m.naturalWidth/m.naturalHeight,o=((quiet?0:t)*shot.v*W/100)%(2*w);for(var k=0,p=-o;p<W;p+=w,k++){x.save();if(k%2){x.translate(p+w,0);x.scale(-1,1);x.drawImage(m,0,0,w+1,H)}else x.drawImage(m,p,0,w+1,H);x.restore()}}}
  (shot.a||[]).forEach(function(tr,ti){var q=quiet?beat(tr,1e4):beat(tr,t,shot.loop),b=q.b,u=q.t;if((shot.near||q.near)&&!ti){var z=1.03+Math.min(.05,t*.004);cover(im(shot.near&&shot.near!==1?shot.near:'alley_near'),0,z)}if(!b.s)return;
   var n=name(b.s),d=STORY.cels[n],g=im(n),f;if(!g.naturalWidth)return;
   if(b.talk&&talk>now&&!quiet){f=b.talk[Math.sin(now*17)+.6*Math.sin(now*7.3)>-.1?0:1];spoke=1}else if(b.after!=null&&(spoke||quiet))f=b.after;else if(b.blink&&!quiet&&u%3.4>3.4-.07*b.blink.length)f=b.blink[Math.floor((u%3.4-(3.4-.07*b.blink.length))/.07)]||b.blink[0];else f=b.f[quiet?0:Math.floor(u*(b.fps||1))%b.f.length];
   var r=Math.min(1,u/b.d),px=(b.x[0]+(b.x[1]-b.x[0])*r)*W/100,h=b.h*H/100,k2=h/d[2],w2=d[1]*k2,br=b.f.length===1&&!quiet?1+.0045*Math.sin(now*2.1):1,y=b.y*H/100;
   if(b.y<80){x.fillStyle='rgba(20,18,30,.22)';x.beginPath();x.ellipse(px,y-h*.02,h*.2,h*.028,0,0,7);x.fill()}
   x.save();x.translate(px,y);x.scale(b.flip?-1:1,br);x.drawImage(g,f*d[1],0,d[1],d[2],-w2*d[3],-h,w2,h);x.restore()})}
 var calmNow=false;
 function frame(ms){if(!run)return;requestAnimationFrame(frame);if(document.hidden||!c.isConnected||ms-last<30)return;last=ms;draw(ms/1000)}
 return{play:function(art,s,w,quiet){who=w;calmNow=quiet;spoke=0;if(!s||!s.a){run=0;shot=null;c.remove();return}shot=s;t0=performance.now()/1000;var W=Math.min(1600,Math.round((art.clientWidth||1280)*Math.min(2,devicePixelRatio||1)));if(c.width!==W){c.width=W;c.height=Math.round(W*9/16)}art.append(c);
   if(quiet){run=0;var go=function(){if(shot===s)draw(t0)};go();setTimeout(go,300);setTimeout(go,1500)}else if(!run){run=1;requestAnimationFrame(frame)}},
  talk:function(sec){talk=performance.now()/1000+sec},hush:function(){talk=0},warm:function(list){list.forEach(function(s){im(name(s))})},
  shotOf:function(node,i){var A=STORY.act[node];if(!A)return null;for(;i>=0;i--)if(A[i])return A[i];return null}}
})();
