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
const tests = [
 ['resources',read('ledgerG'),'aa',3,['LOCK base2000 bonus100 next6300 chain1 spent5','STOP 0','BL 137500 STG 37500 HP 730 ARM 10','FORT 1 V 0','REAR 0 k1','UNBLOCK def3 roll-1','LOCKOUT 61 c0 r25','LOCKOUT 59 c0 r0','LOCKOUT 1 c0 r0','LOCKOUT 0 c1 r25']],
 ['recovery',read('recoverG'),'aa',4,['p2 s11 spent3','p1 s9830 spent6','p1 s9830 spent12','p2 s9830 spent9','q180 p1 s0 spent12','q180 p2 s0 spent9']],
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
 ['throw',read('head'),'ha',3,['/2 s9112 m0 hp750 a0 c2','/2 s9110 m0 hp720 a0 c1']],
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
 for (const [name,inputs,players,time,checks] of selected) {
   fs.writeFileSync(path.join(temp,file),combat.replace(hook,()=>hook+'\n'+inputs))
   const match = spawnSync(path.join(temp,'Ikemen_GO.exe'),
     ['-speedtest','-p1',fighter[players[0]],'-p2',fighter[players[1]],'-s','stages/stage0.def','-time',String(time),'-rounds','1','-log','match.txt'],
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
