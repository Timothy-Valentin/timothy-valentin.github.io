import {parse} from 'ultrahtml';
import {querySelectorAll as all} from 'ultrahtml/selector';
import fs from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
// Execute only the newly added, locally built UI controls against the generated HTML.
function setup(path,hash=''){
  const page=parse(fs.readFileSync('dist/'+path+'index.html','utf8'));
  const listeners={};
  const location={hash};
  const on=(key,fn)=>listeners[key]=fn;
  let board=[];
  function prepare(node){
    if(node.addEventListener)return node;
    const a=node.attributes??{};
    const set=new Set((a.class||'').split(' '));
    const querySelectorAll=s=>all(node,s).map(prepare);
    return Object.assign(node,{
      querySelectorAll,querySelector:s=>querySelectorAll(s)[0],getElementById:s=>querySelectorAll('#'+s)[0],
      addEventListener(key,fn){this['on'+key]=fn},
      focus(){},scrollIntoView(){},closest(){return null},
      setAttribute(k,v){a[k]=v},removeAttribute(k){delete a[k]},getAttribute(k){return a[k]},
      classList:{contains:k=>set.has(k),toggle(k,v){if(v)set.add(k);else set.delete(k)}},
      id:a.id,hash:a.href?.startsWith('#')?a.href:'',hidden:Object.hasOwn(a,'hidden'),
      dataset:{order:a['data-order']}, append(c){board=board.filter(e=>e!==c);board.push(c)}
    });
  }
  const doc=prepare(page);
  const win={addEventListener:on};
  const code=all(page,'script').at(-1).children[0].value;
  assert.ok(/data-oral|data-cases|data-viewbar/.test(code));
  runInNewContext(code,{document:doc,window:win,location,matchMedia:()=>({matches:false}),addEventListener:on},{timeout:2000});
  return {doc,go(key){location.hash='#'+key;listeners.hashchange()},order:()=>board.filter(el=>!el.hidden).map(el=>el.getAttribute('data-project')).join(','),location};
}
for(const lang of ['','en/']){
 const home=setup(lang);
 for(const a of home.doc.querySelectorAll('[data-view]')){
   home.go(a.id);
   assert.equal(home.order(),a.dataset.order);
   assert.equal(a.getAttribute('aria-current'),'true');
 }
 assert.equal(setup(lang,'#cyber').order(),'1,4,7');
 const lab=setup(lang+'diagnostic/','#masque');
 const cases=lab.doc.querySelectorAll('[data-case]');
 assert.equal(cases.length,4);
 assert.equal(cases[2].hidden,false);
 for(const c of cases){
  lab.go(c.id);
  assert.deepEqual(cases.filter(e=>!e.hidden).map(e=>e.id),[c.id]);
  const m=c.querySelector('[data-map]');
  for(const n of [1,0]){
   m.querySelectorAll('button')[n].onclick();
   assert.equal(m.classList.contains('fixed'),n===1);
   assert.equal(m.querySelectorAll('.outcome p')[n].hidden,false);
   assert.equal(m.querySelectorAll('.outcome p')[1-n].hidden,true);
  }
 }
 const jury=setup(lang+'e5/','#oral-3');
 const cards=jury.doc.querySelectorAll('.cases>li');
 assert.equal(cards.length,6);
 for(let i=1;i<=6;i++){
   jury.go('oral-'+i);
   assert.equal(cards.filter(e=>e.classList.contains('chosen')).length,1);
   assert.ok(cards[i-1].classList.contains('chosen'));
   assert.equal(jury.doc.querySelector('[data-next]').hidden,i===6);
   assert.equal(jury.doc.querySelector('[data-prev]').hidden,i===1);
   assert.equal(jury.doc.querySelector('[data-end]').hidden,i!==6);
   assert.ok(cards[i-1].querySelector('.boundary'));
 }
 jury.go('matrice');
 assert.ok(jury.doc.querySelector('.stepper').hidden);
 console.log(lang||'fr','4 selections, 4 diagrams, 8 switches, 6 cases OK');
}
