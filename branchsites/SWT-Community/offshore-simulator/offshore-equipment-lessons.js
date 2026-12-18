/* Isolated teaching comparisons. Never drives vessel process readings, valves, or flows. */
((global)=>{
'use strict';
const data={
 HeatExchanger:{tag:'HEAT TRANSFER',heading:'Steam heats the well stream',intro:'The boiler heats the well stream indirectly. Steam and process fluid stay separate.',paths:[['Process','Choke → exchanger → MPFM'],['Steam side','Boiler steam → shell → condensate outlet']],
  title:'Compare heat transfer',constant:'Same demo inlet and flow in both cases.',scale:'Outlet warming index',modes:[['steam','Steam heating',74,'Heat crosses from the steam side into the process stream. The two fluids stay separate. Steam can condense on the heating side.'],['cold','No steam heating',0,'No steam heat is added in this comparison. This does not establish a real hydrate threshold.']],
  purpose:'Heating can reduce hydrate risk and viscosity and help with some emulsions; it does not guarantee separation or replace downstream processing.',question:'With the same inlet and flow, what explains the lower outlet warming in this comparison?',choices:[['steam','Less heat transferred from the steam side.'],['mixed','The steam mixed directly with the well stream.'],['drain','The condensate became a second process outlet.']],feedback:'The steam and well stream are separate. With less heat supplied, the modeled outlet warms less.',
  links:[['SLB: Steam-Heat Exchanger','https://www.slb.com/products-and-services/innovating-in-oil-and-gas/reservoir-characterization/reservoir-testing/surface-testing/effluent-handling-and-disposal/steam-heat-exchanger'],['Expro: Steam Heat Exchanger','https://exploreexpro.exprogroup.com/Content/Shared/DataSheets/Well_Flow_Management/WFM-WT-SteamHeatExchanger.pdf'],['Spirax Sarco: Condensate removal','https://www.spiraxsteam.com/learn-about-steam/condensate-removal/heat-exchangers-and-stall/']]},
 SandFilter:{tag:'SOLIDS REMOVAL',heading:'Catch sand before the choke',intro:'This single-pot filter traps solids on the way from the SSV to the Choke Manifold.',paths:[['Process','SSV → sand filter → choke'],['Solids path','Retained solids → separate low drain']],
  title:'Compare screen restriction',constant:'Same demo flow for both screen conditions.',scale:'Pressure-drop index',modes:[['clean','Clean screen',19,'A clean screen has more open area. At the same demo flow, the pressure drop is lower.'],['loaded','Solids-loaded screen',71,'Trapped solids reduce open area. The same demo flow shows a larger pressure drop across the screen. This is not a service limit.']],
  purpose:'A filter captures some solids upstream to reduce erosion of the choke and downstream equipment. The single dial on the skid is not a differential-pressure readout.',question:'At the same demo flow, which observation is consistent with a screen loading with solids?',choices:[['loaded','The pressure drop across the screen increases.'],['mixed','The separate drain becomes the process outlet.'],['lower','The pressure drop falls because the open area shrinks.']],feedback:'With demo flow held constant, a screen with less open area creates more restriction and a larger pressure drop.',
  links:[['Expro: Sandfilter','https://exploreexpro.exprogroup.com/Content/Shared/DataSheets/Well_Flow_Management/WFM-WT-Sandfilter.pdf'],['Hunting: Surface well-test sand filter','https://tools.hunting-intl.com/media/2468595/WI.WT-PF-DualPot_Sand_Filter_TypeA(DSF-A)-03.pdf'],['eProcess: Wellhead screen filter','https://eprocess-tech.com/wellhead-screen-filter-general-design-and-operation-b-fsm-102/']]}
};
function fill(host,key,{choose,openCase,caseMode=false}={}){
 const d=data[key];if(!host||!d)return false;
 const node=(tag,content,cls)=>{const el=document.createElement(tag);if(content)el.textContent=content;if(cls)el.className=cls;return el;};
 const card=node('section',null,'ofu-equip-lesson');card.dataset.equipLesson=key;
 card.append(node('h3',d.heading),node('p',d.intro));
 const routes=node('dl',null,'ofu-equip-routes');for(const [title,value] of d.paths){const row=node('div');row.append(node('dt',title),node('dd',value));routes.append(row);}
 const h=node('h4',d.title),constant=node('p',d.constant,'ofu-equip-muted'), btns=node('div',null,'ofu-equip-buttons');btns.setAttribute('role','group');btns.setAttribute('aria-label',d.title);
 const reading=node('div',null,'ofu-equip-reading');reading.append(node('span',d.scale));const output=node('output');output.setAttribute('aria-label',d.scale);reading.append(output);
 const meter=node('progress');meter.max=100;meter.setAttribute('aria-label',d.scale);
 const text=node('p');text.setAttribute('aria-live','polite');
 let controls=[];function show(i,interaction){const [v,label,index,detail]=d.modes[i];output.value=`${index} / 100`;output.textContent=output.value;meter.value=index;text.textContent=detail;controls.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));if(interaction)choose?.(v);}
 d.modes.forEach((mode,i)=>{const b=node('button',mode[1]);b.type='button';b.dataset.demoMode=mode[0];b.addEventListener('click',()=>show(i,true));controls.push(b);btns.append(b);});
 card.append(h,constant,btns,reading,meter,node('p','Demo only. Not a sensor reading or limit.','ofu-equip-muted'),text,routes);
 if(openCase&&!caseMode){const b=node('button','Start equipment scenario','ofu-equip-start');b.type='button';b.addEventListener('click',openCase);card.append(b);}
 const more=node('details');more.append(node('summary','What this demonstrates'),node('p',d.purpose));const list=node('ul');for(const [title,url] of d.links){const li=node('li'),a=node('a',title);a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);list.append(li);}more.append(list);card.append(more);
 host.replaceChildren(card);show(0,false);return true;
}
global.OFUEquipmentLessons={fill,data};
})(window);
