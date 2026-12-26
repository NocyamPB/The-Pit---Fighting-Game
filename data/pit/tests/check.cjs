// Run with Node 22+ from a Windows checkout. Only the temporary game gets inputs.
const fs = require('node:fs')
const path = require('node:path')
const {spawnSync} = require('node:child_process')
const root = path.resolve(__dirname, '../../..')
const temp = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'pit-056-'))
const file = 'data/pit/combat.zss'
const combat = fs.readFileSync(path.join(root,file),'utf8')
const hook = 'if alive && !hitPauseTime { call PitStatuses(); }'
if (combat.split(hook).length !== 2) throw Error('Check the status hook')
const read = name => fs.readFileSync(path.join(__dirname,name+'.zss'),'utf8')
const chip = read('chipG')
const steel = read('Esteel')
const slam = setup => read('slam').replace('# Setup at wave release',()=> 'if teamSide=2 && $q=103 {'+setup+'}')
// Whiff the opener for reaction tests so Sweep's random Prone roll cannot lock inputs.
const react = flag => slam('posSet{x:53} assertInput{flag:'+flag+'}').replace('-18,18','-18,75')
const fire = input => read('fireL').replace('# Reaction',()=>input)
const roll=read('rollL')
const sideThrow=read('sideO')
const by=sideThrow.replace('flag:b','flag:x').replace('$q=20 || $q=60','$q=48')
const second=input=>input.replace('if teamSide=1 {','if teamSide=2 {')
// Compare both radii from identical inputs. Force the desired Prone roll only
// in the temp game. Defense still scales displacement. No changes to shipped combat.
const route = read('sweepSlamR')
const distances = [90,100].flatMap(radius=>[1,2].flatMap(side=>['early','late','saved'].map(kind=>{
 const early=kind!=='late'
 const inputs=(side===1?route:second(route)).replace('let kick=35','let kick='+(early?35:48))
 const checks=[early?'start58':'start47',early?'gap47 eased1':'gap47 eased0',kind==='saved'?'wave prone0 distance63':'wave prone1 distance95','connected1']
 return ['route'+radius+'P'+side+kind,inputs,side===1?'ha':'ah',3,checks,{radius,roll:kind==='saved'?0:999}]
})))
const tests = [
 ...distances,
 // Nearest standing hurtbox edge at 95, between the candidate radii.
 ['range90',slam('posSet{x:104}').replace('-18,18','-18,75'),'ha',3,['wave hit0']],
 ['range100',slam('posSet{x:104}').replace('-18,18','-18,75'),'ha',3,['wave hit1'],{radius:100,roll:999}],
 ['clear100',react('U'),'ha',3,['wave hit0'],{radius:100,roll:999}],
 // A prone foot overlaps where the standing body would be clear.
 ['foot90',slam('posSet{x:116} call PitApplyProne((p2,ID),ID,0);').replace('-18,18','-18,75'),'ha',3,['wave hit1','flat1']],
 ['back90',slam('posSet{x:-110}').replace('-18,18','-18,75'),'ha',3,['wave hit1']],
 ['back91',slam('posSet{x:-111}').replace('-18,18','-18,75'),'ha',3,['wave hit0']],
 ['quickReach',read('quickQ'),'ha',2,['quick state9800 other9801']],
 ['quickDuck',read('quickQ').replace('# Crouch','if teamSide=2 && $q>=16 {assertInput{flag:D}}'),'ha',2,['quick state800 other11']],
 ['controlReach',read('reachQ'),'ah',2,['control state9102 other9103']],
 ['heavyControlReach',read('reachQ'),'ha',2,['control state9102 other9103']],
 ['controlMiss',read('reachQ').replace('-32,32','-34,34'),'ah',2,['control state800 other0']],
 ['airRear',read('airP'),'ah',2,['air turn 8','rear strike','landed across']],
 ['airHeavy',read('airP'),'ha',2,['air turn 13','landed across']],
 ['headFacing',sideThrow,'ha',3,['recovery facing','throw9111 t59 early0 exit0 toward1 pending0','stable']],
 ['headFacingP2',second(sideThrow),'ah',3,['recovery facing','throw9111 t59 early0 exit0 toward1 pending0','stable']],
 ['byFacing',by,'ha',3,['throw9820 t34 early0 exit0 toward1 pending0','stable']],
 ['byFacingP2',second(by),'ah',3,['throw9820 t34 early0 exit0 toward1 pending0','stable']],
 ['cross',roll,'ah',3,['through']],
 ['stopShort',roll.replace('-16,16','-30,30'),'ah',3,['short']],
 ['counterEscape',read('hugL').replace('# Push','if $q=90 && teamSide=1 {map(pit_hold_counter):=1;} if teamSide=2 && $q>=148 && $q<=180 && $q%4=0 {assertInput{flag:y}} if teamSide=1 && $q=176 && stateNo=9810 {printToConsole{text:"held after six"}}'),'ha',4,['held after six','escaped 24','paused']],
 ['palmKick',read('palmM'),'aa',2,['q50 p1 s240 t14 m7 phase1 hp710','q58 p2 s9105']],
 ['palmMirror',read('palmM').replace('if teamSide=1 {','if 1 {').replace('if teamSide=2 && $q=32 {assertInput{flag:y}}',''),'aa',2,['q64 p1 s240 t28 m7 phase2 hp686','q64 p2 s240 t28 m7 phase2 hp686']],
 ['palmRecovery',read('palmM').replace('-67,67','-115,115').replace('$q=32','$q=53').replace('$q=43','$q=69').replace('$q>=43 && $q<68','$q>=68 && $q<79'),'aa',2,['q70 p1 s240 t34 m7 phase3 hp750','q71 p1 s9105']],
 ['heavyJump',read('crossM'),'ha',2,['cleared']],
 ['allRounderArc',read('arcN'),'ah',4,['cleared single','double apex']],
 ['heavyArc',read('arcN'),'ha',4,['short single','double apex']],
 ['gravity',read('jumpL'),'ah',3,['high recovery','shorter']],

 ['fireBlock',fire('if $q=72 && teamSide=2 {assertInput{flag:b}}'),'ah',3,['fireball launched','hp1000 armor100 burn0','chain0']],
 ['fireFort',fire('if $q=69 && teamSide=2 {call PitGrantFort(240,1,2);}'),'ah',3,['fireball launched','hp1000 armor100 burn0 charges0','chain0']],
 ['fireCounter',fire('if $q=72 && teamSide=2 {assertInput{flag:x}}'),'ah',3,['fireball launched','chain1 wins1']],
 ['fireNormal',fire(''),'ah',3,['fireball launched','chain1 wins0']],
 ['hug',read('hugL'),'ha',8,['crush4','crush5','released']],
 ['escape',read('hugL').replace('# Push','if $q>=148 && $q<174 && $q%4=0 && teamSide=2 {assertInput{flag:y}}'),'ha',4,['crush1','escaped 24','paused']],
 ['sweepGate',read('gateL'),'ha',3,['rejected','allowed']],
 ['turnBack',read('backN'),'aa',2,['fleeing','turn started','turned']],
 ['turnAway',read('turnL'),'ha',3,['still away','turned once']],
 ['tie',read('tieL'),'ha',3,['r1 d0 p0 t178','r2 d1 p0 t178','r3 d1 p1 t269']],
 ['slam',slam('posSet{x:42}'),'ha',3,['wave hit1 base6250 bonus1500','launch']],
 ['rear',slam('posSet{x:-107} call PitStun(ID,36);').replace('-18,18','-18,75'),'ha',3,['wave hit1','launch60 stun48']],
 ['edge',slam('posSet{x:99}').replace('-18,18','-18,75'),'ha',3,['wave hit1','launch']],
 ['outside',slam('posSet{x:100}').replace('-18,18','-18,75'),'ha',3,['wave hit0']],
 ['air',react('U'),'ha',3,['wave hit0']],
 ['control',react('x'),'ha',3,['launch60 stun48']],
 ['guard',react('b'),'ha',3,['launch20 stun24']],
 ['slamFort',slam('posSet{x:53} call PitGrantFort(240,1,2);').replace('-18,18','-18,75'),'ha',3,['wave hit1','absorbed hp750']],
 ['slamP2',read('slam').replace('# Setup at wave release','if teamSide=1 && $q=103 {posSet{x:-42}}').replace('if teamSide=1 {','if teamSide=2 {').replace('teamSide=1 && $q=124','teamSide=2 && $q=124'),'ah',3,['wave hit1 base6250 bonus1500','launch']],
 ['slamProne',slam('posSet{x:48} call PitApplyProne((p2,ID),ID,0);').replace('-18,18','-18,75'),'ha',3,['wave hit1','launch20 stun24','flat1','landed prone1']],
 ['resources',read('ledgerG'),'aa',3,['LOCK base2000 bonus100 next6300 chain1 spent5','STOP 0','BL 137500 STG 37500 HP 730 ARM 10','FORT 1 V 0','REAR 0 k1','UNBLOCK def3 roll-1','LOCKOUT 61 c0 r25','LOCKOUT 59 c0 r0','LOCKOUT 1 c0 r0','LOCKOUT 0 c1 r25']],
 ['recovery',read('recoverG'),'aa',4,['roll 1 complete at 30','roll -1 complete at 30','p2 s11 spent3','p1 s9830 spent6','p1 s9830 spent12','p2 s9830 spent9','q180 p1 s0 spent12','q180 p2 s0 spent9']],
 ['jump',read('startG'),'ah',4,['jump4','rest180']],
 ['buffer',read('bufferG'),'ah',2,['p1 s200 left-2 buff0 stg50000','p2 s40 left-2 buff0 stg50000']],
 ['clash',read('clashG'),'aa',3,['v5 clashes1','v2 clashes2']],
 ['overwhelm',chip,'aa',2,['p2 s9100 hp740 wins1 chain3']],
 ['lethal',chip.replace('map(pit_chip):=50;', 'map(pit_chip):=50;lifeSet{value:5;redirectID:(p2,ID)}'),'aa',2,['p2 s9100 hp0 wins1']],
 ['shield',chip.replace('if $q=6', 'if $q=5 && teamSide=2 {call PitGrantFort(240,1,2);} if $q=6'),'aa',2,['q14 p2 s1300 hp750 wins0 chain3 chip0 phase2 other1 rel0 geo1 c1','q16 p2 s9100 hp750 wins1 chain3 chip0 phase2 other2 rel1 geo7 c0']],
 ['unblockable',chip.replace('pit_chip):=50','pit_unblock):=1'),'aa',2,['p2 s9100 hp730 wins1 chain3']],
 ['uncounterable',chip.replace('pit_chip):=50','pit_unc):=1'),'aa',2,['q17 p2 s1300 hp750 wins0 chain3']],
 ['steel',steel,'ha',3,['/1 s1300 m12 hp1000 a125 c1','/1 s1300 m3 hp1000 a200 c2','/2 s9101 m0 hp722']],
 ['mirror',steel.replace(/teamSide = ([12])/g,(_,n)=>'teamSide = '+(3-n)),'ah',3,['/2 s1300 m12 hp1000 a125 c1','/2 s1300 m3 hp1000 a200 c2','/1 s9101 m0 hp722']],
 ['throw',read('head'),'ha',3,['/2 s9112 m0 hp750 a0 c2','/2 s9110 m0 hp726 a0 c1']],
 ['ko',read('koG'),'ah',2,['p1 hp0 other0','p2 hp0 other0','p1 hp750 other1000 due0','p2 hp1000 other750 due0']]
]
const fighter = {a:'prototype',h:'prototype_b'}
const args = process.argv.slice(2)
const selected = tests.filter(([name])=>!args.length || args.includes(name))
if (!selected.length) throw Error('Unknown test')
try {
 for (const entry of ['Ikemen_GO.exe','chars','data','external','font','lib','save','sound','stages','video']) {
   fs.cpSync(path.join(root,entry),path.join(temp,entry),{recursive:true})
 }
 for (const [name,inputs,players,time,checks,probe] of selected) {
   let source=combat
   if(probe) {
     source=source.replace('let pitRoll = random;', 'let pitRoll = '+probe.roll+';')
     if(probe.radius===100) source=source.replace('age=16-map(pit_slam_left)','age=18-map(pit_slam_left)').replace('reach=min(90,','reach=min(100,').replace('map(pit_slam_left):=15','map(pit_slam_left):=17')
   }
   fs.writeFileSync(path.join(temp,file),source.replace(hook,()=>hook+'\n'+inputs))
   const match = spawnSync(path.join(temp,'Ikemen_GO.exe'),
     ['-speedtest','-p1',fighter[players[0]],'-p2',fighter[players[1]],'-s','stages/stage0.def','-time',String(time),'-rounds',name==='tie'?'2':'1','-log','match.txt'],
     {cwd:temp,encoding:'utf8',windowsHide:true,timeout:60000})
   const missing = checks.filter(t=>!match.stdout?.includes(t))
   if(match.status!==0 || missing.length) {
     console.error(name,match.error || match.stderr,missing,match.stdout?.slice(-600))
     process.exitCode=1
   } else console.log('PASS',name)
 }
} finally {
 // This path is created by mkdtempSync above and never comes from user input.
 fs.rmSync(temp,{recursive:true,force:true,maxRetries:3})
}
