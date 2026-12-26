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
