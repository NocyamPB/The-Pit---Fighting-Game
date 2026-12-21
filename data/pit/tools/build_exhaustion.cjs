// Run from game root with Node 22+. Idempotent, no external libraries.
const fs=require('node:fs'), z=require('node:zlib'), assert=require('node:assert/strict')
function png(w,h,px){
  function chunk(tag,data){
    let b=Buffer.alloc(data.length+12)
    b.writeUInt32BE(data.length);b.write(tag,4);data.copy(b,8)
    b.writeUInt32BE(z.crc32(b.subarray(4,-4)),b.length-4);return b
  }
  let ih=Buffer.alloc(13);ih.writeUInt32BE(w);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6
  let raw=Buffer.alloc(h*(4*w+1))
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)raw.writeUInt32BE(px(x,y)>>>0,y*(4*w+1)+1+4*x)
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',ih),chunk('IDAT',z.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))])
}
// Two interlocking pieces, each row given as inclusive x coordinates.
const rows=[[17,21],[16,21],[15,20],[14,20],[13,19],[12,18],[11,18],[10,17],[9,16],[8,16],[7,23],[6,22],[6,21],[13,20],[13,19],[12,18],[12,17],[11,16],[11,15],[10,14],[10,13],[9,12],[9,11],[8,10],[8,9]]
function bolt(split,flash,opacity){
  let pixels=new Map()
  for(let y=0;y<rows.length;y++){
    let [a,b]=rows[y]
    for(let x=a;x<=b;x++){
      let lower=y>=11+(x<14?1:0)+(x===16?1:0)
      let dx=lower?-split:split,dy=lower?split:0
      let color=flash?0xffffffff:x<a+2?0xf1ffffff: x>=b-1?0x437aadff:y<11?0x8eeaffff:0x62c4f5ff
      pixels.set((y+2+dy)*32+x+dx,color)
    }
  }
  return (x,y)=>{
    let k=y*32+x,c=pixels.get(k)
    if(!c && [-33,-32,-31,-1,1,31,32,33].some(i=>pixels.has(k+i)))c=0x10233cff
    if(!c&&split>0&&[[3,10],[4,11],[26,17],[27,18],[24,22],[6,6]].some(([a,b])=>a===x&&b===y))c=0xbaf5ffff
    return c?(c&0xffffff00)|opacity:0
  }
}
// 04.4A: fractured heater shield, occupying the retired blue strip slot.
function shield(x,y,broken=true){
  function inside(x,y){
    const radius=Math.abs(x-15.5)
    const split=y<11?19-Math.floor(y/2):y<16?14+Math.floor((y-11)/2):17-Math.floor((y-16)/2)
    return y>=2 && y<=28 && radius<=12 && y>=2+Math.floor(radius/3)
      && radius<=Math.min(12,Math.floor((30-y)*.96)) && (!broken || Math.abs(x-split)>1)
  }
  let rim=[[-1,0],[1,0],[0,-1],[0,1]]
  if(!inside(x,y))return rim.some(([i,j])=>inside(x+i,y+j))?0x391822ff:0
  if(rim.some(([i,j])=>!inside(x+i,y+j)))return 0xffefbcff
  if(rim.some(([i,j])=>!inside(x+i*3,y+j*3)))return 0xffad36ff
  return y+x<28?0xff7925ff:0xbb3a14ff
}
// 04.4B translucent shield. Only the fractured silhouette repeats the HUD.
function fracture(stage,alpha){
 return (x,y)=>{
   const shift=Math.max(0,stage-2)
   const sx=x+(x<16?shift:-shift),sy=y-Math.floor(shift/2)
   let c=shield(sx,sy,stage>=2)
   if(stage===1 && c && Math.abs(x-(y<13?19-Math.floor(y/2):17-Math.floor((y-14)/2)))<=1)c=0xfff9ebff
   if(stage>=3 && [[6,6],[26,9],[3,20],[28,18],[9,26],[23,25]].some(([u,v])=>{
     const dx=x-u-Math.sign(u-16)*shift,dy=y-v-Math.sign(v-16)*shift
     return (dx===0 && Math.abs(dy)<=1)||(dx===1&&dy===0)
   }))c=0xffe3a0ff
   return c?(c&0xffffff00)|alpha:0
 }
}
const sprites={C:bolt(0,false,255),D:bolt(0,true,255),F:bolt(2,false,255),R:bolt(4,false,255),W:bolt(5,false,112),
 Z:(x,y)=>{let dx=x-5,dy=y-7,r=dx*dx+dy*dy
 return r<14||y<7&&Math.abs(dx)<=y/3?dx<0&&dy<=0?0xf2ffffff:0x77cef6ff:r<24?0x204065ff:0},
 a:shield,b:()=>0xbdfbffff,
 c:fracture(0,115),d:fracture(0,182),e:fracture(1,204),
 f:fracture(2,202),g:fracture(3,165),h:fracture(4,108),i:fracture(5,48)}
// 05.2: pixel silhouettes with a one-pixel contrasting rim.
function badge(shape, paint, rim=0x270f22ff){
 return (x,y)=>shape(x,y)?paint(x,y):[[-1,0],[1,0],[0,-1],[0,1]].some(([i,j])=>shape(x+i,y+j))?rim:0
}
const drop=badge((x,y)=>(x-15)**2+(y-20)**2<=85||y>=2&&y<20&&Math.abs(x-15)<=(y-1)*.55,
 (x,y)=>(x-11)**2+(y-18)**2<5?0xffddd9ff:x+y<33?0xff475bff:x+y<40?0xd8183eff:0x890e31ff)
function flame(t){return badge((x,y)=>{
 let a=x-15-2*Math.sin(y*.4+t)
 return y>1&&y<30&&(Math.abs(a)<(y<18?y*.48:Math.sqrt(Math.max(0,108-(y-19)**2)))||(y>10&&y<22&&Math.abs(x-15)<11&&Math.abs(x-15)>18-y*.65))
},(x,y)=>Math.abs(x-15)<(y-15)*.45?0xfff9afff:Math.abs(x-15)<(y-5)*.38?0xffb420ff:0xff5524ff,0x7c2418ff)}
function star(x,y,cx,cy,r){
 let a=Math.atan2(x-cx,cy-y)
 return Math.hypot(x-cx,y-cy)<r*(.67+.32*Math.cos(5*a))
}
const dizzy=badge((x,y)=>star(x,y,10,11,10)||star(x,y,22,21,10)||star(x,y,24,6,5)||star(x,y,7,25,5),
 (x,y)=>(x+y)%14<6?0xffef85ff:0xffbe22ff,0x5b3120ff)
const steel=(x,y)=>{
 let c=shield(x,y,false)
 if(!c)return 0
 if(c===0x391822ff)return 0x18243cff
 if(c===0xffefbcff)return 0xe7fcffff
 if(c===0xffad36ff)return 0x81b8dfff
 return Math.abs(x-15)<=1||Math.abs(y-13)<=1?0xffffffff:x<15?0x7293afff:0x435a80ff
}
const wrath=badge((x,y)=>y>=3&&y<=28&&Math.abs(x-15)<Math.min(13,32-y)&&(y>=10||Math.abs(x-15)>11-y),
 (x,y)=>{let a=Math.abs(x-15)
 if(a>1&&a<10&&y>=16-a*.55&&y<=20-a*.72)return 0xfff9cfff
 if(a<6&&Math.abs(y-21-a*.55)<1.6)return 0x420e24ff
 return y<9+a*.5?0xff7492ff:y<17?0xf11846ff:0xa20831ff})
Object.assign(sprites,{j:drop,k:flame(0),l:dizzy,m:steel,n:wrath,
 o:badge((x,y)=>star(x,y,15,15,15),(_,y)=>y<14?0xfffaccff:0xffcb26ff,0xcf702aff),
 p:flame(2),q:flame(4),
 r:(x,y)=>{let a=Math.abs(Math.hypot((x-15)*1.65,y-16)-14+Math.sin(y*1.7)*1.5)
 return a<1.4?0xff143c70:a<3?0xed16432e:0},
 s:(x,y)=>Math.abs(x-15)+Math.abs(y-15)<3?0xffffedff:Math.abs((x-15)*(y-15))<6?0xaddcffee:0,
 t:(x,y)=>{let a=Math.hypot(x-15,y-15);return a>12&&a<14?0xff335a99:a>10&&a<=12?0xff818a44:0}
})
// 05.3: translucent star, amber motion chevrons, dust and spent shield.
sprites.u=(x,y)=> Math.abs(x-15)+Math.abs(y-15)<3?0xffffffed:Math.abs((x-15)*(y-15))<5?0xffffff88:0
sprites.v=(x,y)=>{const a=x-Math.abs(y-15)*.65
 return y<3||y>27?0:[1,12].some(i=>a>=i&&a<i+8)?(y<15?0xffee91ff:0xff971eff):[0,11].some(i=>a>=i&&a<i+10)?0x75311aff:0}
sprites.w=(x,y)=>{let r=Math.min(Math.hypot(x-8,y-19),Math.hypot(x-16,y-13)-3,Math.hypot(x-23,y-17))
 return r<6?0xeacda69a:r<9?0xceae884e:0}
sprites.x=(x,y)=>steel(x,y)?0x607284ab:0
if(process.argv.includes('--preview'))fs.writeFileSync('badges.png',png(640,128,(x,y)=>sprites['jklmn'[x>>7]]((x%128)>>2,y>>2)||0x1b2132ff))


// Keep original atlas offsets relative to the local data block.
let path='data/pit/armor_bar.sff',s=fs.readFileSync(path),n=s.readUInt32LE(40),base=s.readUInt32LE(52)
assert.equal(base,512+28*n);const total=30+Object.keys(sprites).length;assert([30,38,45,56,total].includes(n))
let header=Buffer.from(s.subarray(0,512)),nodes=[s.subarray(512,512+30*28)]
let last=512+29*28,off=s.readUInt32LE(last+16)+s.readUInt32LE(last+20),data=[s.subarray(base,base+off)]
let used=new Set(Array.from({length:30},(_,i)=>s.readUInt16LE(514+28*i)))
for(let [letter,pixel] of Object.entries(sprites)){
  let code=letter.charCodeAt(0);assert(!used.has(code))
  if(n>29+nodes.length)assert.equal(s.readUInt16LE(514+28*(29+nodes.length)),code)
  let d=letter==='Z'?12:letter==='b'?4:32
  let im=png(d,d,pixel),len=Buffer.alloc(4);len.writeUInt32LE(d*d*4)
  let node=Buffer.alloc(28)
  for(let [i,v] of [[2,code],[4,d],[6,d],[10,d-4]])node.writeUInt16LE(v,i)
  node[14]=12;node[15]=32;node.writeUInt32LE(off,16);node.writeUInt32LE(im.length+4,20)
  nodes.push(node);data.push(len,im);off+=im.length+4
}
base=512+total*28
for(let [i,v] of [[40,total],[52,base],[56,off],[60,base+off]])header.writeUInt32LE(v,i)
fs.writeFileSync(path,Buffer.concat([header,...nodes,...data]))
if(process.argv.includes('--preview'))fs.writeFileSync('bolt.png',png(800,160,(x,y)=>{
 let c=Object.values(sprites)[Math.floor(x/160)](Math.floor(x%160/5),Math.floor(y/5))
 return c||0x263348ff
}))


// Mono PCM. Filtered noise shapes two breaths. Recovery uses rising partials.
function cue(i){
 const sr=22050,N=Math.floor(sr*[.56,.74,.32,.38,.24,.6,.85,.43,.49,.77,.44,.71,.31,.28,.24,.36][i]),wav=Buffer.alloc(44+2*N)
 wav.write('RIFF');wav.writeUInt32LE(36+N*2,4);wav.write('WAVEfmt ',8)
 wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22)
 wav.writeUInt32LE(sr,24);wav.writeUInt32LE(sr*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34)
 wav.write('data',36);wav.writeUInt32LE(N*2,40)
 let seed=778,slow=0,fast=0
 for(let k=0;k<N;k++){
   let t=k/sr,u=k/N,p=2*Math.PI*t
   seed=(Math.imul(1664525,seed)+1013904223)>>>0
   let noise=seed/2147483648-1
   fast+=.48*(noise-fast);slow+=.12*(noise-slow)
   let env=Math.sin(Math.PI*u)**.55
   let sample=i===2?.22*Math.sin(p*(530+255*t))+.09*Math.sin(p*1060):
     i===0?Math.exp(-3*u)*(1.6*(fast-slow)+.42*Math.sin(p*(275-180*t))):
     .36*(fast-slow)*(.55+.45*Math.cos(2*Math.PI*u))
   // A sharp noise transient, then staggered inharmonic shard impacts.
   if(i===3){
     env=Math.min(1,t*2000)*Math.min(1,(1-u)*12)
     sample=.68*(noise-slow)*Math.exp(-88*t)
     for(let j=0;j<19;j++){
       let dt=t-.001-j*j*.00064
       if(dt<0)break
       let freq=1450+(j*1753)%4163, phase=2*Math.PI*dt*freq
       sample+=.145/(1+j*.10)*Math.exp(-dt*(21+j%5*7))*
         (Math.sin(phase)+.39*Math.sin(phase*1.479))
     }
   }
   // 05.2. Short deterministic cues. No engine RNG calls.
   if(i>=4){
     const sin=Math.sin,tail=Math.exp(-5*u),click=(freq)=>sin(p*freq)
     env=Math.min(1,t*130)*Math.min(1,(1-u)*10)
     if(i===4)sample=tail*(.64*(noise-slow)+.42*sin(p*(820-2000*t)))+.2*sin(p*(1050-2900*t))*Math.exp(-((t-.09)**2)*2400)
     if(i===5)sample=(.18*slow+.1*fast+.4*(noise-fast)*(Math.cos(103*t+sin(61*t))>.95?1:0))*Math.sin(Math.PI*u)
     if(i===6)sample=tail*(.56*sin(p*(130-60*u))+.4*slow)+.079*(click(1820)+click(1824))*Math.sin(Math.PI*u)
     if(i===7||i===8){
       const f=i===7?640:385
       sample=(.28*click(f)+.15*click(f*2.72)+.13*click(f*4.08)+.09*click(f*6.24))*Math.exp(-4*u)+.56*noise*Math.exp(-65*t)
     }
     if(i===9)sample=Math.sin(Math.PI*u)*(.87*slow+.24*sin(p*(76+11*sin(7*t)))+.1*click(134)+.12*fast)
     if(i===10)sample=.52*sin(p*(67-18*u))*(Math.exp(-34*t)+.75*Math.exp(-32*Math.abs(t-.17)))
     if(i===11)sample=Math.sin(Math.PI*u)*(.68*slow+.23*fast+.13*sin(p*(121-59*u)))
   }

   // Compressed rough voiced effort, whoosh and floor/wall transients.
   if(i===12){
     const phase=p*(112+49*Math.sin(4*t)-81*t)+.14*Math.sin(91*t)
     const voice=Math.sin(phase)+.52*Math.sin(2*phase)+.72*Math.sin(4*phase)+.32*Math.sin(9*phase)
     sample=(.24*voice+.25*slow+.09*fast)*(.85+.15*Math.sin(257*t))
     env*=Math.min(1,t*60)*Math.pow(1-u,.48)
   }
   if(i===13)sample=(fast+.38*Math.sin(p*(280-380*t)))*Math.sin(Math.PI*u)
   if(i>=14){
     let hz=i===14?140:220
     sample=.7*Math.sin(p*(hz/(1+9*t)))*Math.exp(-10*t)+1.5*slow*Math.exp(-8*t)+.45*noise*Math.exp(-42*t)
   }
   wav.writeInt16LE(Math.round(30000*env*Math.max(-1,Math.min(1,sample))),44+2*k)
 }
 return wav
}
for(let name of ['prototype','prototype_b']){
 const file='chars/'+name+'/kfm.snd',b=fs.readFileSync(file)
 assert.equal(b.toString('ascii',0,11),'ElecbyteSnd')
 let count=b.readUInt32LE(16),pos=b.readUInt32LE(20),prev,original=b.length
 for(let i=0;i<count;i++){
   assert(pos && pos+16<=b.length)
   if(b.readInt32LE(pos+8)===9743){
     assert([3,4,12,16].includes(count-i));original=pos;count=i;break
   }
   prev=pos;pos=b.readUInt32LE(pos)
 }
 const chunks=[b.subarray(0,original)]
 b.writeUInt32LE(count+16,16);b.writeUInt32LE(original,prev)
 for(let i=0;i<16;i++){
   const wave=cue(i),h=Buffer.alloc(16)
   original+=16+wave.length;h.writeUInt32LE(i===15?0:original)
   h.writeUInt32LE(wave.length,4);h.writeUInt32LE(9743,8);h.writeUInt32LE(i,12)
   chunks.push(h,wave)
 }
 fs.writeFileSync(file,Buffer.concat(chunks))
}
if(process.argv.includes('--preview'))fs.writeFileSync('shield.png',png(160,160,(x,y)=>shield(Math.floor(x/5),Math.floor(y/5))||0x263348ff))

if(process.argv.includes('--preview')){
 fs.writeFileSync('glass.wav',cue(3))
 fs.writeFileSync('fracture.png',png(896,128,(x,y)=>{
   let c=sprites['cdefghi'[x>>7]]((x%128)>>2,y>>2)
   return c||0x263348ff
 }))
}
