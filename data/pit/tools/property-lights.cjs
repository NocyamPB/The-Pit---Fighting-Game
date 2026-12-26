/* Each entry gives the active limb's centre and radii in fighter coordinates.
   Clip to sprite pixels so the colour follows fingers, cloth and boots. */
module.exports=function lights({frames,air,indexed,source,original}){
 const sheet=require('./property-icons.json')
 for(let k=0;k<3;k++){
  const id=12000+k
  const p=Array.from({length:576},(_,i)=>{const c=sheet[72*Math.floor(i/24)+k*24+i%24];return c?parseInt(c+'ff',16):0})
  frames.push({id,f:0,w:24,h:24,ax:12,ay:12,p})
  air.push('[Begin Action '+id+']\n'+id+',0,0,0,-1')
 }
 const poses={
  10181:[[26,20,12,13]],10182:[[-15,95,12,12]],10183:[[-15,95,12,12]],
  10184:[[3,41,14,15]],10185:[[11,7,12,15]],10186:[[23,18,11,11]],10187:[[26,20,12,12]],
  9661:[[21,56,11,10]],9662:[[55,58,15,10]],9663:[[64,57,12,11]],9664:[[64,57,12,11]],
  9671:[[9,100,10,9]],9672:[[-3,80,10,19],[42,70,10,20]],9673:[[40,127,11,14]],9674:[[40,127,11,14]],
  9681:[[24,21,11,13]],9682:[[24,21,11,13]],9683:[[64,32,16,10]],9684:[[64,12,16,10]],
  10031:[[41,93,11,12],[1,61,10,10]],10032:[[41,93,11,12],[1,61,10,10]],
  10033:[[19,58,10,12],[-1,70,11,9]],10034:[[8,53,12,10]],10035:[[4,54,10,11],[17,55,10,11]],
  10036:[[-5,51,11,14]],10037:[[-6,51,10,11],[0,77,8,9]],
  10151:[[27,63,11,10]],10152:[[68,62,14,12]],11110:[[48,64,15,12]],
  11134:[[39,72,14,12],[43,50,12,10]],11135:[[18,86,14,12],[35,45,11,10]],
  11136:[[-1,94,14,11],[43,65,12,12]],11137:[[-20,88,12,11],[35,90,12,12]],
  11138:[[-6,105,12,13],[-25,58,11,10]],
  11420:[[54,66,18,12]],11421:[[53,66,18,12]],11422:[[52,65,18,12]],11423:[[50,64,18,12]],
  9211:[[26,79,11,10]],9212:[[43,78,12,10]],9213:[[58,76,15,12]],
  9241:[[19,30,12,13]],9242:[[25,43,12,12]],9243:[[57,57,16,11]],9244:[[57,57,16,11]]
 }
 const actions=new Map((original+'\n'+air.join('\n')).split(/\[Begin Action /i).slice(1).map(a=>[parseInt(a),a]))
 for(const [key,areas] of Object.entries(poses)){
  const pose=+key, row=actions.get(pose).match(/^\s*\d+,.*$/m)[0].split(',').map(Number)
  const [g,f,dx,dy]=row
  const sprite=frames.find(a=>a.id===g&&a.f===f&&a.indexed)
  const {w,h,p,x,y}=sprite?{...sprite,x:sprite.ax,y:sprite.ay}:indexed(source,g,f)
  const color=pose<9600||pose>=10181&&pose<=10187?0xff254d:pose<9680?0xac53ff:0xff921c
  for(let bright=0;bright<=1;bright++){
   const id=pose+5000+5000*bright
   const mask=Array.from(p,(v,i)=>{
    if(!v)return 0
    const X=i%w-x+dx,Y=y-Math.floor(i/w)-dy
    let weight=0
    for(const [cx,cy,rx,ry] of areas){
     const d=Math.hypot((X-cx)/rx,(Y-cy)/ry)
     weight=Math.max(weight,Math.min(1,(1.14-d)*2.4))
    }
    const opacity=pose>=10031&&pose<=10037?(bright?37:10):Math.round((bright?31:7)+(bright?128:62)*weight)
    return color*256+opacity
   })
   frames.push({id,f:0,w,h,ax:x,ay:y,p:mask})
   air.push('[Begin Action '+id+']\n'+id+',0,'+dx+','+dy+',-1')
  }
 }
}
