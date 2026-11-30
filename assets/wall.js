/* Mabs · the wall: raw lime burnished to tadelakt (WebGL).
   Mabs.wall.dim (0..1) dims it to night plaster; Mabs.wall.sweep() runs the trowel once per visit. */
window.Mabs=window.Mabs||{};
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let polished=false;try{polished=!!sessionStorage.getItem('mabsPolished')}catch(e){}
Mabs.wall={dim:0,polished,sweep:()=>{}};
const wall=Mabs.wall;
let cv=document.getElementById('wall');if(!cv){cv=document.createElement('canvas');cv.id='wall';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);const fb=document.createElement('div');fb.className='wall-fallback';fb.setAttribute('aria-hidden','true');cv.after(fb);const gr=document.createElement('div');gr.className='grain';gr.setAttribute('aria-hidden','true');fb.after(gr)}const gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
if(gl){
  const vs=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
  const fs=`precision highp float;
uniform sampler2D H,M,S;uniform vec2 res,lp;uniform float sc,dim,dpr,cure;
float h(vec2 u){return texture2D(H,u).r;}
void main(){
  vec2 sv=gl_FragCoord.xy/res;
  vec2 px=gl_FragCoord.xy;px.y=res.y-px.y;
  float tile=760.*dpr;
  vec2 uv=(px+vec2(0.,sc*.45*dpr))/tile;
  float big=h(uv*.23+.31),mid=h(uv*.61+.17);
  float m=texture2D(M,sv).r,wet=smoothstep(.08,1.,texture2D(S,sv).r)*.8;
  float pol=smoothstep(.30,.62,m*1.1+cure*1.3-(big-.5)*.9-(mid-.5)*.35);
  float e=2./1024.;
  float hx=h(uv+vec2(e,0.))-h(uv-vec2(e,0.));
  float hy=h(uv+vec2(0.,e))-h(uv-vec2(0.,e));
  float k=mix(3.6,1.8,pol)*mix(1.,.45,dim);
  vec3 n=normalize(vec3(-hx*k,hy*k,1.));
  vec3 L=vec3(lp*dpr,520.*dpr)-vec3(px,0.);float d=length(L);L/=d;
  float fall=1./(1.+pow(d/(760.*dpr),2.));
  float diff=max(dot(n,L),0.);
  float nh=max(dot(n,normalize(L+vec3(0.,0.,1.))),0.);
  float spec=pow(nh,mix(12.,30.,pol))*mix(.025,.07,pol);
  float amb=max(dot(n,normalize(vec3(-.45,.55,.7))),0.);
  vec3 raw=mix(vec3(.71,.70,.69),vec3(.79,.78,.77),smoothstep(.15,.85,big));
  vec3 sand=mix(vec3(.81,.77,.72),vec3(.90,.87,.82),smoothstep(.15,.85,big));
  sand*=mix(1.,.93,smoothstep(.42,.62,mid)*.6);
  float rim=pol*(1.-pol)*4.;
  float fine=h(uv);sand*=1.-.07*smoothstep(.44,.22,fine);raw*=1.-.10*smoothstep(.44,.22,fine);
  vec3 base=mix(raw,sand,pol)*(1.-.09*rim-.12*wet);
  vec3 warm=vec3(1.,.93,.80);
  float sp=spec*(1.+rim*1.2+wet*1.6);
  vec3 col=base*(.76+.12*amb)+base*warm*diff*fall*.26+warm*sp*fall-.01;
  vec2 q=sv-.5;float vig=1.-dot(q,q)*.5;
  vec3 night=base*vec3(.22,.19,.17)*(.72+.28*amb)+warm*diff*fall*.10*base+warm*sp*fall*.30;
  gl_FragColor=vec4(mix(col,night,dim)*vig,1.);
}`;
  const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(s));return s};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(pr,n);const u={};['res','lp','sc','dim','dpr','cure','H','M','S'].forEach(n=>u[n]=U(n));
  gl.uniform1i(u.H,0);gl.uniform1i(u.M,1);gl.uniform1i(u.S,2);
  const mkTex=unit=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t};
  const tH=mkTex(0),tM=mkTex(1),tS=mkTex(2);let ready=false;
  const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tH);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,im);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
    ready=true;const fb=document.querySelector('.wall-fallback');if(fb)fb.style.display='none';};
  im.src='img/plaster.jpg';

  /* polish (permanent) and wet sheen (dries) masks, in screen space, 256 px wide */
  const MW=256;let ms=MW/innerWidth;
  const mk=()=>{const c=document.createElement('canvas');c.width=MW;c.height=Math.max(8,Math.round(innerHeight*ms));const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);return[c,x]};
  let[mc,mx]=mk(),[wc,wx]=mk();let mDirty=true,wetLive=150;
  const dab=(x,ctx,px,py,r,a)=>{px*=ms;py*=ms;r*=ms;const g=ctx.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.6,`rgba(255,255,255,${a*.45})`);g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(px-r,py-r,r*2,r*2)};
  const up=(t,unit,c)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)};
  const shift=(c,x,dy)=>{x.globalCompositeOperation='copy';x.drawImage(c,0,dy);x.globalCompositeOperation='source-over';if(dy<0){x.fillStyle='#000';x.fillRect(0,c.height+dy,c.width,-dy)}else if(dy>0){x.fillStyle='#000';x.fillRect(0,0,c.width,dy)}};

  let dpr=1;const size=()=>{dpr=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);gl.viewport(0,0,cv.width,cv.height);
    const om=mc,ow=wc;ms=MW/innerWidth;[mc,mx]=mk();[wc,wx]=mk();mx.drawImage(om,0,0,mc.width,mc.height);wx.drawImage(ow,0,0,wc.width,wc.height);mDirty=true;wetLive=150};
  size();addEventListener('resize',size);

  /* one fixed light from the ceiling spots, no cursor effect */
  let lx=innerWidth*.5,ly=-innerHeight*.08,dimS=0;

  /* the trowel: arcs that burnish raw lime into sand */
  const strokes=[];let cureT0=null;
  wall.sweep=()=>{if(cureT0!=null||cure>=1)return;try{sessionStorage.setItem('mabsPolished','1')}catch(e){}const W=innerWidth,Hh=innerHeight,t=performance.now();
    const arcs=[[.18,1.15,.78,-2.75,-.95],[.84,1.08,.72,-2.25,-.45],[.5,1.45,1.12,-2.45,-.7],[.28,-.25,.62,.35,2.3],[.78,-.15,.58,.55,2.55],[.5,.5,.36,-3.1,.2]];
    arcs.forEach((a,i)=>strokes.push({cx:W*a[0],cy:Hh*a[1],r:Hh*a[2],a0:a[3],a1:a[4],t0:t+i*230,dur:950,last:a[3]}));
    cureT0=t+900;};
  const easeIO=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  let raf=0,t0=performance.now(),lastSc=scrollY,acc=0,cure=(RM||wall.polished)?1:0;
  const frame=now=>{
    raf=0;const t=(now-t0)/1000;
    lx=innerWidth*.5;ly=-innerHeight*.08;dimS+=(wall.dim-dimS)*(RM?1:.08);
    // keep the masks glued to the wall as it scrolls (wall moves at .45)
    acc+=(scrollY-lastSc)*.45*ms;lastSc=scrollY;const di=Math.trunc(acc);if(di){acc-=di;shift(mc,mx,-di);mDirty=true;if(wetLive>0)shift(wc,wx,-di)}
    // trowel strokes
    for(let i=strokes.length-1;i>=0;i--){const s=strokes[i];const p=(now-s.t0)/s.dur;if(p<0)continue;const pe=easeIO(Math.min(1,p)),a=s.a0+(s.a1-s.a0)*pe;
      const n=Math.max(1,Math.ceil(Math.abs(a-s.last)*s.r/10));
      for(let j=1;j<=n;j++){const aa=s.last+(a-s.last)*j/n,x=s.cx+Math.cos(aa)*s.r,y=s.cy+Math.sin(aa)*s.r;
        mx.globalCompositeOperation='lighter';dab(0,mx,x,y,120,.10);mx.globalCompositeOperation='source-over';
        wx.globalCompositeOperation='lighter';dab(0,wx,x,y,90,.10);wx.globalCompositeOperation='source-over'}
      s.last=a;mDirty=true;wetLive=150;if(p>=1)strokes.splice(i,1)}
    if(cureT0!=null&&!RM)cure=Math.min(1,Math.max(0,(now-cureT0)/5200));
    // the sheen dries
    const wetOn=wetLive>0;if(wetOn){wetLive--;wx.fillStyle=wetLive?'rgba(0,0,0,.045)':'#000';wx.fillRect(0,0,wc.width,wc.height)}
    if(ready){if(mDirty){up(tM,1,mc);mDirty=false}if(wetOn)up(tS,2,wc);
      gl.uniform2f(u.res,cv.width,cv.height);gl.uniform2f(u.lp,lx,ly);gl.uniform1f(u.sc,scrollY);gl.uniform1f(u.dim,dimS);gl.uniform1f(u.dpr,dpr);gl.uniform1f(u.cure,easeIO(cure));
      gl.drawArrays(gl.TRIANGLES,0,3)}
    if(!document.hidden&&!lost)raf=requestAnimationFrame(frame);
  };
  const start=()=>{if(!raf)raf=requestAnimationFrame(frame)};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!lost)start()});
  let lost=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;if(raf)cancelAnimationFrame(raf);raf=0;cv.style.display='none';const fb=document.querySelector('.wall-fallback');if(fb)fb.style.display=''});
  start();
}
})();
