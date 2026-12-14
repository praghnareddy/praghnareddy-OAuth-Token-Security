const assert=require('node:assert/strict');
const code=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('const $=')[0];
const assess=Function(code+';return assess')();
for(let n=0;n<243;n++){
 const a=Array.from({length:5},(_,i)=>Math.floor(n/3**i)%3);
 const t=[60,15,5][a[1]];
 assert.equal(assess(a,t-1).valid,true);
 assert.equal(assess(a,t).valid,false);
 assert.deepEqual(assess(a,t).rows.map(r=>r[2]),a.map(v=>['High','Medium','Low'][v]));
}
console.log('243 combinations passed risk and expiry checks');
for(const [level,limit] of [[0,60],[1,15],[2,5]]){
 const policy=[0,level,0,0,0];
 assert.equal(assess(policy,limit+1).valid,false);
 assert.equal(assess(policy,10).rows[4][2],'High');
}
assert.equal(assess([0,0,0,0,0],10).valid,true);
assert.equal(assess([0,2,0,0,0],10).valid,false);
console.log('Post-expiry and minute-10 example passed');
