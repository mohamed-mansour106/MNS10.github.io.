'use strict';
const LifeSummary=(()=>{
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
 const list=key=>{const v=read(key,[]);return Array.isArray(v)?v.filter(x=>x&&typeof x==='object'):[];};
 const num=(v,fallback=0)=>Number.isFinite(v)?v:fallback;
 const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const days=(ending=new Date(),n=7)=>Array.from({length:n},(_,i)=>new Date(ending.getFullYear(),ending.getMonth(),ending.getDate()-n+i+1));
 const finance=(d=new Date())=>{
  const m=read('os_finance_v3',{}).years?.[String(d.getFullYear())]?.months?.[String(d.getMonth())];
  const tx=Array.isArray(m?.transactions)?m.transactions.filter(t=>t&&Number.isFinite(t.amount)):[];
  const salary=num(m?.salary), spent=tx.reduce((s,t)=>s+t.amount,0);
  const c=Finance.categories, weights=FinanceBudget.weights(m||{});
  const categories=c.map((entry,i)=>({name:entry.name,budget:salary*weights[i]/10000,spent:tx.reduce((s,t)=>s+(t.category===entry.name?t.amount:0),0)}));
  return {salary,spent,balance:salary-spent, present:salary!==0||tx.length>0, categories};
 };
 const time=(ending=new Date())=>{
  const d=days(ending), values=new Map(d.map(v=>[day(v),0])), records=list('timeLogs').filter(r=>values.has(r.date)&&num(r.duration)>0);
  for(const r of records)values.set(r.date,values.get(r.date)+r.duration);
  const rows=d.map(v=>({date:day(v),hours:values.get(day(v))/60}));
  return {records,rows,hours:rows.reduce((s,r)=>s+r.hours,0)};
 };
 const projectProgress=p=>{
  if(Array.isArray(p.tasks)){
   const subs=p.tasks.flatMap(t=>Array.isArray(t?.subtasks)?t.subtasks:[]);
   return subs.length?Math.round(100*subs.filter(t=>t?.done===true).length/subs.length):0;
  }
  return Math.max(0,Math.min(100,num(p.progress)));
 };
 return {read,list,day,days,finance,time,projectProgress};
})();
