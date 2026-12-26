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
const colors={'.':0,k:0x210f22ff,d:0x600821ff,r:0xb40729ff,b:0xe81231ff,l:0xff4a4fff,w:0xffc3afff,s:0x8196afff,h:0xeaf7ffff,m:0xbacbe0ff,g:0x445771ff}
function art(rows){return (x,y)=>colors[rows[y]?.[x]]||0}
const sprites={
 y:art([
 '.........kk.kk..........',
 '.......kkrlkrlkk........',
 '....kk.klbrbrkrlk.......',
 '...ksmkkrbbbbbrdk.......',
 '...ksmkrblwwlbrdk.kkk...',
 '...kgskrllrrrlbrkksmsk..',
 '...kgskrlrdkdrbkkmsggk..',
 '..kkgsmkkdkgsssmssgkk...',
 '.krdkggkkgshmssggkkddk..',
 '.klbrdkgssmssggkdrrbrk..',
 '.klbbdkgsmsgkddrlwllrk..',
 '.krbrdkrggkdrbblwlllbk..',
 '.krrdkrbrrrdrblwlbbbrk..',
 '.kddkrlwlbrdrbllbrrbrdk.',
 '..krrblbbbrbdrbrdgdrbdk.',
 '..krblbrddbbrddgbbrbrdk.',
 '..krrbrbbrdbrbdrbbrrrdk.',
 '...krrrbbbdrrbrdrrbrdk..',
 '....kdrrrbrdrrbrdrbrdk..',
 '.....kddrrrbrdrbrdrdk...',
 '.......kkdrrrbrrdrdk....',
 '.........kkddrrdddk.....',
 '...........kkdddkk......',
 '.............kkk........']),
 z:art([
 '.......hh.......',
 '....hhhhhhhh....',
 '.hhhhhhhmhhhhhh.',
 '.hhmmmmmsggggmh.',
 '.hhmhhhhmsssgmh.',
 '.hhmhhhhmsssgmh.',
 '.hhmhhhhmsssgmh.',
 '..hmhhhhmsssgm..',
 '..hhmhhhmssgmh..',
 '...hmhhhmssgm...',
 '...hhmhhmsgmh...',
 '....hhmhmggm....',
 '.....hhmmgm.....',
 '......hhmm......',
 '.......hh.......']),
 '~':art(['.......r........','.......b........','......bb........','......bbb.......','.....lbbbr......','.....lbbbr......','....lbbbrdr.....','....lbbbrdr.....','.....rrrdd......','......ddd.......'])
}
let path='data/pit/armor_bar.sff',s=fs.readFileSync(path),n=s.readUInt32LE(40),base=s.readUInt32LE(52)
assert.equal(base,512+28*n);const total=60+Object.keys(sprites).length;assert([60,total].includes(n))
let header=Buffer.from(s.subarray(0,512)),nodes=[s.subarray(512,512+60*28)]
let last=512+59*28,off=s.readUInt32LE(last+16)+s.readUInt32LE(last+20),data=[s.subarray(base,base+off)]
let used=new Set(Array.from({length:60},(_,i)=>s.readUInt16LE(514+28*i)))
for(let [letter,pixel] of Object.entries(sprites)){
  let code=letter.charCodeAt(0);assert(!used.has(code))
  if(n>59+nodes.length)assert.equal(s.readUInt16LE(514+28*(59+nodes.length)),code)
  let d=letter==='y'?24:16
  let im=png(d,d,pixel),len=Buffer.alloc(4);len.writeUInt32LE(d*d*4)
  let node=Buffer.alloc(28)
  for(let [i,v] of [[2,code],[4,d],[6,d],[10,d-4]])node.writeUInt16LE(v,i)
  node[14]=12;node[15]=32;node.writeUInt32LE(off,16);node.writeUInt32LE(im.length+4,20)
  nodes.push(node);data.push(len,im);off+=im.length+4
}
base=512+total*28
for(let [i,v] of [[40,total],[52,base],[56,off],[60,base+off]])header.writeUInt32LE(v,i)
fs.writeFileSync(path,Buffer.concat([header,...nodes,...data]))
