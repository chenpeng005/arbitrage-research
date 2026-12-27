const assert=require('node:assert'),fs=require('node:fs'),vm=require('node:vm');
const el={},document={getElementById(id){return el[id]??={value:'',innerHTML:'',showModal(){}}},createElement(){return {click(){}}}};
const check=vm.createContext({assert,document,location:{hash:'',replace(){}},URL,URLSearchParams,Blob});
document.getElementById('day').value='2026-12-25';
vm.runInContext(fs.readFileSync('runtime/web/static/equity.html','utf8').split('<script>')[1].split('</script>')[0].replace("loadLive();",""),check);
vm.runInContext(`
const m={market_cutoff:'2026-12-25',rows:[{bond_code:'123456',bond_name:'测试',P:105,trusted_CV:60}]};
const v={market_cutoff:m.market_cutoff,opportunities:[{bond_code:'123456',paths:[{path_id:'MATURITY_CASH',ytm_pct:2}]}]};
db.rows=marketRows(m,v);draw();assert.equal(shown[0].a,75);assert.equal(shown[0].y,2);
v.market_cutoff='2026-12-24';assert.equal(marketRows(m,v)[0].y,null);
assert.equal(marketRows(m,null)[0].y,null);
`,check);console.log('PASS')
vm.runInContext(`
const data={code:'123456',date:'2026-12-25',known:'2026-12-25',source:'fixture',complete:true,k:10,s:6,terms:{rule:true,navRequired:true,nav:7.5,other:0,precision:'ceil_cent'},days:Array.from({length:20},(_,i)=>({date:'2026-12-'+String(6+i).padStart(2,'0'),amount:i===19?610:620,volume:100}))};
applyInputs([data]);assert.equal(compute(db.rows[0]).f,31.25);
assert.equal(floorInput(data).avg20,6.195);
assert.equal(compute({...db.rows[0],nav:0}).floor,6.2);
assert.throws(()=>floorInput({...data,days:data.days.slice(1)}));
assert.throws(()=>floorInput({...data,known:'2026-12-26'}));
assert.throws(()=>floorInput({...data,terms:{...data.terms,navRequired:null}}));
assert(depth({oldK:10,newK:8,floor:6,effective:'2026-12-24'}).includes('50.00'));
assert.equal(labelNotice('预计触发向下修正'),'提示');
assert.equal(labelNotice('不向下修正'),'不修公告');
assert.equal(events().length,2);
db.events.push(db.events[0]);assert.equal(events().length,2);
`,check)
