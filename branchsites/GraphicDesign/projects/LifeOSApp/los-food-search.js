(() => {
'use strict';
const $=id=>document.getElementById(id), translations={أ:'ا',إ:'ا',آ:'ا',ٱ:'ا',ى:'ي',ی:'ي',ک:'ك',ة:'ه'};
const norm=s=>s.normalize('NFKD').toLowerCase().replace(/[\p{M}ـ]/gu,'').replace(/[أإآٱىیکة]/g,c=>translations[c]).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const alts=s=> s.startsWith('ال')&&s.split(' ')[0].length>=5?[s,s.slice(2)]:[s];
const names=['USDA SR Legacy','USDA FNDDS','USDA Foundation','Lebanese study','Saudi study','DEXTRA reference','Egyptian reference'];
const states=['as described','canned','cooked · مطبوخ','dry · جاف','study recipe','raw · نيّ','uncooked · غير مطبوخ','recipe reference'];
const raw=new Set(['raw','uncooked','dry','ني','نيه','ناشف']), cooked=new Set(['cooked','boiled','مطبوخ','مطبوخه','مسلوق','مسلوقه']);
const withInOne=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,n=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++n>1)return false;if(a.length>=b.length)i++;if(b.length>=a.length)j++}return n+a.length-i+b.length-j<=1};
let loading, index, selected, pending, generation=0, timer;
const query=()=>$('food-name').value.trim();
const notice=msg=>{$('food-search-status').textContent=msg};
function load(){
 return loading??=fetch(new URL('los-food-data.json',document.baseURI)).then(r=>{if(!r.ok)throw Error('Catalog');return r.json()}).then(rows=>index=rows.map(r=>({r,primary:[r[1],r[2]].filter(Boolean).map(norm).flatMap(alts),aliases:r[6].split(';').filter(Boolean).map(norm).flatMap(alts),families:r[7].split(';').filter(Boolean).map(norm).flatMap(alts)}))).catch(err=>{loading=null;throw err});
}
const calibrate=new Map([['fdc:168878',145],['fdc:168877',144],['fdc:168932',141],['fdc:169704',140]]);
function suggestions(q){
 const qs=alts(norm(q)), words=qs[0].split(' '), wantRaw=words.some(w=>raw.has(w)), wantCooked=words.some(w=>cooked.has(w));
 if(wantRaw&&wantCooked)return [];
 const staple=qs.some(t=>['رز','ارز','rice'].includes(t)), koshari=qs.some(t=>['كشري','koshari','koshary','kushari','kosheri'].includes(t));
 const ranked=[];
 for(const {r,primary,aliases,families} of index){
  if((wantRaw&&![3,5,6].includes(r[3]))||(wantCooked&&![2,4].includes(r[3]))||(koshari&&r[4]!==null))continue;
  const bonus=(r[1]?8:0)+(r[4]===null?2:4);let score=0;
  for(const s of qs){
   if(primary.includes(s)){score=Math.max(score,118);continue}
   if(aliases.includes(s)){score=Math.max(score,112);continue}
   if(families.includes(s)){score=Math.max(score,73);continue}
   const w=s.split(' ');if(s.length>=3&&[...primary,...aliases].some(p=>{const tokens=p.split(' ');return w.every((t,i)=>tokens.includes(t)||(i===w.length-1&&t.length>=3&&tokens.some(u=>u.startsWith(t))))}))score=Math.max(score,82-Math.min(12,primary[0].split(' ').length));
  }
  if(staple&&calibrate.has(r[0]))score=Math.max(score,calibrate.get(r[0]));
  if(score)ranked.push([r,score+bonus]);
 }
 if(!ranked.length&&qs[0].length>=5&&/^\p{L}+$/u.test(qs[0]))for(const {r,primary,aliases,families} of index){
  if([...primary,...aliases,...families].some(p=>p[0]===qs[0][0]&&/^\p{L}+$/u.test(p)&&withInOne(p,qs[0])))ranked.push([r,50+(r[1]?8:0)]);
 }
 ranked.sort((a,b)=>b[1]-a[1]||a[0][2].length-b[0][2].length||a[0][0].localeCompare(b[0][0]));
 const seen=new Set();return ranked.filter(([r])=>{const key=norm(r[2])+':'+r[3];if(seen.has(key))return false;seen.add(key);return true}).slice(0,5).map(([r])=>r);
}
const num=n=>new Intl.NumberFormat(undefined,{maximumFractionDigits:2}).format(n);
function resetCalc(){if(pending){pending=null;Calories.render();}$('food-log-entry').hidden=true}
function pick(row){
 selected=row;resetCalc();$('food-manual').open=false;$('food-manual-energy').value='';
 for(const button of $('food-match-list').children)button.setAttribute('aria-pressed',String(button.dataset.id===row[0]));
 $('food-selection').textContent=row[4]===null?'Reference only. No verified calories per 100 g for this preparation. Use your exact label instead.':`Selected: ⁨${row[1]||row[2]}⁩ · ⁨${states[row[3]]}⁩ · ${num(row[4])} kcal per 100 g. Enter your grams.`;
}
async function search(token){
 const q=query(); if(norm(q).length<2){notice('Type at least two letters in Arabic or English.');return}
 try{if(!index)notice('Loading food matches…');await load();if(token!==generation)return;const rows=suggestions(q);notice(rows.length?'Choose the food and preparation that match.':'No reliable match. Check the spelling or use your package label.');
  for(const row of rows){const item=document.createElement('button'), title=document.createElement('strong'), desc=document.createElement('small');item.type='button';item.dataset.id=row[0];item.setAttribute('aria-pressed','false');title.dir=row[1]?'rtl':'ltr';title.textContent=row[1]||row[2];if(row[1]){const english=document.createElement('small');english.dir='ltr';english.textContent=row[2];item.append(title,english)}else item.append(title);desc.dir='ltr';desc.textContent=`${states[row[3]]} · ${names[row[5]]} · ${row[4]===null?'Reference only, no kcal per 100 g':num(row[4])+' kcal / 100 g'}`;item.append(desc);item.addEventListener('click',()=>pick(row));$('food-match-list').append(item)}
 }catch{if(token===generation)notice('Food catalog unavailable. Go online once to load it, or use a package label.')}
}
function calculate(){
 resetCalc();const grams=$('food-qty').valueAsNumber;
 if(!query()){notice('Enter a food name first.');return}
 if(!Number.isFinite(grams)||grams<=0){notice('Enter a positive quantity in grams.');return}
 const manual=$('food-manual').open;
 const energy=manual?$('food-manual-energy').valueAsNumber:selected?.[4];
 if(!Number.isFinite(energy)||energy<0||(manual&&energy>900)){notice(manual?'Enter the kcal per 100 g from the exact package (0–900).':'Choose a result with a verified value, or use the package label.');return}
 const calories=Math.round(energy*grams)/100;if(!Number.isFinite(calories)){notice('Enter a valid quantity in grams.');return}
 pending={name:manual?query():(selected[1]||selected[2]),qty:grams,calories,sourceId:manual?'manual-label':selected[0],source:manual?'User-entered package label':names[selected[5]],preparation:manual?'as labeled':states[selected[3]],kcalPer100g:energy};
 Calories.render(calories);$('food-log-entry').hidden=false;notice('Calculated. Tap Log this entry to add it to today’s total.');
}
function save(){
 if(!pending)return;
 try{const saved=JSON.parse(localStorage.getItem('foodHistory')??'[]');if(!Array.isArray(saved))throw Error();const row={...pending,date:new Date().toLocaleDateString()};const next=[...saved,row];localStorage.setItem('foodHistory',JSON.stringify(next));Calories.list=next;pending=null;$('food-log-entry').hidden=true;Calories.render(row.calories);notice('Logged for today.');}
 catch{notice('Could not save. Your existing food log was not replaced.');}
}
// Replace the legacy calculation and render only inside the Food Calories Tracker.
delete Calories.foodDB;
Calories.calculate=calculate;
Calories.render = function(lastCalories = null) {
  const today = new Date().toLocaleDateString();
  const todayFoods = this.list.filter(f => f.date === today);
  const total = todayFoods.reduce((sum, f) => sum + f.calories, 0);

  const amount = value => Number.isFinite(value) ? new Intl.NumberFormat(undefined, {maximumFractionDigits:2}).format(value) : '--';
  const result = document.getElementById('food-result');
  result.replaceChildren();
  for (const [label,value] of [['Calories',lastCalories],['Total Today',total]]) {
    const item=document.createElement('div'), title=document.createElement('span'), number=document.createElement('strong');
    item.className='calorie-result__item';title.textContent=label;number.textContent=amount(value)+' kcal';item.append(title,number);result.append(item);
  }
  document.getElementById('food-list').replaceChildren(...todayFoods.map(f => {
    const item=document.createElement('div');item.className='calorie-result__item';item.dir='auto';
    item.textContent=`${f.name} (${amount(f.qty)} g) - ${amount(f.calories)} kcal`;return item;
  }));

  // Progress bar
  const percent = Math.min((total / this.goal) * 100, 100);
  const bar = document.getElementById('calorie-bar');
  bar.style.width = percent + '%';
  bar.style.background = percent > 100 ? '#ef4444' : '#10b981';
  bar.textContent = Math.round(percent) + '%';

  document.getElementById('calorie-progress-text').textContent = `${total} / ${this.goal} kcal`;

  // Weekly chart
  const chart = document.getElementById('calorie-chart');
  chart.innerHTML = '';
  const days = 7;

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString();

    const dayTotal = this.list
      .filter(f => f.date === dateStr)
      .reduce((sum, f) => sum + f.calories, 0);

    const div = document.createElement('div');
    div.className = 'chart-day';

    const p = Math.min((dayTotal / this.goal) * 100, 100);
    div.style.background = p > 80 ? '#10b981' : p > 50 ? '#facc15' : '#ef4444';

    chart.appendChild(div);
  }
};

document.addEventListener('DOMContentLoaded',()=>{
 $('food-name').addEventListener('input',()=>{++generation;const token=generation;clearTimeout(timer);selected=null;resetCalc();$('food-manual-energy').value='';$('food-match-list').replaceChildren();$('food-selection').textContent='';timer=setTimeout(()=>search(token),150)});
 $('food-qty').addEventListener('input',resetCalc);$('food-manual-energy').addEventListener('input',resetCalc);$('food-manual-summary').addEventListener('click',resetCalc);
 $('food-calculate').addEventListener('click',calculate);$('food-log-entry').addEventListener('click',save);
});
})();
