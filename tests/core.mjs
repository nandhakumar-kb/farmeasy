import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const run=(v)=>{let js=v.split('<script>').at(-1).split('</script>')[0],dom={};return Function('document',js+`;let n=0;for(role of ['Manager','Farmer'])for(ta of [false,true])for(let i=0;i<8;i++){go(i);if(el('view').innerHTML.length)n++}
let old=(function(){${'return runChecks()'}})(),z=0;function ok(x){if(!x)throw Error('new test '+(z+1));z++}
const f=s.farms[0],d=s.needs[0];ok(!match(s,{...f,crop:' TOMATO ',area:'coimbatore'},d).reason);
ok(match(s,{...f,expires:'2027-02-14'},d).reason==='Shelf life');
ok(!match(s,{...f,expires:d.date},d).reason);
ok(match(s,{...f,sow:'2027-02-01',days:20},d).reason==='Growing time');
ok(!match(s,{...f,sow:'2027-02-01',days:13},d).reason);
ok(propose(s,f,d,500,2600));let o=s.orders[0];ok(act(s,o,'Manager','advance',1));ok(act(s,o,'Farmer','advance',2));ok(act(s,o,'Farmer','advance',3));
ok(act(s,o,'Manager','requestCancel',4));ok(!act(s,o,'Manager','agreeCancel',5));ok(left(s,d,'need')===0);ok(!act(s,o,'Farmer','harvest',5,300));role='Farmer';go(3);ok(el('view').innerHTML.includes('Agree to cancel'));
ok(act(s,o,'Farmer','keep',5));ok(o.stage==='Growing');ok(act(s,o,'Farmer','requestCancel',6));ok(act(s,o,'Manager','agreeCancel',7));ok(left(s,d,'need')===500&&left(s,f,'farm')===500);el('rows').value='';forecast();ok(el('pred').textContent.includes('500 kg'));return {old,z,n}`)({getElementById:k=>dom[k]??={},querySelector:k=>({value:k.includes('people')?4000:125})})}
assert.deepEqual(run(html),{old:50,z:20,n:32})
const js=html.split('<script>').at(-1).split('</script>')[0]
const dom={}
const {demo,propose,act,left,expireHolds,received,termsStudy,stress,experiment}=Function('document',js+';return {demo,propose,act,left,expireHolds,received,termsStudy,stress,experiment}')({getElementById:k=>dom[k]??={}})
const s=demo(),f=s.farms[0],d=s.needs[0]
assert.ok(propose(s,f,d,500,2600))
const o=s.orders[0]
assert.equal(expireHolds(s,o.until-1),0)
assert.equal(expireHolds(s,o.until),1)
assert.equal(expireHolds(s,o.until),0)
assert.equal(left(s,d,'need'),500)
assert.ok(propose(s,f,d,500,2600))
const x=s.orders[1]
for(const who of ['Manager','Farmer','Farmer'])assert.ok(act(s,x,who,'advance',x.rev))
assert.ok(act(s,x,'Farmer','harvest',x.rev,500))
assert.ok(act(s,x,'Farmer','advance',x.rev))
assert.equal(received(s,x,'Manager',x.rev,400,''),false)
assert.equal(received(s,x,'Farmer',x.rev,400,'bruised'),false)
assert.ok(received(s,x,'Manager',x.rev,400,'bruised'))
assert.equal(left(s,d,'need'),100)
assert.equal(left(s,f,'farm'),0)
assert.equal(x.rejected,100)
assert.equal(received(s,x,'Manager',x.rev,200,'again'),false)
assert.equal(termsStudy().filter(row=>row[2]===0).length,12)
assert.equal(stress()[2][2][0].toFixed(2),'1.14')
assert.equal(experiment().length,24)
console.log('Passed 70 original and v2 checks, 32 view combinations and v3 assertions')
