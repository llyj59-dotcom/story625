// 그림은 휘지 않는다. 사람과 나무의 움직임은 act.js의 컷(STORY.loops)이 맡고, 여기서는 빛과 눈 깜박임만 덧그린다.
// w 물에 비친 반짝임 / l 불빛(가운데, 반지름, 세기) / p 입김 / e 눈(x,y,너비, 짝) / t 입
STORY.move={
alley:[['l',40,38,30,24,.05]],
title:[],
summer:[['l',83,40,12,60,.05]],
dock:[['w',7,37,11,5,.6],['e',84.6,36.6,.8,0],['e',86.8,35.1,.8,0]],
depot:[['l',14.5,54,7,12,.2],['l',20,7,8,14,.14],['p',46.5,26,1],['p',35,40,1.8],['e',49.7,23,.6,0],['e',51.6,21.9,.6,0]],
reply:[['l',14,32,5,11,.2],['w',84,52,16,4,.5],['e',37.7,17.3,.7,0],['e',40,17.5,.5,0],['e',28,33.5,.75,1],['e',30.5,34.8,.55,1]],
graves:[],
gate:[['e',47.4,22.2,1.5,0],['e',54.1,20.7,1.5,0]],
'gate-g':[['e',47,24.5,1.7,0],['e',53,24.5,1.7,0]],
gate2:[],
house50:[['l',44,40,14,40,.05],['e',83.5,20.3,.8,0],['e',85.7,21.3,.55,0]],
bridge:[['w',57,32,9,5,.4],['l',57,32,4,5,.16]],
autumn:[['l',20,40,12,24,.06]],
home:[['l',63.8,42,9,18,.2],['e',28.9,23.5,.9,0],['e',31.2,25.2,.6,0],['e',76,38.1,1,1],['e',79.3,36.4,1,1]],
station:[['p',27.5,16,1],['p',97.5,36,1],['e',24.3,9.3,.65,0],['e',25.9,9.6,.45,0]],
road:[['p',47.5,37,2],['p',66.5,24,1.4],['e',42.6,30.2,1,0],['e',46,29.4,.8,0]],
barn:[['e',40.5,14.3,.9,0],['e',43.7,15.5,.85,0],['e',70.1,37.2,.75,1],['e',73.1,36.4,.75,1]],
night:[['l',47,31,9,18,.22],['l',80,16,12,26,.06]],
door:[['l',8.7,22,9,20,.24],['p',67.5,20,1],['e',69.3,14,.85,0],['e',71.7,12.4,.8,0]],
blanket:[['l',41.5,18,9,18,.24]],
letter:[['l',20,42,10,22,.24],['e',62.4,16.2,.7,0],['e',65.7,17.7,.9,0]],
morning:[['l',40,30,30,30,.05]],
hill:[['w',60,33,15,6,.6],['w',7.8,46,1.2,7,1.2]],
cargo:[['p',56,51,2.2],['p',58,36,1.6],['e',46.3,41.2,1.15,0],['e',51.4,42,1.1,0],['e',58.1,24.4,1.25,1],['e',63.8,21.7,1.25,1]],
seat:[],
letters:[['w',60,22,24,7,.7],['l',49,8,10,18,.1]],
tent:[['w',18,36,8,6,.7],['e',81,30,.9,0],['e',84.9,26.8,1.1,0]],
yeongdo:[['w',80,54,22,18,.8],['w',77,42,18,4,.5],['l',77.5,26,14,24,.1]],
hospital:[['e',38.2,17.5,1.15,0],['e',42.1,20.3,1,0],['e',65.3,28.3,.95,1],['e',69,25.2,1.1,1]],
july:[['l',34.5,10,13,26,.1],['w',50,34,9,5,.5],['e',21.2,19.8,.85,0],['e',23.6,21.1,.6,0],['e',39,25.8,.7,1],['e',41.2,26.6,.5,1],['e',65.1,29.4,.7,2],['e',67.4,28.2,.75,2],['e',82.4,30.4,.65,3],['e',84.8,28.9,.8,3]],
part:[['e',70.7,24.5,1.1,0],['e',75.9,20.5,1.2,0]],
farewell:[['p',89,25,1],['p',24,40,1],['e',85.7,23.3,.55,0],['e',87.2,24.2,.6,0]],
truck:[['p',33,28,1.2],['p',39,42,1.1],['e',30.4,24.8,.6,0],['e',31.5,24.8,.3,0],['e',35.9,38.8,.55,1],['e',37.2,38.7,.4,1]],
arrive:[['l',78,24,8,14,.12],['l',95,20,7,14,.12],['w',30,25,8,2,.4],['e',45.6,13.3,.7,0],['e',47.3,13.7,.5,0],['e',56.6,27.9,.65,1],['e',58.2,27.9,.45,1]],
reunion:[['w',38,28,9,7,.7],['l',35,13,10,18,.12],['e',24.7,26.1,.6,0],['e',26.6,26.1,.45,0]],
sew:[['l',22,40,24,20,.06],['l',62,14,24,16,.05]],
vacant:[['p',23.5,31,1],['p',32,17,1],['l',18,70,20,12,.06]],
daegu:[['l',84,8,8,12,.08],['e',43.7,27,.7,0],['e',45.7,26.7,.5,0],['e',35.9,12.3,.7,1],['e',38,12.8,.5,1]],
market:[['w',58,20,10,3,.4],['e',73.7,18.9,.65,0],['e',75.4,19.3,.45,0]],
fire:[['l',44,33,32,10,.22],['l',74,34,14,8,.08],['l',8,44,6,14,.16],['w',86,36,14,5,.6]],
relief:[['w',60,30,8,3,.4],['e',75.8,27.2,.55,0],['e',77.4,27.5,.4,0]],
school:[['l',50,64,30,10,.05]],
museum:[['l',50,56,11,14,.1],['l',46,30,26,22,.05]],
firstpage:[['l',50,36,40,14,.05]],
hut_write:[['l',16,24,12,24,.2]],
write50:[['l',82,30,18,30,.04]],
cargo_read:[['p',22,41,1.8],['p',37,43,1.8],['p',55,44,1.8],['p',64,44,1.8],['e',19,27.6,1.1,0],['e',32.6,30.4,1.2,1],['e',37.4,32,1.1,1],['e',48.3,35.6,1.2,2],['e',54.2,35.6,1.2,2],['e',64,30.8,1.2,3],['e',69,29.4,1.1,3],['e',79.8,37.8,1.2,4],['e',84.2,34,1.2,4]],
sprout:[['w',78,46,16,5,.5],['e',39.5,26.2,1.1,0],['e',43.7,27.3,1,0],['e',63.3,42.4,1.1,1],['e',67.1,42.2,1.1,1]],
grave_flower:[['e',42.7,27,1,0],['e',46.8,26.6,1,0]],
leaf50:[['e',63.5,51.3,.95,0],['e',66.5,51.6,.9,0]],
ddt51:[['e',47,23.2,.95,0],['e',50,22.6,.9,0],['e',60.8,24.6,.7,1]],
lift51:[['w',62,72,30,16,.7],['w',72,56,10,12,.6],['l',72.5,39,9,14,.12],['e',36.5,33.6,1.0,0]],
money53:[['l',73.5,20,9,18,.2],['l',67,65,10,16,.2],['e',23.6,31.4,.95,0],['e',27.2,32.2,.8,0],['e',39.1,48.6,.95,1],['e',42.5,48.6,.95,1],['e',56.4,29,.95,2],['e',60.2,27.8,.95,2],['e',78.9,36.6,.85,3],['e',81.8,35.8,.95,3]],
bank53:[['p',67,36,2.4],['p',46,62,1.8],['e',59.2,29.8,1,0],['e',63.5,29.2,1,0],['e',39.7,56.8,.95,1],['e',43.6,56.4,.95,1]],
care54:[['l',28,34,16,24,.06],['e',62.5,35.8,1.2,0],['e',68.3,33.4,1.3,0]],
leafread50:[['l',45.7,72,13,26,.22],['l',40,30,24,30,.05],['e',61.3,33.4,.95,0],['e',65.4,35.8,1,0]],
letter54:[['e',44.7,20.6,1.2,0],['e',50.6,17.9,1.3,0]],
ask54:[['e',47.4,23.6,1.2,0],['e',53.7,22.2,1.2,0],['e',72.8,21,.6,1],['e',75.4,20,.65,1]]
};
// 얼굴 그림: 눈 둘과 입
STORY.faceMove={mother_s:[57.1,30.7,70.7,32,65.2,44.8],gran:[61,30.3,73.3,30.5,67.6,44],sib_s:[54.5,34.5,68.8,35.4,64.3,47.2],aunt:[46,26,63,27,55,43],father:[56,37,73,38,64,55],friend:[60,36,77,37,70,52.5],kid_b:[55,35,69,36,64,50],kid_b_s:[50,34,67,36,60.5,51.5],kid_g:[60,35,74,36,68,49.5],kid_g_s:[64,37,80,39,74,53.5],mate:[66,44,83,45,75,61],mate_b:[55.2,37.5,72,38,63.4,50.6],mother:[55,32,69,33,62,46],nurse:[45,39,60,40,54,55],sib:[54,35.5,68,36,63,49],soldier:[54,29,67,29,60.5,42.5],teacher:[51,38,67,40,61,54.5]};
STORY.pixel={};
var Move=(function(){
 var MAX=28,FS='precision highp float;varying vec2 v;uniform sampler2D s;uniform vec4 A['+MAX+'];uniform vec4 B['+MAX+'];uniform float N,T,R;'
 +'void main(){vec2 u=v;vec3 add=vec3(0.);float dark=0.;vec4 lid=vec4(0.);for(int i=0;i<'+MAX+';i++){if(float(i)>=N)break;vec4 a=A[i],b=B[i];vec2 d=(u-a.xy)/a.zw;float q=dot(d,d);if(q>=1.)continue;float f=1.-q;f=f*f*(3.-2.*f);'
 +'if(b.x<3.5)add+=vec3(1.,.93,.8)*f*b.y*max(0.,sin(u.x*260.+sin(u.y*400.+T)*2.+T*1.6)*sin(u.y*520.-T*2.4)-.35);'  // 물에 비친 반짝임
 +'else if(b.x<5.5){add+=(b.z>.5?vec3(.92,.95,1.):vec3(1.,.74,.42))*f*b.y;}'                    // 빛, 입김
 +'else if(b.x<6.5){float h=sqrt(max(0.,1.-d.x*d.x)),lo=.62*h-.1,y=mix(-h,lo,b.y),e=1.-smoothstep(.76,1.,length(d));'
 +'vec3 k=vec3(floor(b.z/256.)/255.,mod(b.z,256.)/255.,b.w);float cov=(1.-smoothstep(y-.04,y+.04,d.y))*e;cov=max(cov,smoothstep(.75,1.,b.y)*e);lid=mix(lid,vec4(k*.97,1.),cov);'
 +'float ln=(1.-smoothstep(.05,.13,abs(d.y-y)))*(1.-smoothstep(.7,.95,abs(d.x)))*smoothstep(.12,.4,b.y);lid=mix(lid,vec4(k*.24,1.),ln);}'   // 눈꺼풀과 속눈썹
 +'else{vec2 k=d/vec2(1.,max(.02,b.y));dark=max(dark,(1.-smoothstep(.72,1.,dot(k,k)))*smoothstep(.2,.45,b.y));}}'                    // 입
 +'vec3 c=texture2D(s,clamp(u,.001,.999)).rgb;c=c*(1.-lid.a)+lid.rgb;c=mix(c,vec3(.27,.12,.10),dark*.85);c+=add*(1.-c*.45);gl_FragColor=vec4(c,1.);}';
 var RAD=Math.PI/180,all=[];
 function make(cls,maxW){
  var c=document.createElement('canvas'),g=null,pr,U={},tex=null,items=[],aspect=16/9,img=null,run=0,slow=0,last=0,skip=1,talk=0,dead=false,A=new Float32Array(MAX*4),B=new Float32Array(MAX*4),blink=[],t0=performance.now();c.className=cls;c.setAttribute('aria-hidden','true');
  function init(){g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g||g.getParameter(g.MAX_FRAGMENT_UNIFORM_VECTORS)<MAX*2+8||!g.getShaderPrecisionFormat(g.FRAGMENT_SHADER,g.HIGH_FLOAT).precision){dead=true;return}
   function sh(t,x){var o=g.createShader(t);g.shaderSource(o,x);g.compileShader(o);return o}pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)){dead=true;return}
   g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var l=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);['A','B','N','T','R'].forEach(function(n){U[n]=g.getUniformLocation(pr,n)});
   tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]].forEach(function(p){g.texParameteri(g.TEXTURE_2D,p[0],p[1])})}
  c.addEventListener('webglcontextlost',function(){dead=true;stop();c.classList.remove('on')});
  // 눈: 두세 번에 한 번씩 고르지 않게 깜박인다
  function lid(k,t){if(STORY.shut!=null)return STORY.shut;var b=blink[k]||(blink[k]={at:t+.8+Math.random()*3});if(t>b.at+.26)b.at=t+(Math.random()<.18?.12:2.2+Math.random()*3.6);var q=(t-b.at)/.26;return q<=0?1:1-Math.sin(Math.min(1,q)*Math.PI)}
  function frame(now){if(!run)return;requestAnimationFrame(frame);if(document.hidden||!c.isConnected){last=0;return}if(last&&now-last<1000/30*skip-4)return;
   if(last){slow=slow*.95+(now-last)*.05;if(slow>75*skip&&now-t0>5000){if(skip<2)skip=2;else{dead=true;stop();c.classList.remove('on');return}slow=0;t0=now}}last=now;draw(now/1000)}
  function draw(t){var n=0;function put(x,y,rx,ry,a,b,d,e){if(n>=MAX)return;var i=n*4;A[i]=x/100;A[i+1]=y/100;A[i+2]=rx/100;A[i+3]=ry/100;B[i]=a;B[i+1]=b;B[i+2]=d||0;B[i+3]=e||0;n++}
   items.forEach(function(m,i){var k=m[0],o=i*1.7,x;
    if(k==='w')put(m[1],m[2],m[3],m[4],3,.28*m[5]);
    else if(k==='l')put(m[1],m[2],m[3]*1.3,m[4]*1.3,5,m[5]*(.55+.25*Math.sin(t*5.3+o)+.2*Math.sin(t*8.7+o*2)+.12*Math.sin(t*2.1)),0);
    else if(k==='p'){x=((t+o)%3.4)/1.9;if(x<1)put(m[1]+x*2.2*m[3],m[2]-x*2.4*m[3],(1+x*2.4)*m[3],(1.2+x*3)*m[3],5,.34*Math.sin(x*Math.PI)*(1-x*.4),1)}
    else if(k==='e'){x=lid(m[4],t);if(x<.98)put(m[1],m[2],m[3]*1.3,m[3]*(m[5]||1.9),6,1-x,m.skin[0]*256+m.skin[1],m.skin[2]/255)}
    else if(k==='t'&&talk>t)put(m[1],m[2],m[3],m[4],7,.15+.85*Math.abs(Math.sin(t*9.5)*Math.sin(t*3.7+1)))});
   g.uniform4fv(U.A,A);g.uniform4fv(U.B,B);g.uniform1f(U.N,n);g.uniform1f(U.T,t%600);g.uniform1f(U.R,aspect);g.drawArrays(g.TRIANGLES,0,3)}
  function tone(im,all){var c2=document.createElement('canvas'),W=c2.width=800,H=c2.height=Math.round(800/aspect),x=c2.getContext('2d');x.drawImage(im,0,0,W,H);
   all.forEach(function(m){var P=[];all.filter(function(q){return q[4]===m[4]}).forEach(function(q){for(var i=-3;i<=3;i++)for(var j=0;j<4;j++){var p=x.getImageData(Math.max(0,Math.min(W-1,Math.round((q[1]+i*.4*q[3])/100*W))),Math.max(0,Math.min(H-1,Math.round((q[2]+(1.25+j*.22)*q[3]*(q[5]||2.1))/100*H))),1,1).data;if(p[0]>p[1]*1.08&&p[1]>p[2]*1.05&&p[0]>90)P.push([p[0],p[1],p[2],q===m?0:1])}});
    var own=P.filter(function(p){return !p[3]});if(own.length>13)P=own;P.sort(function(a,b){return a[0]+a[1]-b[0]-b[1]});m.skin=P.length?P[Math.floor(P.length*.62)]:[225,175,135]})}
  function stop(){run=0}
  // 파일로 연 게임에서는 그림을 바로 읽을 수 없어서, 글자로 바꾸어 둔 그림(media/move)을 쓴다
  function load(name,ok){var im=new Image();im.onload=function(){try{g.bindTexture(g.TEXTURE_2D,tex);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);if(g.getError())throw 0;ok(im)}catch(e){text()}};im.onerror=function(){};var once=0;
   function text(){if(once++)return;if(STORY.pixel[name]){im.src=STORY.pixel[name];return}var s=document.createElement('script');s.src='media/move/'+name+'.js';s.onload=function(){s.remove();if(STORY.pixel[name])im.src=STORY.pixel[name]};document.head.append(s)}
   if(location.protocol==='file:')text();else im.src='media/image/'+name+'.webp'}
  return{el:c,go:function(name,list,after,cssW){stop();c.classList.remove('on');c.remove();if(dead)return;if(!g)init();if(dead||!list||!list.length)return;var me=img=name+Math.random();after.after(c);
    load(name,function(im){if(img!==me||dead||!c.isConnected)return;aspect=im.naturalWidth/im.naturalHeight;var w=Math.min(im.naturalWidth,maxW,Math.round((cssW||after.clientWidth||maxW)*Math.min(2,devicePixelRatio||1)));if(cls!=="live")w=Math.min(maxW,Math.max(w,300));c.width=w;c.height=Math.round(w/aspect);g.viewport(0,0,c.width,c.height);items=list.filter(function(m){return m[0]!=='e'&&m[0]!=='t'}).concat(list.filter(function(m){return m[0]==='e'||m[0]==='t'}));tone(im,items.filter(function(m){return m[0]==='e'}));blink=[];last=0;slow=0;t0=performance.now();draw(t0/1000);c.classList.add('on');run=1;requestAnimationFrame(frame)})},
   talk:function(sec){talk=performance.now()/1000+sec},hush:function(){talk=0},stop:function(){stop();c.classList.remove('on');c.remove()},state:function(){return{dead:dead,run:run,skip:skip,slow:Math.round(slow),n:items.length,w:c.width}}}
 }
 var scene=make('live',1600),near=make('live face',420);
 return{scene:function(name,img){scene.go(name,STORY.move[name],img)},
  face:function(name,img){var f=STORY.faceMove[name];if(!f)return near.stop();near.go('face_'+name,[['e',f[0],f[1],4.7,0,.92],['e',f[2],f[3],3.6,0,1.15],['t',f[4],f[5]+.5,2.5,1.7]],img)},
  talk:near.talk,hush:near.hush,stop:function(){scene.stop();near.stop()},state:function(){return[scene.state(),near.state()]}}
})();
