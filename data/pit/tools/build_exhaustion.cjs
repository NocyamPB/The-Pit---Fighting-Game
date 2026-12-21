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
function shield(x,y){
  function inside(x,y){
    const radius=Math.abs(x-15.5)
    const split=y<11?19-Math.floor(y/2):y<16?14+Math.floor((y-11)/2):17-Math.floor((y-16)/2)
    return y>=2 && y<=28 && radius<=12 && y>=2+Math.floor(radius/3)
      && radius<=Math.min(12,Math.floor((30-y)*.96)) && Math.abs(x-split)>1
  }
  let rim=[[-1,0],[1,0],[0,-1],[0,1]]
  if(!inside(x,y))return rim.some(([i,j])=>inside(x+i,y+j))?0x391822ff:0
  if(rim.some(([i,j])=>!inside(x+i,y+j)))return 0xffefbcff
  if(rim.some(([i,j])=>!inside(x+i*3,y+j*3)))return 0xffad36ff
  return y+x<28?0xff7925ff:0xbb3a14ff
}
const sprites={C:bolt(0,false,255),D:bolt(0,true,255),F:bolt(2,false,255),R:bolt(4,false,255),W:bolt(5,false,112),
 Z:(x,y)=>{let dx=x-5,dy=y-7,r=dx*dx+dy*dy
 return r<14||y<7&&Math.abs(dx)<=y/3?dx<0&&dy<=0?0xf2ffffff:0x77cef6ff:r<24?0x204065ff:0},
 a:shield,b:()=>0xbdfbffff}
// Keep original atlas offsets relative to the local data block.
let path='data/pit/armor_bar.sff',s=fs.readFileSync(path),n=s.readUInt32LE(40),base=s.readUInt32LE(52)
assert.equal(base,512+28*n);assert([30,38].includes(n))
let header=Buffer.from(s.subarray(0,512)),nodes=[s.subarray(512,512+30*28)]
let last=512+29*28,off=s.readUInt32LE(last+16)+s.readUInt32LE(last+20),data=[s.subarray(base,base+off)]
let used=new Set(Array.from({length:30},(_,i)=>s.readUInt16LE(514+28*i)))
for(let [letter,pixel] of Object.entries(sprites)){
  let code=letter.charCodeAt(0);assert(!used.has(code))
  if(n>30)assert.equal(s.readUInt16LE(514+28*(29+nodes.length)),code)
  let d=letter==='Z'?12:letter==='b'?4:32
  let im=png(d,d,pixel),len=Buffer.alloc(4);len.writeUInt32LE(d*d*4)
  let node=Buffer.alloc(28)
  for(let [i,v] of [[2,code],[4,d],[6,d],[10,d-4]])node.writeUInt16LE(v,i)
  node[14]=12;node[15]=32;node.writeUInt32LE(off,16);node.writeUInt32LE(im.length+4,20)
  nodes.push(node);data.push(len,im);off+=im.length+4
}
base=512+38*28
for(let [i,v] of [[40,38],[52,base],[56,off],[60,base+off]])header.writeUInt32LE(v,i)
fs.writeFileSync(path,Buffer.concat([header,...nodes,...data]))
if(process.argv.includes('--preview'))fs.writeFileSync('bolt.png',png(800,160,(x,y)=>{
 let c=Object.values(sprites)[Math.floor(x/160)](Math.floor(x%160/5),Math.floor(y/5))
 return c||0x263348ff
}))


// Mono PCM. Filtered noise shapes two breaths. Recovery uses rising partials.
function cue(i){
 const sr=22050,N=Math.floor(sr*[.56,.74,.32][i]),wav=Buffer.alloc(44+2*N)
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
     assert.equal(count-i,3);original=pos;count=i;break
   }
   prev=pos;pos=b.readUInt32LE(pos)
 }
 const chunks=[b.subarray(0,original)]
 b.writeUInt32LE(count+3,16);b.writeUInt32LE(original,prev)
 for(let i=0;i<3;i++){
   const wave=cue(i),h=Buffer.alloc(16)
   original+=16+wave.length;h.writeUInt32LE(i===2?0:original)
   h.writeUInt32LE(wave.length,4);h.writeUInt32LE(9743,8);h.writeUInt32LE(i,12)
   chunks.push(h,wave)
 }
 fs.writeFileSync(file,Buffer.concat(chunks))
}
if(process.argv.includes('--preview'))fs.writeFileSync('shield.png',png(160,160,(x,y)=>shield(Math.floor(x/5),Math.floor(y/5))||0x263348ff))
