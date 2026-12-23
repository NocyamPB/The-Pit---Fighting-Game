function indexed(s,g,f){
 let a=s.readUInt32LE(36)
 while(a<s.readUInt32LE(36)+28*s.readUInt32LE(40)&&(s.readUInt16LE(a)!=g||s.readUInt16LE(a+2)!=f))a+=28
 if(s[a+14]!=4)throw Error('Expected LZ5 '+g+','+f)
 let w=s.readUInt16LE(a+4),h=s.readUInt16LE(a+6),x=s.readInt16LE(a+8),y=s.readInt16LE(a+10),i=s.readUInt32LE(52)+s.readUInt32LE(a+16)+4,p=[],carry=0,bits=0
 while(p.length<w*h){
  let flags=s[i++]
  for(let j=0;j<8&&p.length<w*h;j++){
   let b=s[i++],n,d
   if(flags&(1<<j)){
    if(b&63){carry=(carry<<2)|(b>>6);bits+=2;d=(bits==8?carry:s[i++])+1;if(bits==8)bits=carry=0;n=(b&63)+1}
    else {d=(b<<2)+s[i++]+1;n=s[i++]+3}
    if(d>p.length)throw Error('offset '+d+' at '+p.length)
    while(n--)p.push(p[p.length-d])
   }else{n=(b>>5)||s[i++]+8;while(n--)p.push(b&31)}
  }
 }
 p.length=w*h // discard trailing encoded padding
 return {w,h,x,y,p}
}
module.exports=indexed
