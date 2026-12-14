const fs=require('node:fs'), assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),source=html.split('<script>')[1].split('</script>')[0];
function extract(a,b){return source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)))}

// Resolve link IDs without opening the network. These are software checks, not human trials.
const $=id=>({href:id});
// Run the actual functions from the self-contained application in this repository.
const {route,totals,options,states,places,lang}=new Function('$',extract('const term =','const fromURL=')+extract('const options=p','const text=')+extract('function totals','function updateTrip')+'return {route,totals,options,states,places,lang}')($);
let n=0;
for(let language of ['ar','en'])for(let p of places)for(let m of options(p)){
 const special=m==='bulky'||m==='garden';
 for(let s of special?['unknown']:states){
  const r=route(p,m,s,language);
  assert.equal(r.special,special);
  assert.equal(r.key,special?m:s);
  assert.equal(r.url,special?'https://www.tamm.abudhabi/'+(language==='ar'?'ar-AE':'en')+'/life-events/individual/HousingProperties/units/RequestforCollectionandTransferofLargeScaleWastesfromResidentialAreas':p==='festival'?'festivalLink':'source');
  assert.ok([r.link,r.title,r.label,...r.steps].every(x=>x&&!x.includes('undefined')));
  if(s==='full')assert.match(r.steps[1],/بجانب|beside/);
  if(special){
   assert.match(r.steps[0],/صوّر|photo/i);
   assert.equal(lang[language].facts.length,3);
  }
  if(special)assert.match(r.steps[1],/العقار|property/);
  n++;
 }
}
assert.equal(n,40);
let c=0;
for(let start=0;start<=12;start++)for(let back=0;back<=12;back++)for(let bin=0;bin<=12;bin++)for(let tick=0;tick<8;tick++){
 const checks=[1,2,4].map(x=>!!(x&tick));
 const x=totals({nums:[start,back,bin],checks});
 assert.equal(x.left,start-back-bin);
 assert.equal(x.key==='finish',start>0&&start===bin+back&&tick===7);
 assert.equal(x.key==='excess',bin+back>start);
 assert.ok(x.pct>=0&&x.pct<=100);
 c++;
}
for(const o of ['en','ar'])assert.deepEqual(Object.keys(lang[o]).sort(),Object.keys(lang.en).sort());
console.log(n,'bilingual guidance cases and',c,'trip combinations passed');
