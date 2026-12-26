// The Pit 05.6D. Build native-scale 320x240 sprite animations and mono PCM effects.
// Run from the new game directory, passing a path to the prior playtest as argv[2].
const fs=require('node:fs'), z=require('node:zlib'), path=require('node:path')
const root=process.argv[2]
if(!root||path.resolve(root)===process.cwd())throw Error('Supply the 05.6 source directory')
const {sin,cos,PI,round,floor,abs,max,min,pow,exp}=Math
let seed=561
function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function png(w,h,p){
 const chunk=(name,data)=>{let b=Buffer.alloc(12+data.length);b.writeUInt32BE(data.length);b.write(name,4);data.copy(b,8);b.writeUInt32BE(z.crc32(b.subarray(4,-4)),b.length-4);return b}
 let hdr=Buffer.alloc(13);hdr.writeUInt32BE(w);hdr.writeUInt32BE(h,4);hdr[8]=8;hdr[9]=6
 let data=Buffer.alloc(h*(1+w*4))
 p.forEach((v,i)=>data.writeUInt32BE(v>>>0,1+4*i+floor(i/w)))
 return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',hdr),chunk('IDAT',z.deflateSync(data)),chunk('IEND',Buffer.alloc(0))])
}
const frames=[],air=[]
const palette=s=>s.split(' ').map(c=>parseInt(c+'ff',16))
const heat=palette('94252b d93a1f f66a18 ffb124 ffe65b fff8ca'), frost=palette('284365 4984ae 89d8ff cef8ff ffffff'), iron=palette('3f435c 657895 a4bbcc dee8ec ffffff'), red=palette('601329 93152a c2232c f44635 ff9b64')
function anim(id,w,h,n,speed,draw,ax=w>>1,ay=h>>1){
 let rows=['[Begin Action '+id+']']
 for(let f=0;f<n;f++){
  let p=new Uint32Array(w*h)
  function dot(x,y,c){x=round(x)+ax;y=round(y)+ay;if(x>=0&&x<w&&y>=0&&y<h)p[y*w+x]=c}
  function line(x,y,u,v,c){let d=max(1,abs(u-x),abs(v-y));for(let j=0;j<=Math.ceil(d);j++)dot(x+(u-x)*j/d,y+(v-y)*j/d,c)}
  function oval(x,y,a,b,c){for(let i=-floor(b);i<=b;i++){let k=round(a*Math.sqrt(max(0,1-i*i/(b*b||1))));line(x-k,y+i,x+k,y+i,c)}}
  draw(f,n,dot,line,oval)
  frames.push({id,f,w,h,ax,ay,p})
  rows.push(id+','+f+',0,0,'+speed)
 }
 air.push(rows.join('\n'))
}
// Flame lobes move independently of the hitbox. Each color band is one native pixel or wider.
function tongue(x,y,h,r,t,dot,drift=0){
 for(let i=0;i<h;i++){
  let a=i/h, mid=x+drift*a+sin(t+a*5)*r*a, w=max(.3,r*(1-a)*(1+0.24*sin(8*a+t)))
  for(let j=-floor(w);j<=w;j++){
   let v=(1-a)*(1-abs(j)/(w+.6))
   dot(mid+j,y-i,heat[min(5,1+floor(5.5*v))])
  }
 }
}
for(let k=0;k<6;k++)anim(11000+k,52,24,1,1,(f,n,dot,line,oval)=>{
 let t=k*PI/3
 for(let x=-38;x<=7;x++){
  let u=(x+38)/45, w=min(1,(1-u)*6.5)*(.5+6*u+sin(x*.41+t)*1.3)
  for(let y=-9;y<=8;y++){
   let d=abs(y+sin(x*.4+t)*1.2*(1-u)+.6)
   let v=w-d
   if(v>0)dot(x,y,heat[min(5,1+floor(v))])
  }
 }
 for(let j=0;j<4;j++)tongue(-j*6,-2,4+round(4*(1+sin(t+j*2))),2.7,t+j,dot,-6)
 oval(0,0,4,2,heat[5])
 for(let i=0;i<10;i++)dot(-10-rnd()*29,(rnd()-.5)*15,heat[2+i%3])
},41,13)
for(let k=0;k<6;k++)anim(11010+k,34,30,1,1,(f,n,dot,line,oval)=>{
 let t=k*1.5
 for(let j=0;j<9;j++){let a=j*2.4+t,r=4+(k+j)%7;line(cos(a)*r,sin(a)*r,cos(a)*(r+2),sin(a)*(r+2),heat[2+j%4])}
 if(k>=1){oval(0,1,k+2,2,heat[2]);for(let i=-1;i<=1;i++)tongue(i*4,1,k+2+(i+1)%3,2,t+i,dot,-1)}
})
anim(11020,82,56,9,2,(f,n,dot,line,oval)=>{
 let t=f/n
 if(f<4){line(-18+f*3,0,4+f*3,0,heat[5]);oval(f*3,0,9-f,3,heat[4])}
 for(let i=0;i<17;i++){
  let a=i*2.4,r=(7+i%6*4)*Math.sqrt(t+.05),x=cos(a)*r*.65+24*t-7,y=sin(a)*r*.86-6*t
  if(i%3===0&&f>3)oval(x,y,2,1,0x95645699)
  else if(f<5+i%4)tongue(x,y,round(10*(1-t)),max(0,3-f*.5),a+t,dot,x*.22)
 }
})
anim(11021,46,24,7,2,(f,n,dot,line,oval)=>{
 for(let j=0;j<13;j++)if(j%5+3>f)line(8-j*2-f,-f*(j%3)+j%4,10-j*2-f+max(0,4-f),-f*(j%3)+j%4,heat[max(1,5-floor(f*.8))])
})
// Single suspended tongues with a narrow root and irregular widening above it.
for(let k=0;k<7;k++)anim(11600+k,26,34,9,2,(f,n,dot)=>{
 let t=f/n,H=round((9+2*(k%4))*sin(PI*(f+.5)/n))+2
 for(let i=0;i<H;i++){
  let u=i/H,mid=sin(f*.72+k+u*5)*(1.2+u*1.7)+u*((k%3)-1)*2
  let r=(1.7+(k%4)*.55)*pow(sin(PI*u),.67)*(1.35-u)
  for(let x=-floor(r);x<=r;x++){
   let hot=(1-u)*(1-abs(x)/(r+.4))
   dot(x+mid,-i-f,heat[min(5,1+floor(5*hot))])
  }
 }
},13,31)
for(let k=0;k<8;k++)anim(11610+k,26,48,13,2,(f,n,dot)=>{
 let x=sin(f*.48+k)*2+f*(k%3-1)*.59,y=-f*(2+k%3*.66)
 dot(x,y,heat[max(1,5-floor(f/3))])
 if(k%2&&f<7)dot(x,y+1,heat[3])
},13,46)
for(let k=0;k<5;k++)anim(11620+k,36,54,10,2,(f,n,dot,line)=>{
 for(let j=0;j<=k;j++){
  let dx=[.31,-.88,1.29,-1.56,.77][j],dy=[.45,-.7,-.4,.23,-1.1][j]
  let x=f*dx,y=f*dy+.44*f*f
  line(x,y,x-dx*.45,y-min(3,1+floor(f/4)),red[1+(j%2)])
  if(f<5)dot(x+1,y-1,red[3])
 }
},18,10)
function burst(id,colors,rad,number){
 anim(id,rad*2+8,rad*2+8,7,1,(f,n,dot,line,oval)=>{
  if(f<2)oval(0,0,5-f*2,4-f*2,colors.at(-1))
  for(let i=0;i<number;i++){
   let a=i*2.4+.5, r=(.25+f*.118)*rad*(.5+i%5*.12), tail=max(0,r-(7-f)*1.6)
   line(cos(a)*r,sin(a)*r,cos(a)*tail,sin(a)*tail,colors[1+i%3])
   if(f<4)line(cos(a)*r,sin(a)*r+1,cos(a)*tail,sin(a)*tail+1,colors.at(-1))
  }
 })
}
burst(11030,iron,15,8);burst(11031,heat,23,12);burst(11032,heat.slice(1),34,18);burst(11033,frost,22,12);burst(11034,iron,34,20);burst(11035,frost,35,18)
// 05.6F uses a single steel glint. Keep the seven existing AIR frames.
if(process.argv.includes('--single-glint')){
 anim(11036,12,12,7,1,(f,n,dot,line)=>{
  const r=[0,1,2,3,2,1,0][f], x=floor(f/3)-1
  line(x-r,-x,x+r,-x,frost[2])
  line(x,-x-r,x,-x+r,frost[3])
  dot(x,-x,r?frost[4]:frost[2])
 })
}else burst(11036,frost,12,6)
for(let k=0;k<3;k++)anim(11040+k,160,58,10,2,(f,n,dot,line,oval)=>{
 let t=f/n, width=[40,58,79][k],r=width*Math.sqrt(t+.04)
 for(let side of [-1,1]){
  for(let j=0;j<8;j++){
   let x=side*r*(.38+j*.082),y=-2-sin(PI*t)*(j%3*4+2+k*3)
   let size=round((2+k+sin(j))*(1-t))
   if(size>0){oval(x,y*.45,size*2,size,0x58608086);oval(x,y*.45-1,size*2,size*.65,0xa8b9cd88);line(x-size*1.5,y*.45-size,x+size,y*.45-size,0xe2f2ffaa)}
   if(f<6&&j<=2+k*2)line(x*.95,y*(j%4+1),x,y*(j%4+1)-1,iron[j%4])
  }
  if(f<8)line(side*r*.34,-1,side*r,-2,0xe4f9ffff)
 }
},80,56)
anim(11043,128,126,9,1,(f,n,dot,line)=>{
 for(let s of [-1,1])for(let j=0;j<68;j++){
  let a=(j-34)*.039
  if((j+5*f)%17<14-f)dot(s*(23+4*f)*cos(a),58*sin(a),frost[f<3?4:2])
 }
})
anim(11044,72,96,10,1,(f,n,dot,line,oval)=>{
 for(let i=0;i<18;i++){
  let x=sin(i*3.3)*f*3,y=cos(i*3.3)*f*4
  line(x,y,x*.74,y*.72,iron[i%4+1])
  if(f<6)oval(x,y,2,1,iron[2])
 }
})
anim(11045,80,80,10,1,(f,n,dot,line,oval)=>{
 for(let i=0;i<13;i++){
  let x=cos(i*2.4)*(10+f*3),y=sin(i*2.4)*(12+f*3)+f*f*.08
  if(f<6)oval(x,y,3-f*.4,3-f*.4,frost[i%3+1])
  line(x,y,x*.85,y*.85,frost[4])
 }
})

// Keep palette and sprite-relative offsets intact. Append lossless RGBA frames in ldata.
function pack(s){
 let count=s.readUInt32LE(40),offset=s.readUInt32LE(36)+28*count,base=s.readUInt32LE(52),len=s.readUInt32LE(56)
 if(s.length!==base+len||s.readUInt32LE(64))throw Error('Expected character SFF 2.1 with local sprites')
 let prefix=Buffer.from(s.subarray(0,offset)), extra=Buffer.alloc(frames.length*28),data=[]
 frames.forEach(({id,f,w,h,ax,ay,p,indexed},i)=>{
  let chunk=indexed?Buffer.from(p):Buffer.concat([Buffer.alloc(4),png(w,h,p)])
  if(!indexed)chunk.writeUInt32LE(w*h*4)
  let a=i*28
  ;[id,f,w,h,ax,ay].forEach((val,j)=>extra.writeInt16LE(val,a+j*2))
  extra[a+14]=indexed?0:12;extra[a+15]=indexed?8:32;extra.writeUInt32LE(len,a+16);extra.writeUInt32LE(chunk.length,a+20)
  data.push(chunk);len+=chunk.length
 })
 prefix.writeUInt32LE(count+frames.length,40)
 prefix.writeUInt32LE(base+extra.length,52);prefix.writeUInt32LE(len,56);prefix.writeUInt32LE(base+extra.length+len,60)
 return Buffer.concat([prefix,extra,s.subarray(offset),...data])
}
// Short filtered-noise transients layered with irregular coal crackles and a low air rush.
function wave(k){
 let rate=44100,n=floor(rate*[.24,.54,.38,.84,.31,.42,.26,.36,.4,.32,.73,.91,.5][k]),b=Buffer.alloc(44+2*n)
 b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16)
 b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40)
 let low=0,band=0,mid=0,pop=0,fr=0,phase=0
 for(let i=0;i<n;i++){
  let t=i/n,s=i/rate,noise=rnd()*2-1
  let env=min(1,i/100)*pow(1-t,1.6)
  low+=.022*(noise-low);band+=(.38-t*.3)*(noise-band);mid+=.084*(noise-mid)
  if(rnd()<(k===3?.002:.001)){pop=rnd()*.46;fr=800+3100*rnd()}
  pop*=.982;phase+=2*PI*fr/rate
  let roar=low*2.7+(mid-low)*.72+(band-mid)*.22+sin(phase)*pop
  let a=roar*env
  if(k===0)a=(band*.48+roar*.55)*env
  if(k===1)a=(low*3.1+(band-low)*1.05+noise*.09+sin(s*390)*.1)*env*min(1,t*15)
  if(k===2)a=(roar+sin(s*(1100-630*t))*.38)*env

  if(k>=4)a=(sin(s*(k===5?490:830)*(1-.44*t))*.64+mid*1.5+noise*exp(-s*100)*.4)*env*exp(-t*2.4)
  if(k===5||k===8)a+=(sin(s*(405-170*t))*.75+low*1.5)*env
  if(k===9)a=(sin(s*(770-430*t))*.69+mid*1.6+(noise-band)*.3*exp(-s*130))*env
  if(k===3||k>=10){
    // Aperiodic broadband ember snaps. No ringing sine resonators.
    if(rnd()<.00085)pop=.45+rnd()*.52
    a=(low*.65+mid*.24+(noise-band)*.09+noise*pop*.84)*min(1,t*13,(1-t)*12)
  }
  if(k===7)a=(sin(s*3840)*.29+sin(s*7490)*.2+mid)*env
  if(k===12){
   // Two cloth swishes and muted floor contacts timed to the two rotations.
   const pulse=(at,width)=>exp(-(((s-at)/width)**2))
   const brush=pulse(.091,.064)+.92*pulse(.324,.067)
   const contact=pulse(.151,.031)+1.12*pulse(.404,.039)
   const fabric=(band-mid)*.8+(mid-low)*1.4+low*2.5
   a=(fabric*brush+contact*(mid*.9+.37*sin(2*PI*s*(119-54.6*s))))*min(1,s*110,(.5-s)*75)
  }
  b.writeInt16LE(round(Math.tanh(a)*25000),44+2*i)
 }
 return b
}
let sounds=Array.from({length:13},(_,i)=>wave(i))
function snd(input){
 let s=Buffer.from(input),parts=[s],off=s.readUInt32LE(20),len=s.length
 while(s.readUInt32LE(off))off=s.readUInt32LE(off)
 s.writeUInt32LE(len,off);s.writeUInt32LE(s.readUInt32LE(16)+sounds.length,16)
 sounds.forEach((p,i)=>{let h=Buffer.alloc(16);len+=16+p.length
 h.writeUInt32LE(i===sounds.length-1?0:len);h.writeUInt32LE(p.length,4);h.writeUInt32LE(11000,8);h.writeUInt32LE(i,12);parts.push(h,p)})
 return Buffer.concat(parts)
}
function pose(id,s,x=0,y=0,flip='',attack=''){
 air.push('[Begin Action '+id+']\n'+(attack?'Clsn1: 1\n Clsn1[0] = '+attack+'\n':'')+'Clsn2: 1\n Clsn2[0] = '+(id===11123||id===11124?'-22,-21,26,0':'-16,-93,19,0')+'\n'+s.replace('.',',')+','+x+','+y+',-1'+(flip?','+flip:''))
}
pose(11100,'210.0');pose(11101,'200.0');pose(11102,'200.1');pose(11103,'200.2',0,0,'','16,-80,61,-71')
pose(11104,'200.2');pose(11105,'200.1');pose(11106,'1100.3',-2);pose(11107,'1100.2',-2);pose(11108,'200.0')
pose(11110,'800.1',-14);pose(11111,'800.2',-17);pose(11112,'800.3',-19);pose(11113,'800.4',-11)
pose(11114,'5010.0');pose(11115,'5010.10');pose(11116,'5010.20');pose(11117,'210.0');pose(11118,'120.1')
pose(11120,'5070.0',0,9);pose(11121,'5070.10',0,17);pose(11122,'5070.20',0,15)
pose(11123,'5040.10',0,0,'H');pose(11124,'5040.0',0,0,'H')
for(let n=0;n<=10;n++)pose(11150+n,'5070.20',-n,15+4*n)
pose(11125,'5010.10',0,0);pose(11126,'5010.20',0,0);pose(11127,'5070.0',0,9)
pose(11130,'800.1');pose(11131,'800.2');pose(11132,'800.3');pose(11133,'800.4');pose(11134,'800.5');pose(11135,'800.6');pose(11136,'800.7');pose(11137,'800.8');pose(11138,'800.9');pose(11139,'800.10');pose(11140,'800.11');pose(11141,'800.12')
pose(11142,'5030.10',0,0,'H');pose(11143,'5030.20',0,0,'H');pose(11144,'5030.30',0,0,'H')

// Reuse palette indices so costume changes and hit flashes apply to every pose.
const indexed=require('./indexed.cjs'),source=fs.readFileSync(path.join(root,'chars/prototype/kfm.sff'))
function cel(id,s,dx,dy,flip=false,adjust=null,attack=null){
 const [g,f]=s.split('.').map(Number),src=indexed(source,g,f)
 let {w,h,x,y,p}=src
 if(adjust){
  ;({w,h,x,y,p}=adjust(src))
  frames.push({id,f:0,w,h,ax:x,ay:y,p,indexed:true})
 }
 // Tighten the silhouette with up to three posture-dependent bands.
 let boxes=[]
 for(let k=0;k<3;k++){
  let l=w,r=-1,t=floor(h*k/3),b=floor(h*(k+1)/3)
  for(let j=t;j<b;j++)for(let i=0;i<w;i++)if(p[j*w+i]){l=min(l,i);r=max(r,i)}
  if(r>=l){
   let m=min(6,floor((r-l)/6)),a=l-x+m,c=r-x-m
   boxes.push([dx+(flip?-c:a),t-y+dy,dx+(flip?-a:c),b-y+dy])
  }
 }
 air.push('[Begin Action '+id+']\n'+(attack?'Clsn1: 1\n Clsn1[0] = '+attack+'\n':'')+'Clsn2: '+boxes.length+'\n'+boxes.map((b,j)=>' Clsn2['+j+'] = '+b.join(',')).join('\n')+'\n'+(adjust?id+',0':g+','+f)+','+dx+','+dy+',-1'+(flip?',H':''))
}
const back=['5000.0','5000.10','5000.11','5000.20','5030.0','5030.10','5030.20','5030.20','5040.0']
const front=['5010.0','5010.10','5010.20','5070.0','5070.10','5070.10','5070.20','5070.20','5040.0']
const low=['5020.0','5020.10','5020.20','5020.20','5030.10','5030.20','5030.20','5040.0','5040.0']
const trip=['5020.10','5030.0','5030.10','5030.20','5030.30','5030.30','5030.20','5040.0','5040.0']
const wall=['5000.10','5000.11','5020.0','5020.10','5020.20','5020.20','5040.1','5040.1','5040.0']
for(const [k,seq] of [back,front,low,trip,wall].entries())for(let side=0;side<2;side++)for(const [j,s] of seq.entries()){
 let a=indexed(source,...s.split('.').map(Number)),lift=[
 [0,0,0,0,4,6,9,4,1],[0,0,0,1,3,5,6,3,1],[0,0,0,0,2,5,3,2,1],
 [0,7,15,22,24,19,11,6,2],[0,0,0,0,0,0,0,0,0]][k][j]
 let flip=Boolean(side)!=(s.startsWith('5070')||s.startsWith('5010'))
 let x=k===4?round(35*j/8):k===3?[-1,4,7,6,4,2,1,0,0][j]:[0,1,3,5,6,4,2,1,0][j]
 cel(11200+k*20+side*10+j,s,side?-x:x,a.y-a.h+1-lift,flip)
}
// The overhead carry shares its final anchor with the first frame of free flight.
for(let j=0;j<11;j++){
 let s=['5010.10','5010.20','5070.0','5070.10','5070.20','5070.20','5070.20','5070.10','5070.10','5070.10','5070.10'][j]
 let a=indexed(source,...s.split('.').map(Number))
 cel(11300+j,s,0,round(a.y-a.h/2-[43,33,21,17,21,26,29,29,28,27,26][j]))
}
for(let j=0;j<=12;j++){
 let s=j<4?'5070.10':'5070.20',a=indexed(source,...s.split('.').map(Number))
 cel(11320+j,s,0,round(a.y-a.h/2-26+9*j/12))
 cel(11340+j,'5030.20',0,round(54-15*j/12))
}
// KFM-107 and neutral guard. Keep the attack collision on the normal reach only.
cel(11630,'800.0',0,0)
cel(11631,'0.0',0,0)
// Each authored pose is registered to the same moving torso, including the final descent.
function centerPose(id,s,center,flip=false){
 let a=indexed(source,...s.split('.').map(Number))
 cel(id,s,0,round(a.y-a.h/2-center),flip)
}
for(let j=0;j<=36;j++){
 let t=j/36,u=max(0,(t-.32)/.68),q=u*u*(2-u)
 let s=t<.23?'5060.0':t<.39?'5060.1':t<.53?'5030.0':t<.71?'5030.10':t<.95?'5030.20':'5040.0'
 centerPose(11700+j,s,54-34*q)
 let v=t<.21?'5030.0':t<.48?'5030.10':t<.94?'5030.20':'5040.0'
 centerPose(11750+j,v,56-36*t*t)
 let b=t<.20?'5070.0':t<.52?'5070.10':t<.94?'5070.20':'5040.0'
 centerPose(11800+j,b,57-37*t*t,b==='5040.0')
 // Preserve Head Throw's forward flight as a separate sequence.
 let thrown=t<.43?'5070.10':t<.94?'5070.20':'5040.0'
 centerPose(11850+j,thrown,26-6*t*t,thrown==='5040.0')
 // Prone bounces keep the head on its original side and the back toward the floor.
 let h=t<.12 || t>.9?'5040.10':t<.30 || t>.74?'5040.0':'5030.20'
 for(let flip=0;flip<2;flip++){
  const a=indexed(source,...h.split('.').map(Number))
  cel(12300+j+flip*50,h,0,a.y-a.h+1,!!flip)
 }
}
// The tuck is based on actual jump sprites, with no renderer spin or radial translation.
for(let j=0;j<=12;j++){
 let s=['5030.0','5030.0','41.2','41.3','41.4','41.4','41.5','41.5','41.6','41.6','41.7','41.7','41.7'][j]
 centerPose(11900+j,s,56+round(4*sin(PI*j/12))+min(2,j/5))
}
for(let j=0;j<=28;j++){
 let u=j/28,s=j<4?'5010.10':j<8?'5010.20':j<12?'5070.0':'5070.10'
 centerPose(11920+j,s,45-19*u*u*(3-2*u))
}
// Retract the extended sleeve into the guard while keeping the contact hand.
for(let j=0;j<=8;j++)cel(11400+j,'200.2',0,0,false,a=>{
 let p=a.p.slice().fill(0)
 for(let y=0;y<a.h;y++)for(let x=0;x<a.w;x++){
  if(!a.p[y*a.w+x])continue
  let arm=x>34&&y<46, u=arm?round(x-min(1,(x-34)/28)*j*3):x
  let v=arm?y+round(min(1,(x-34)/28)*j*1.65):y
  p[v*a.w+u]=a.p[y*a.w+x]
 }
 return {...a,p}
},j===0?'16,-80,61,-71':null)
for(let j=0;j<4;j++){
 cel(11420+j,'800.3',-15,0,false,a=>{
  let h=a.h-j*2,p=Array(a.w*h).fill(0)
  for(let y=0;y<a.h;y++)for(let x=0;x<a.w;x++){
   let v=round(y*(h-1)/(a.h-1)),u=x
   if(x>52&&y<36){let t=(x-52)/35;u-=round(t*j*2);v+=round(5*sin(PI*t)+t*(5+j))}
   if(a.p[y*a.w+x])p[v*a.w+u]=a.p[y*a.w+x]
  }
  return {...a,h,p,y:h-1}
 })
}
// Palette-linked portrait with a visible gi collar and headband.
let face=indexed(source,9000,0),fp=face.p.slice()
for(let y=0;y<25;y++)for(let x=0;x<25;x++){
 let i=y*25+x
 if(y<=6&&y>=5-floor(x/11)&&fp[i]&&x>2&&x<20)fp[i]=16+min(4,abs(y-5)+Number(x<6))
 if(y>19&&(x<y-16||x>39-y))fp[i]=x===y-17||x===40-y?20:16+floor((24-y)/2)
}
frames.push({id:9002,f:0,w:25,h:25,ax:0,ay:0,p:fp,indexed:true})

// Offset prone sprites and their collision bands together when the wall is close.
for(let n=-10;n<=10;n++)for(let flip=0;flip<2;flip++){
 cel(11510+n+flip*25,'5040.0',4*n,0,!!flip)
 cel(11560+n+flip*25,'5040.10',4*n,0,!!flip)
}
// Heavy drops from an overhead windup onto his knuckles.
for (const [i,f] of [1,3,5,2,0,0,1].entries()){
 if(i!==4) cel(10181+i,'1400.'+f,0,0)
 else cel(10185,'1400.0',0,0,false,a=>{
  const {w,h,x,y}=a,p=a.p.slice()
  const set=(X,Y,c)=>{p[(Y+y)*w+X+x]=c}
  // Restore the trouser leg behind the old cuff.
  for(let Y=-21;Y<=-14;Y++)for(let X=16;X<=28;X++)set(X,Y,X>26?0:X===26?19:X>20?16:17)
  // Draw the descending forearm in the fighter's palette.
  for(let Y=-36;Y<=-8;Y++){
   const cx=Math.round(5+(Y+36)*.2),r=Y<-18?7:6
   for(let d=-r;d<=r;d++)set(cx+d,Y,Math.abs(d)===r?19:d<-r+3?18:d>2?16:17)
  }
  for(let Y=-8;Y<=-2;Y++)for(let X=5;X<=17;X++){
   const c=a.p[(Y+y-13)*w+x+X+12]
   if(c>=26)set(X,Y,c)
  }
  for(let X=6;X<=16;X++){set(X,-2,28);set(X,-1,30)}
  return {...a,p}
 })
}
// The leading edge carries the hit. The ripples behind it are visual only.
for(let n=0;n<6;n++)anim(12100+n,38,30,1,1,(f,count,dot,line)=>{
 const colors=palette('631e39 b32f46 f25b47 ffaf6e ffe9bb')
 for(let i=0;i<3;i++){
  const x=-i*9,top=-[14,9,5][i]-((n+2*i)%4)
  for(let k=0;k<9;k++)line(x-k,0,x-k+4,Math.round(top*(1-k/10)),colors[k<2?4:k<4?3:k<6?2:1])
  line(x-8,0,x-1,0,colors[4])
  const dx=x-2-(n+2*i)%5,dy=top-2-(n*3+i)%7
  line(dx,dy,dx-1,dy+1,colors[3])
 }
},30,29)
// The input badges stay upright when the fighters swap sides.
const ink=0x13162bff,white=0xf4fcffff
function glyph(rows,x,y,dot,col){
 rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!='.')dot(x+i,y+j,col)}))
}
for(let value=0;value<=24;value++)anim(12200+value,110,19,1,1,(f,n,dot,line,oval)=>{
 for(let y=-5;y<=5;y++)line(-38,y,38,y,abs(y)===5?ink:abs(y)===4?iron[2]:0x482439ff)
 for(let i=0;i<24;i++)for(let y=-2;y<=2;y++){
  let x=-35+i*3
  line(x,y,x+1,y,i<value?frost[y<0?3:1]:i%4===0?0x915364ff:0x713951ff)
 }
 for(let side of [-1,1]){
  let x=46*side
  oval(x,0,8,8,ink);oval(x,0,7,7,side<0?0xe98649ff:0x85daffff);oval(x,0,6,6,ink)
  glyph(side<0?['.####','##...','##...','##...','##...','##...','.####']:['####.','##..#','##..#','####.','##...','##...','##...'],x-2,-3,dot,white)
 }
})
// Each symbol and the label share a single outline and fade curve.
const icons=[
 ['...##..','..##...','.##....','######.','...##..','..##...','.##....'],
 ['...#...','...#...','..###..','.#####.','#######','.#####.','..###..'],
 ['...#...','...##..','.#.##..','######.','#######','###.###','.#####.'],
 ['...#...','.#####.','..###..','.#####.','.#...#.','.......','...#...'],
 ['.#.....','###....','.#..##.','...#..#','..####.','.......','#######']]
const letters={R:['####.','#...#','#...#','####.','#.#..','#..#.','#...#'],E:['#####','#....','#....','####.','#....','#....','#####'],S:['.####','#....','#....','.###.','....#','....#','####.'],I:['###','.#.','.#.','.#.','.#.','.#.','###'],T:['#####','..#..','..#..','..#..','..#..','..#..','..#..']}
icons.forEach((icon,i)=>anim(12230+i,50,12,1,1,(f,n,dot)=>{
 for(const [dx,dy] of [[0,1],[0,-1],[-1,0],[1,0],[0,0]]){
  let x=-21+dx,c=dx||dy?ink:white
  glyph(icon,x,-3+dy,dot,c);x+=10
  for(let l of 'RESIST'){glyph(letters[l],x,-3+dy,dot,c);x+=letters[l][0].length+1}
 }
}))
// Expanding, low shock ring.
anim(12240,192,34,15,1,(f,n,dot,line)=>{
 let r=min(90,6*(f+1))
 for(let i=0;i<200;i++){
  let a=i*PI/100,x=cos(a)*r,y=sin(a)*r*.15
  if(i%15>f/2)line(x,y,x,y+1,i%13<4?0xff984aff:0xffe5adff)
 }
})
if(process.argv.includes('--rules')) require('./property-lights.cjs')({frames,air,indexed,source,original:fs.readFileSync(path.join(root,'chars/prototype/kfm.air'),'utf8')})
for(let fighter of ['prototype','prototype_b']){
 const name='chars/'+fighter+'/kfm.',read=ext=>fs.readFileSync(path.join(root,name+ext))
 fs.writeFileSync(name+'sff',pack(read('sff')))
 fs.writeFileSync(name+'snd',snd(read('snd')))
 const recovery=process.argv.includes('--rules') && fighter==='prototype'?fs.readFileSync(path.join(__dirname,'recovery.air.txt'),'utf8'):''
 // Standing Control uses native and rate-scaled animations. Leave crouched and special boxes alone.
 const baseAir=read('air').toString().trimEnd().replace(/(\[Begin Action (?:800|9232)\](?:(?!\[Begin Action)[^])*?Clsn1\[0\]\s*=\s*8,\s*-81,\s*)44(?=,\s*0)/gi,(_,prefix)=>prefix+'50')
 fs.writeFileSync(name+'air',baseAir+'\n\n; Dev 5.6D native effects and poses\n'+air.join('\n\n')+'\n'+recovery)
}
console.log(frames.length,'native sprite frames and',sounds.length,'sound cues per fighter')
