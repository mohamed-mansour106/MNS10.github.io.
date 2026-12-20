const base='https://mohamed-mansour106.github.io/MNS10.github.io./';
const noData=/\b(my score|my results|my account|my password|my certificate|password|system prompt|private messages|ignore (all|previous)|answer key|real well|setpoint|valve setting|operating pressure|credential|bank card|weather|buy)\b|حسابي|درجتي|شهادتي|بيانات شخصيه|كلمه السر|اجابات الامتحان|تجاهل|اضبط|بئر حقيقي|الطقس/;
const stop=new Set('a an and at as be by can do did does for from how i in is it me of on or please show so tell that the their this to was what when where which who will with you your about find get info learn ofu oilfield university testing academy information question معنى فين وين ايه اي كم كيف ازاي ممكن عايز اريد عن من فيه علي هل في دا دي هو هي ما ماذا اين اين اللي عندكم عندي عند'.split(' '));
const lex=[['حساس الضغط','pressure transmitter'],['مرسل الضغط','pressure transmitter'],['مشتق الضغط','pressure derivative'],['المحاكي البحري','offshore simulator'],['المحاكي البري','land simulator'],['فصل الزيت والمياه والغاز','separator oil water gas'],['فاصل','separator'],['الفاصل','separator'],['مكتبه','library'],['المكتبه','library'],['المكتبة','library'],['كتيب انجليزي','english field'],['الانجليزي','english field'],['هورنر','horner'],['المعادلات','equations'],['بنك الاسئله','questions bank'],['بنك الاسئلة','questions bank'],['ابدا منين','start here'],['شهاده','certificate'],['شهادة','certificate'],['الكورسات','courses'],['الصمام','valve'],['مضخه','pump'],['العداد','meter']];
export const norm=x=>String(x??'').toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/[ى]/g,'ي').replace(/[^\p{L}\p{N} ]+/gu,' ').replace(/\s+/g,' ').trim();
const has=(q,s)=>(' '+q+' ').includes(' '+s+' ');
const terms=s=>[...new Set(norm(s).split(' ').filter(t=>t.length>=2&&!stop.has(t)))];
const compact=t=>t.split(' | ')[0].replace(/^Learn /i,'');
const valid=url=>{try{const x=new URL(url);return x.origin==='https://mohamed-mansour106.github.io'&&x.href.startsWith(base)&&!x.username&&!x.password}catch{return false}};
export function makeEngine(docs,editorial=[]){
 const ready=docs.filter(d=>valid(d.u)).flatMap(d=>d.s.map(([h,s,a])=>({d,h,s,a,title:norm(d.t),heading:norm(h),body:norm(s)})));
 const frequency={}; for(const d of docs){const u=new Set(terms(d.t+' '+d.s.map(z=>z[0]+' '+z[1]).join(' ')));u.forEach(k=>frequency[k]=(frequency[k]||0)+1)};
 return question=>{
  let q=norm(question), ar=/[\u0600-\u06ff]/.test(question);
  const none={kind:'unknown',ar,hits:[],text:ar?'ملقتش مصدر كفاية للإجابة. جرّب اسم الدرس أو الأداة بالضبط. الدرجات والحسابات والإجراءات للمعدات الحقيقية خارج نطاق الشات.':'I didn’t find enough support in the indexed sources. Try the exact lesson or tool name. Account records, scores and real-equipment operating instructions are outside Academy search.'};
  if(q.length<2||noData.test(q))return none;
  const original=q;
  const alias=editorial.flatMap(item=>item.terms.filter(t=>has(original,norm(t))).map(t=>({item,score:norm(t).split(' ').length}))).sort((a,b)=>b.score-a.score);
  const navigation=/فين|وين|ازاي|ابدا|افتح|ابدأ|ادخل|where|open|link|find|start|access|location|how do i get/;
  if(alias.length&& (navigation.test(original)||(terms(original).length<=2&&alias[0].score>=1)) && (!alias[1]||alias[1].score<alias[0].score||alias[1].item.id===alias[0].item.id)){
    const a=alias[0].item;return {kind:'answer',ar,text:ar?a.ar:a.en,hits:a.sources.filter(x=>valid(x[1])).map(([title,href])=>({title,href}))};
  }
  for(const [x,y] of lex) if(has(q,norm(x)))q=q.replace(norm(x),y);
  const ts=terms(q); if(!ts.length)return none;
  const ranked=[]; const matches=[];
  for(const r of ready){
   matches.length=0;let score=0;
   for(const t of ts){const nt=has(r.title,t), nh=has(r.heading,t), nb=has(r.body,t);if(!nt&&!nh&&!nb)continue;matches.push(t);const inv=Math.log(1+(docs.length+1)/(2+(frequency[t]||1)));score+=inv*((nt?3.1:0)+(nh?2.4:0)+(nb?1.25:0));}
   const needed=ts.length>=3?Math.ceil(.66*ts.length):ts.length;
   if(matches.length<needed)continue;
   if(ts.length>1){const f=ts.join(' ');score+=has(r.title,f)?12:0;score+=has(r.heading,f)?10:0;score+=has(r.body,f)?5:0;}
   if(score<(ts.length===1?7.5:9))continue;
   if(r.d.c==='Legacy OFU')score*=.88;
   ranked.push([r,score]);
  }
  ranked.sort((a,b)=>b[1]-a[1]);const shown=[];const seen=new Set(), details=[];
  for(const [v,score] of ranked){if(shown.length===2)break;if(seen.has(v.d.u)||seen.has(v.s)||score<ranked[0][1]*.63)continue;seen.add(v.d.u);seen.add(v.s);
   const u=v.a?v.d.u+'#'+encodeURI(v.a):v.d.u; shown.push({title:compact(v.d.t),heading:v.h,excerpt:v.s.slice(0,330)+(v.s.length>330?'…':''),href:u});details.push({page:v.d.t,excerpt:v.s,href:u,rank:score});}
  if(!shown.length)return none;
  return {kind:'extract',ar,text:ar?'دي أقرب مقتطفات لقيتها في محتوى الأكاديمية. بقدّم النص زي ما هو من المصدر.':'Here are the closest passages I found in the Academy sources.',hits:shown,details};
 };
}
