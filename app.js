"use strict";
(() => {
function mountAtlas(data) {
"use strict";
const {papers,elements}=data;
const controller=new AbortController();
const listen=(target,type,fn,opts={})=>target.addEventListener(type,fn,{...opts,signal:controller.signal});
const years=Array.from({length:Math.max(...papers.map(p=>p.year))-Math.min(...papers.map(p=>p.year))+1},(_,i)=>Math.min(...papers.map(p=>p.year))+i);
const dims=[
 {id:"A",name:"Following Data Changes",work:"See how data changes over time.",color:"#c25327",tint:"#f7e7dd",desc:["Advance through discrete moments in a dataset.","Update a visual representation as new data arrives.","Follow the path of a data entity through space or time."]},
 {id:"B",name:"Connecting Visual States",work:"See how data transitions between visual states.",color:"#287a77",tint:"#e2efeb",desc:["Preserve recognizable visual elements across changes.","Connect two visual states through an animated transition.","Transform the visual structure or representation of data."]},
 {id:"C",name:"Shifting Viewpoints",work:"View information from different angles and scales.",color:"#695994",tint:"#ece7f3",desc:["Change the viewing angle or camera perspective.","Move into a selected detail to bring it closer.","Change the scale of a view to reveal overview or detail."]},
 {id:"D",name:"Directing Attention",work:"Guide viewers toward specific information.",color:"#376995",tint:"#e4edf4",desc:["Emphasize a selected visual feature through animation.","Use a character's animated action to direct the reader.","Use animated cues to guide attention toward information."]},
 {id:"E",name:"Building the Picture",work:"Gradually reveal, organize and combine information.",color:"#757c32",tint:"#edefdf",desc:["Introduce visual elements and how to read them.","Reveal parts of a hierarchy progressively.","Bring related elements together into meaningful groups."]}
];
for (const d of dims) d.elements=elements.filter(e=>e.id.startsWith(d.id));
const dimBy=id=>dims.find(d=>d.id===id.charAt(0));
const elBy=id=>elements.find(e=>e.id===id);
const nameOf=id=>id.length === 2?elBy(id).name:dimBy(id).name;
// Display taxonomy codes independently of the existing CSV schema.
const displayId=id=>id;
const displayLabel=id=>displayId(id)+(id.length === 2?" ":". ")+nameOf(id);
const has=(p,id)=>id.length === 2?p.elements.includes(id):p.elements.some(e=>e.startsWith(id));
const count=(arr,id)=>arr.filter(p=>has(p,id)).length;
const totals=Object.fromEntries([...dims,...elements].map(x=>[x.id,count(papers,x.id)]));
const yearPapers=Object.fromEntries(years.map(y=>[y,papers.filter(p=>p.year===y)]));
// Fixed annual reference for the home timeline, across all filters.
const corpusAnnualMax=Math.max(1,...years.map(y=>yearPapers[y].length));
const venues=Array.from(new Set(papers.map(p=>p.venue))).sort((a,b)=>a.localeCompare(b));
// The six named venues follow the publication figure in the paper.
const majorVenues=["TVCG","VIS","EuroVis","CHI","InfoVis","VAST"];
const majorVenueSet=new Set(majorVenues);
let otherVenueKey="__atlas_other_venues__";
while(venues.includes(otherVenueKey))otherVenueKey+="_";
const venueGroups=[...majorVenues.map(v=>({key:v,label:v})),{key:otherVenueKey,label:"Others"}];
const matchesVenue=(p,key)=>!key||(key===otherVenueKey?!majorVenueSet.has(p.venue):p.venue===key);
const venueLabel=key=>key===otherVenueKey?"Others":key;
const byId=new Map(papers.map(p=>[p.id,p]));
const $=id=>document.getElementById(id);
const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const theme=d=>`--dim:${d.color};--tint:${d.tint}`;
const ELEMENT_ICONS={"A1":"<path d=\"M3 19.5h18M5 19.5v2M12 19.5v2M19 19.5v2\"/><rect x=\"3\" y=\"12\" width=\"4\" height=\"5\" rx=\".6\"/><rect x=\"10\" y=\"8\" width=\"4\" height=\"9\" rx=\".6\"/><rect x=\"17\" y=\"4\" width=\"4\" height=\"13\" rx=\".6\"/>","A2":"<path d=\"M3 18.5h18M3 18.5V5.5M4 13l5-4 4 3 5-6\"/><circle cx=\"18\" cy=\"6\" r=\"1.45\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M20 3a4 4 0 0 1 2 3.5M18 1.5a6.5 6.5 0 0 1 5 4\" stroke-width=\"1.25\"/>","A3":"<circle cx=\"3.5\" cy=\"19.5\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M5.8 18.4c3.3-1 4-5.8 6.2-7.8\" stroke-dasharray=\"2.2 2.2\"/><path d=\"M12.7 10.1C16 6.5 19 8.2 21 4M16.8 4.5 21 4l-.1 4.3\"/><circle cx=\"12.1\" cy=\"10.7\" r=\"1.35\" fill=\"currentColor\" stroke=\"none\"/>","B1":"<rect x=\"2.5\" y=\"6.5\" width=\"7\" height=\"10\" rx=\"1\"/><rect x=\"14.5\" y=\"6.5\" width=\"7\" height=\"10\" rx=\"1\"/><circle cx=\"6\" cy=\"11.5\" r=\"1.65\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"18\" cy=\"11.5\" r=\"1.65\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M9.5 11.5h5M5 3.8h14M5 19.2h14\" stroke-dasharray=\"1.7 2.2\"/>","B2":"<circle cx=\"5.1\" cy=\"13.1\" r=\"2.95\" stroke-dasharray=\"1.8 1.8\"/><circle cx=\"18.6\" cy=\"8.9\" r=\"3.6\"/><path d=\"M8.6 16.6c5.2 4 10.2 1.9 11.2-2.2M16.1 16.1l3.7-1.7 1.6 3.8\"/>","B3":"<path d=\"M2.5 18.5h7.2M3.5 16V9M6.2 16V5.5M8.9 16v-4\"/><path d=\"M11 12h3.5m-2-2 2 2-2 2\"/><circle cx=\"19.8\" cy=\"7.4\" r=\"1.8\"/><circle cx=\"17\" cy=\"13\" r=\"1.8\"/><circle cx=\"21\" cy=\"17.7\" r=\"1.8\"/><path d=\"m18.9 9-1 2.4m.2 3 1.8 2\"/>","C1":"<rect x=\"4.5\" y=\"8.5\" width=\"12\" height=\"8.5\" rx=\"1.2\"/><path d=\"m16.5 11 4.5-2.2v8L16.5 14.6M3 10a9 9 0 0 1 13.5-5.5M12.8 4.6l3.7-.1-1.1-3.2M19.8 18.2a9 9 0 0 1-10.8 3M12.6 20.2l-3.6 1 1.4 2\"/>","C2":"<path d=\"M8 3.5H3.5V8M16 3.5h4.5V8M20.5 16v4.5H16M8 20.5H3.5V16\"/><rect x=\"8.5\" y=\"8.5\" width=\"7\" height=\"7\" rx=\".8\"/><path d=\"M10 10.5h4M10 13h2.6\" stroke-width=\"1.25\"/>","C3":"<circle cx=\"10.1\" cy=\"9.9\" r=\"6.1\"/><path d=\"m14.5 14.4 6.2 6.2M7.4 9.9h5.4M10.1 7.2v5.4\"/>","D1":"<circle cx=\"12\" cy=\"12\" r=\"2.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"5.8\"/><path d=\"M12 2.5v2.7M12 18.8v2.7M2.5 12h2.7m13.6 0h2.7M5.4 5.4l1.7 1.7m9.8 9.8 1.7 1.7m0-13.2-1.7 1.7m-9.8 9.8-1.7 1.7\" stroke-width=\"1.35\"/>","D2":"<circle cx=\"7\" cy=\"4.5\" r=\"2\"/><path d=\"M7 7v7.3l-3.4 6.2M7 14.3l3.8 6.2M7.1 9.5 4 12.4m3.4-2.9 4 1.4 4.6-3.8\"/><circle cx=\"19.4\" cy=\"5.8\" r=\"2.1\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M16.2 2.9l-1.5-1M20 1.5l.2 1.1M22 4l1-1\" stroke-width=\"1.2\"/>","D3":"<path d=\"M3 17.5h4M9 17.5h3m1.5-1.4 4-5.7M13.9 10.8l3.6-.4.5 3.7\"/><rect x=\"16.4\" y=\"3\" width=\"5\" height=\"5\" rx=\"1\" fill=\"currentColor\" stroke=\"none\"/><path d=\"m4 7 2.1 2.2L4 11.4m3.8-4.4 2.1 2.2-2.1 2.2\" stroke-width=\"1.45\"/>","E1":"<path d=\"M4 19v-13M4 19h17\"/><rect x=\"7\" y=\"12\" width=\"3.5\" height=\"7\" rx=\".5\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"12\" y=\"8.5\" width=\"3.5\" height=\"10.5\" rx=\".5\" stroke-dasharray=\"1.6 1.6\"/><path d=\"M18 5.5h3.5M19.75 3.75v3.5\"/><path d=\"M7 3.5h6\" stroke-width=\"1.3\"/>","E2":"<rect x=\"9.2\" y=\"2.8\" width=\"5.6\" height=\"4.6\" rx=\".6\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M12 7.5v4.1M5 15v-3.4h14V15\"/><rect x=\"2.6\" y=\"15\" width=\"4.8\" height=\"5\" rx=\".7\"/><rect x=\"16.6\" y=\"15\" width=\"4.8\" height=\"5\" rx=\".7\" stroke-dasharray=\"1.8 1.6\"/>","E3":"<rect x=\"2.2\" y=\"4\" width=\"8.5\" height=\"16\" rx=\"2\"/><rect x=\"13.3\" y=\"4\" width=\"8.5\" height=\"16\" rx=\"2\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"6.45\" cy=\"8\" r=\"1.5\"/><circle cx=\"5\" cy=\"13\" r=\"1.35\"/><circle cx=\"8\" cy=\"16\" r=\"1.35\"/><circle cx=\"17.55\" cy=\"8\" r=\"1.5\"/><circle cx=\"16\" cy=\"13\" r=\"1.35\"/><circle cx=\"19.2\" cy=\"16\" r=\"1.35\"/></g>"};
function elementIcon(id){
 const glyph=ELEMENT_ICONS[id];if(!glyph)return "";
 return `<svg class="element-icon" data-icon="${esc(id)}" style="--icon-color:${dimBy(id).color}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${glyph}</svg>`;
}
const state={query:"",venue:"",min:years[0],max:years.at(-1),terms:new Set(),sort:"newest",view:"grid",page:1,metric:"share",period:"all",route:"explore"};
const pageSize=18;
let dialogOrigin=null,toastTimer,scrollTarget=false,animationsPaused=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function filterBase(){
 const q=state.query.trim().toLowerCase();
 return papers.filter(p=>(!q||[p.title,p.abstract,p.doi,p.venue,String(p.year),...p.elements.map(displayLabel),...dims.filter(d=>has(p,d.id)).map(d=>displayLabel(d.id))].join(" ").toLowerCase().includes(q))&&matchesVenue(p,state.venue)&&[...state.terms].every(id=>has(p,id)));
}
function filtered(){return filterBase().filter(p=>p.year>=state.min&&p.year<=state.max)}
function sortResults(arr){return arr.slice().sort((a,b)=>{switch(state.sort){case "oldest":return a.year-b.year||a.title.localeCompare(b.title);case "title":return a.title.localeCompare(b.title);case "elements":return b.elements.length-a.elements.length||b.year-a.year;case "original":return Number(a.id)-Number(b.id);default:return b.year-a.year||a.title.localeCompare(b.title)}})}
function toast(str){clearTimeout(toastTimer);$("toast").textContent=str;$("toast").hidden=false;toastTimer=setTimeout(()=>$("toast").hidden=true,2900)}
function setRange(min,max){state.min=min;state.max=max;state.page=1;syncFilters();renderExplore()}
function clearFilters(){Object.assign(state,{query:"",venue:"",min:years[0],max:years.at(-1),page:1});state.terms.clear();syncFilters();renderExplore()}
function setTerm(id,checked){if(checked)state.terms.add(id);else state.terms.delete(id);state.page=1;syncFilters();renderExplore()}
function toggleTerm(id){setTerm(id,!state.terms.has(id))}
function jumpToLibrary({terms=[],year=null,venue=""}={}){
 if($("paper-dialog").open)$("paper-dialog").close();
 Object.assign(state,{query:"",venue,min:year??years[0],max:year??years.at(-1),page:1});
 state.terms=new Set(terms);syncFilters();renderExplore();
 if(location.hash!=="#explore"){scrollTarget=true;location.hash="explore"}else{$("library-section").scrollIntoView({behavior:animationsPaused?"instant":"smooth"})}
}
function initFilters(){
 const yearOpts=years.map(y=>`<option value="${y}">${y}</option>`).join("");
 $("filters").innerHTML=`<div class="filter-heading"><h2>Filters</h2><button type="button" class="plain" id="reset-filters">Clear all</button></div>
 <div class="filter-block" style="border:0;margin-top:0;padding-top:0"><label class="filter-label" for="search">Find a paper</label><div class="search-wrap"><input id="search" type="search" placeholder="Title, abstract, DOI…" autocomplete="off"></div></div>
 <div class="filter-block"><label class="filter-label" for="venue">Publication venue</label><select id="venue"><option value="">All venues</option><option value="${esc(otherVenueKey)}">Others (${papers.filter(p=>matchesVenue(p,otherVenueKey)).length})</option>${[...new Set([...venues,...majorVenues])].sort((a,b)=>a.localeCompare(b)).map(v=>`<option value="${esc(v)}">${esc(v)} (${papers.filter(p=>p.venue===v).length})</option>`).join("")}</select></div>
 <div class="filter-block"><span class="filter-label">Publication years</span><div class="year-selects"><select id="year-min" aria-label="From publication year">${yearOpts}</select><span>–</span><select id="year-max" aria-label="To publication year">${yearOpts}</select></div></div>
 <div class="filter-block filter-taxonomy"><div class="filter-label">Animation taxonomy</div><div class="filter-subtitle">Papers must match every selected filter. Counts refer to the full corpus.</div><div class="filter-dim-groups">${dims.map(d=>`<div class="filter-dim" style="${theme(d)}"><div class="filter-dim-head"><span>${esc(displayLabel(d.id))}</span><button data-toggle-term="${d.id}" id="filter-${d.id}" type="button" aria-pressed="false">Select</button></div>${d.elements.map(e=>`<label class="filter-option"><input type="checkbox" data-element="${e.id}" id="filter-${e.id}"><span class="filter-element-label">${elementIcon(e.id)}<span>${esc(displayLabel(e.id))}</span></span><small class="option-count">${totals[e.id]}</small></label>`).join("")}</div>`).join("")}</div></div>`;
 listen($("search"),"input",e=>{state.query=e.target.value;state.page=1;renderExplore()});
 listen($("venue"),"change",e=>{state.venue=e.target.value;state.page=1;renderExplore()});
 listen($("year-min"),"change",e=>setRange(+e.target.value,Math.max(+e.target.value,state.max)));
 listen($("year-max"),"change",e=>setRange(Math.min(+e.target.value,state.min),+e.target.value));
 $("reset-filters").onclick=clearFilters;
 listen($("filters"),"change",ev=>{const el=ev.target;if(el.matches("input[type=checkbox][data-element]"))setTerm(el.dataset.element,el.checked)});
}
function syncFilters(){
 $("search").value=state.query;$("venue").value=state.venue;$("year-min").value=state.min;$("year-max").value=state.max;
 for(const d of dims){const b=$("filter-"+d.id);b.setAttribute("aria-pressed",state.terms.has(d.id));b.textContent=state.terms.has(d.id)?"Selected":"Select";for(const e of d.elements)$("filter-"+e.id).checked=state.terms.has(e.id)}
}
function initializeOverview(){
 const yearRange=years[0]+"–"+years.at(-1);
 $("hero-years").textContent=yearRange;
 $("footer-count").textContent=papers.length+" papers · "+dims.length+" dimensions · "+elements.length+" elements";
 $("cooccurrence-total").textContent="Full corpus · "+papers.length+" papers";
 $("all-period").textContent=yearRange;
 $("recent-period").textContent="2020–"+years.at(-1);
 $("fingerprint-legend").innerHTML=' <span class="legend-title">Element fingerprint:</span>'+dims.map(d=>`<span class="legend-dim" style="${theme(d)}"><i></i>${esc(displayLabel(d.id))}</span>`).join("")+'<span class="legend-explain">Filled icon = coded · pale icon = not coded · hover for element name.</span>';
 $("hero-stats").innerHTML=`<div class="hero-stat"><strong>${papers.length}</strong><span>Research papers</span></div><div class="hero-stat"><strong>${dims.length}</strong><span>Narrative dimensions</span></div><div class="hero-stat"><strong>${elements.length}</strong><span>Animation elements</span></div><div class="hero-stat"><strong class="range-value">${years[0]}–${years.at(-1)}</strong><span>Publication span</span></div>`;
 $("dimension-grid").innerHTML=dims.map(d=>`<button class="dimension-card" type="button" data-toggle-term="${d.id}" id="dimension-${d.id}" aria-pressed="false" style="${theme(d)}"><div class="dim-top"><canvas class="dimension-icon demo-canvas" data-demo="${d.id}1" data-small="1" aria-hidden="true"></canvas><div class="dim-count">${totals[d.id]}<small>papers</small></div></div><h3>${esc(displayLabel(d.id))}</h3><p>${esc(d.work)}</p><div class="dim-share-track"><span style="width:${totals[d.id]/papers.length*100}%"></span></div></button>`).join("");
}
function timeline(parent,ys,arr,selectYear=false){
 const m=Object.fromEntries(ys.map(y=>[y,arr.filter(p=>p.year===y).length]));
 const max=corpusAnnualMax;
 parent.innerHTML=`<div class="bar-container" style="--bars:${ys.length}">${ys.map(y=>`<button type="button" class="bar-column ${selectYear&&y>=state.min&&y<=state.max&&(state.min!==years[0]||state.max!==years.at(-1))?"active":""}" data-year="${y}" data-action="${selectYear?"filter-year":"jump-year"}" style="--timeline-ratio:${m[y]/max}" aria-label="${y}: ${m[y]} papers" title="${y}: ${m[y]} papers"><span class="bar-number">${m[y]}</span><span class="bar-fill"></span><span class="bar-year">${y}</span></button>`).join("")}</div>`;
}
function fingerprint(p){return `<div class="fingerprint" aria-label="${esc(p.elements.map(displayLabel).join(", "))}">${dims.map(d=>`<div class="finger-dim" style="${theme(d)}" title="${esc(displayLabel(d.id))}">${d.elements.map(e=>`<span class="finger-mark ${has(p,e.id)?"coded":""}" title="${esc(displayLabel(e.id)+(has(p,e.id)?" · coded":" · not coded"))}">${elementIcon(e.id)}</span>`).join("")}</div>`).join("")}</div>`}
function paperCard(p){return `<article class="paper-card" data-paper-card="${esc(p.id)}"><div class="paper-meta"><span class="paper-year">${p.year}</span><span class="bullet">·</span><span class="paper-venue" title="${esc(p.venue)}">${esc(p.venue)}</span></div><h3><button type="button" class="paper-title-button" data-paper="${esc(p.id)}">${esc(p.title)}</button></h3><p class="paper-excerpt">${esc(p.abstract)}</p><div class="paper-bottom">${fingerprint(p)}<span>${p.elements.length}/15 elements</span></div></article>`}
function renderExplore(){
 const base=filterBase(),arr=sortResults(base.filter(p=>p.year>=state.min&&p.year<=state.max));
 const pageCount=Math.max(1,Math.ceil(arr.length/pageSize));state.page=Math.min(state.page,pageCount);
 for(const d of dims){const b=$("dimension-"+d.id);b.classList.toggle("active",state.terms.has(d.id));b.setAttribute("aria-pressed",state.terms.has(d.id))}
 timeline($("timeline-chart"),years,base,true);
 $("timeline-meta").textContent=base.length===papers.length?"All corpus papers":base.length+" papers match non-year filters";
 $("clear-year").disabled=state.min===years[0]&&state.max===years.at(-1);
 const chips=[];
 if(state.query.trim())chips.push(["query","Search: "+state.query]);
 if(state.venue)chips.push(["venue",venueLabel(state.venue)]);
 if(state.min!==years[0]||state.max!==years.at(-1))chips.push(["range",state.min===state.max?String(state.min):state.min+"–"+state.max]);
 for(const id of state.terms)chips.push([id,displayLabel(id)]);
 $("active-filters").innerHTML=chips.map(([id,str])=>`<button class="filter-chip" type="button" data-remove="${esc(id)}" aria-label="Remove filter: ${esc(str)}">${ELEMENT_ICONS[id]?elementIcon(id):""}<span class="chip-label">${esc(str)}</span><span class="chip-remove">×</span></button>`).join("");
 const start=(state.page-1)*pageSize;
 $("results-count").innerHTML=`<strong>${arr.length}</strong> matching papers <span class="muted">/ ${papers.length} total</span>${arr.length>pageSize?` · ${start+1}–${Math.min(arr.length,start+pageSize)}`:""}`;
 $("paper-grid").classList.toggle("list",state.view==="list");
 $("paper-grid").innerHTML=arr.length?arr.slice(start,start+pageSize).map(paperCard).join(""):`<div class="empty-state"><h3>No matching papers</h3><p>Try removing a filter, changing the search, or widening the date range.</p><button class="outline-button" data-action="reset">Clear filters</button></div>`;
 $("pagination").innerHTML=pageCount>1?`<button data-page="${state.page-1}" ${state.page===1?"disabled":""}>Previous</button>${Array.from({length:pageCount},(_,i)=>`<button data-page="${i+1}" class="${state.page===i+1?"active":""}" ${state.page===i+1?'aria-current="page"':""}>${i+1}</button>`).join("")}<button data-page="${state.page+1}" ${state.page===pageCount?"disabled":""}>Next</button>`:"";
 $("export").disabled=!arr.length;
}
function exportCsv(){
 const arr=sortResults(filtered());const headers=["No.","Venues","Year","title","doi","abstract",...elements.map(e=>e.id+" "+e.name)];
 const quote=s=>'"'+String(s??"").replace(/"/g,'""')+'"';
 const lines=[headers,...arr.map(p=>[p.id,p.venue,p.year,p.title,p.doi,p.abstract,...elements.map(e=>has(p,e.id)?"1":"")])].map(row=>row.map(quote).join(",")).join("\r\n");
 const link=document.createElement("a");link.href=URL.createObjectURL(new Blob(["\ufeff",lines],{type:"text/csv;charset=utf-8"}));link.download="NarVis_Animation_Atlas_filtered.csv";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);toast("Exported "+arr.length+" matching papers.");
}
function showPaper(id){
 const p=byId.get(id);if(!p)return;dialogOrigin=document.activeElement;
 const doiUrl="https://doi.org/"+p.doi.split("/").map(encodeURIComponent).join("/");
 $("paper-detail").innerHTML=`<div class="detail-top"><div class="section-kicker">Paper record · Corpus ID ${esc(p.id)}</div><button class="close-button" data-action="close-detail" aria-label="Close paper details">×</button></div><div class="detail-body"><div class="paper-meta"><span class="paper-year">${p.year}</span><span>·</span><span>${esc(p.venue)}</span></div><h2 id="detail-title">${esc(p.title)}</h2><div class="detail-buttons"><a class="primary-button" href="${esc(doiUrl)}" target="_blank" rel="noopener noreferrer">Open paper via DOI</a><button class="outline-button" data-copy="${esc(p.doi)}">Copy DOI</button><button class="outline-button" data-copy="${esc(p.title+" ("+p.year+"). "+p.venue+". https://doi.org/"+p.doi)}">Copy reference</button></div><div class="detail-doi">${esc(p.doi)}</div><section class="detail-section"><h3>Abstract</h3><p>${esc(p.abstract)}</p></section><section class="detail-section"><h3>Coded taxonomy · ${p.elements.length} of 15 elements</h3><div class="detail-tax-grid">${dims.filter(d=>has(p,d.id)).map(d=>`<div class="detail-dim" style="${theme(d)}"><div class="detail-dim-title">${esc(displayLabel(d.id))}</div>${d.elements.filter(e=>has(p,e.id)).map(e=>`<button class="element-chip" data-jump-term="${e.id}">${elementIcon(e.id)}<span>${esc(displayLabel(e.id))}</span></button>`).join("")}</div>`).join("")}</div><p style="font-size:.79rem;margin-top:12px">Click an element to find other papers with the same coding. Classifications are from the supplied CSV, not inferred from the abstract.</p></section></div>`;
 $("paper-dialog").showModal();$("paper-dialog").scrollTop=0;
}
function renderTaxonomy(){
 $("taxonomy-content").innerHTML=dims.map(d=>`<section class="tax-section" style="${theme(d)}"><div class="tax-header"><div class="tax-dim-visual"><canvas class="dimension-icon demo-canvas" data-demo="${d.id}1" data-small="1" aria-hidden="true"></canvas></div><div><h2>${esc(displayLabel(d.id))}</h2><p>${esc(d.work)}</p></div><button class="outline-button" data-jump-term="${d.id}">Explore ${totals[d.id]} papers</button></div><div class="tax-elements">${d.elements.map((e,i)=>`<article class="element-card"><div class="demo-wrap"><canvas class="demo-canvas" data-demo="${e.id}" role="img" aria-label="Schematic illustration of ${esc(displayLabel(e.id))}"></canvas></div><div class="element-content"><span class="element-id">${esc(displayId(e.id))}</span><h3 class="icon-element-title">${elementIcon(e.id)}<span>${esc(e.name)}</span></h3><p>${esc(d.desc[i])}</p><div class="element-bottom"><span class="element-stat"><strong>${totals[e.id]}</strong> papers · ${Math.round(totals[e.id]/papers.length*100)}%</span><button class="plain" type="button" data-jump-term="${e.id}">Explore papers</button></div><div class="dim-share-track"><span style="width:${totals[e.id]/papers.length*100}%"></span></div></div></article>`).join("")}</div></section>`).join("");
}
function trendMetric(arr,id){const n=count(arr,id);return state.metric==="share"?(arr.length?n/arr.length*100:0):n}
function formatMetric(n){return state.metric==="share"?Math.round(n)+"%":String(n)}
// A single neutral scale derived from the atlas's warm paper and muted ink.
 // Taxonomy colors are reserved for the row and column labels, never magnitude.
const MATRIX_BASE=[248,247,243],MATRIX_HIGH=[147,155,144];
function matrixLuminance(rgb){
 return rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
}
function matrixColor(t){
 const v=Math.max(0,Math.min(1,t));
 return MATRIX_BASE.map((c,i)=>Math.round(c+(MATRIX_HIGH[i]-c)*v));
}
function matrixCellStyle(t){
 const v=Math.max(0,Math.min(1,t)),rgb=matrixColor(v);
 return `--matrix-value:${(v*100).toFixed(3)}%;--matrix-fill:rgb(${rgb.join(",")})`;
}
function matrixValue(value){return `<span class="matrix-number">${esc(value)}</span>`;}
function matrixLegend(container,max,share,diagonal=false){
 let legend=container.nextElementSibling;
 if(!legend||!legend.classList.contains("heat-legend")){
  legend=document.createElement("div");legend.className="heat-legend";
  container.insertAdjacentElement("afterend",legend);
 }
 const marks=[...new Set([0,Math.round(max*.25),Math.round(max*.5),Math.round(max*.75),max])];
 const stops=Array.from({length:9},(_,i)=>`rgb(${matrixColor(i/8).join(",")}) ${i/8*100}%`).join(",");
 legend.className="heat-legend matrix-legend matrix-color-legend";
 legend.innerHTML=`${diagonal?'<span class="matrix-diagonal-note">Diagonal: total papers per element.</span>':""}<div class="matrix-scale"><span class="matrix-scale-label">${share?"Annual share":"Paper count"}</span><div class="matrix-ramp"><div class="matrix-ramp-strip" style="background:linear-gradient(90deg,${stops})"></div><div class="matrix-ramp-ticks">${marks.map((v,i)=>`<span class="${i===0?"first":i===marks.length-1?"last":""}" style="left:${v/max*100}%">${v}${share?"%":""}</span>`).join("")}</div></div></div>`;
}
function matrixRowLabel(e){
 return `<th scope="row" class="row-label" style="${theme(dimBy(e.id))}"><button type="button" data-jump-term="${e.id}">${elementIcon(e.id)}<span>${esc(displayLabel(e.id))}</span></button></th>`;
}
// A single table keeps annual totals and venue counts on one shared year axis.
function renderVenueMatrix(ys){
 const container=$("venue-heatmap");
 const selectedTotal=ys.reduce((sum,y)=>sum+yearPapers[y].length,0);
 const volumeMax=Math.max(1,...ys.map(y=>yearPapers[y].length));
 const targetStep=Math.max(1,volumeMax/3);
 const magnitude=10**Math.floor(Math.log10(targetStep));
 const step=[1,2,5,10].map(n=>n*magnitude).find(n=>n>=targetStep);
 const axisMax=Math.ceil(volumeMax/step)*step;
 const ticks=Array.from({length:Math.round(axisMax/step)+1},(_,i)=>i*step);
 $("publication-period-summary").textContent=`${selectedTotal} papers · ${ys[0]}${ys.length>1?"–"+ys.at(-1):""}`;
 const counts=venueGroups.map(g=>Object.fromEntries(years.map(y=>[y,yearPapers[y].filter(p=>matchesVenue(p,g.key)).length])));
 const max=Math.max(1,...counts.flatMap(c=>Object.values(c)));
 container.innerHTML=`<table class="heatmap matrix-table venue-matrix publication-matrix" style="--matrix-cols:${ys.length}" aria-label="Annual publication counts and venue distribution"><colgroup><col class="matrix-label-col">${ys.map(()=>"<col>").join("")}</colgroup><thead><tr class="publication-bars"><td class="row-label publication-y-axis-cell"><div class="publication-axis"><span class="publication-axis-title">Papers per year</span><div class="publication-axis-track">${ticks.map(t=>`<span class="publication-axis-tick" style="bottom:${t/axisMax*100}%"><span>${t}</span></span>`).join("")}</div></div></td>${ys.map(y=>{
  const n=yearPapers[y].length;
  return `<td headers="venue-year-${y}"><button type="button" class="bar-column" style="--bar-ratio:${n/axisMax}" data-year="${y}" data-action="jump-year" aria-label="${y}: ${n} papers" title="${y}: ${n} papers"><span class="bar-number">${n}</span><span class="bar-fill"></span></button></td>`;
 }).join("")}</tr></thead><tbody>${venueGroups.map((g,i)=>`<tr class="${g.key===otherVenueKey?"venue-others":""}"><th id="venue-row-${i}" scope="row" class="row-label"><span class="venue-row-label" title="${g.key===otherVenueKey?"All venues other than TVCG, VIS, EuroVis, CHI, InfoVis and VAST":esc(g.label)}">${esc(g.label)}</span></th>${ys.map(y=>{
  const n=counts[i][y],title=`${g.label} · ${y}: ${n} ${n===1?"paper":"papers"}`;
  return `<td headers="venue-row-${i} venue-year-${y}">${n?`<button type="button" class="heatcell matrix-cell" style="${matrixCellStyle(n/max)}" data-jump-venue="${esc(g.key)}" data-jump-year="${y}" title="${esc(title)}" aria-label="${esc(title)}">${matrixValue(n)}</button>`:`<span class="matrix-cell venue-zero" style="${matrixCellStyle(0)}" title="${esc(title)}" aria-label="${esc(title)}">${matrixValue("0")}</span>`}</td>`;
 }).join("")}</tr>`).join("")}</tbody><tfoot><tr class="publication-year-row"><td class="row-label" aria-hidden="true"></td>${ys.map(y=>`<th id="venue-year-${y}" scope="col" class="matrix-year"><span>${y}</span></th>`).join("")}</tr></tfoot></table>`;
 matrixLegend(container,max,false);
}
function renderAnnualMatrix(ys){
 const share=state.metric==="share";
 const columns=[...ys,"Total"];
 const max=share?100:Math.max(1,...elements.map(e=>totals[e.id]));
 const container=$("heatmap");
 container.innerHTML=`<table class="heatmap matrix-table annual-matrix" style="--matrix-cols:${columns.length}"><colgroup><col class="matrix-label-col">${columns.map(()=>"<col>").join("")}</colgroup><thead><tr><th class="row-label" scope="col">Animation element</th>${columns.map(y=>{
  const isTotal=y==="Total",arr=isTotal?papers:yearPapers[y];
  return `<th scope="col" class="matrix-year${isTotal?" matrix-total":""}"><span>${y}</span><small title="${arr.length} papers ${isTotal?"in the full corpus":"published in "+y}">n=${arr.length}</small></th>`;
 }).join("")}</tr></thead><tbody>${elements.map((e,i)=>`<tr class="${i&&i%3===0?"matrix-row-start":""}">${matrixRowLabel(e)}${columns.map(y=>{
  const isTotal=y==="Total",arr=isTotal?papers:yearPapers[y],c=count(arr,e.id),value=trendMetric(arr,e.id);
  const unavailable=share&&!arr.length;
  const shown=unavailable?"—":formatMetric(value);
  const title=unavailable?`${displayLabel(e.id)} · ${y}: No papers in corpus`:`${displayLabel(e.id)} · ${isTotal?"Total (all years)":y}: ${c}/${arr.length} papers`;
  return `<td${isTotal?' class="matrix-total"':""}><button type="button" class="heatcell matrix-cell${unavailable?" matrix-unavailable":""}" style="${matrixCellStyle(value/max)}" data-jump-term="${e.id}"${isTotal?"":` data-jump-year="${y}"`} title="${esc(title)}" aria-label="${esc(title+", "+shown)}"${unavailable?" disabled":""}>${matrixValue(shown,unavailable)}</button></td>`;
 }).join("")}</tr>`).join("")}</tbody></table>`;
 matrixLegend(container,max,share);
}
function renderCooccurrenceMatrix(){
 const max=Math.max(1,...elements.map(e=>totals[e.id])),container=$("cooccurrence");
 container.innerHTML=`<table class="heatmap matrix-table cooccurrence-matrix" style="--matrix-cols:${elements.length}"><colgroup><col class="matrix-label-col">${elements.map(()=>"<col>").join("")}</colgroup><thead><tr><th class="row-label" scope="col">Animation element</th>${elements.map((e,j)=>`<th scope="col" class="icon-column matrix-icon-column ${j&&j%3===0?"matrix-col-start":""}" style="${theme(dimBy(e.id))}"><button type="button" class="matrix-icon-label" data-jump-term="${e.id}" aria-label="${esc(displayLabel(e.id))}" title="${esc(displayLabel(e.id))}">${elementIcon(e.id)}<span>${displayId(e.id)}</span></button></th>`).join("")}</tr></thead><tbody>${elements.map((e,i)=>`<tr class="${i&&i%3===0?"matrix-row-start":""}">${matrixRowLabel(e)}${elements.map((f,j)=>{
  const n=papers.filter(p=>has(p,e.id)&&has(p,f.id)).length,diagonal=i===j;
  const title=diagonal?`${displayLabel(e.id)}: ${n} papers`:`${displayLabel(e.id)} × ${displayLabel(f.id)}: ${n} papers`;
  return `<td class="${j&&j%3===0?"matrix-col-start":""}"><button type="button" class="heatcell matrix-cell${diagonal?" matrix-diagonal":""}" style="${matrixCellStyle(n/max)}" data-pair="${e.id},${f.id}" title="${esc(title)}" aria-label="${esc(title)}">${matrixValue(n)}</button></td>`;
 }).join("")}</tr>`).join("")}</tbody></table>`;
 matrixLegend(container,max,false,true);
}
// One annual observation per nonempty year; ordinary least squares.
function linearRegression(points){
 if(points.length<2)return null;
 const n=points.length,meanX=points.reduce((a,p)=>a+p.year,0)/n,meanY=points.reduce((a,p)=>a+p.value,0)/n;
 let xx=0,xy=0,yy=0;
 for(const p of points){const dx=p.year-meanX,dy=p.value-meanY;xx+=dx*dx;xy+=dx*dy;yy+=dy*dy;}
 if(xx===0)return null;
 const slope=xy/xx;
 const predict=year=>meanY+slope*(year-meanX);
 const sse=points.reduce((a,p)=>a+(p.value-predict(p.year))**2,0);
 return {slope,predict,r2:yy<1e-12?null:Math.max(0,Math.min(1,1-sse/yy))};
}
function countAxisMax(maxValue){
 return Math.max(4,Math.ceil(maxValue/4)*4);
}
function annualElementPoints(id,ys){
 return ys.filter(y=>yearPapers[y].length>0).map(year=>{
  const n=yearPapers[year].length,c=count(yearPapers[year],id);
  return {year,n,count:c,value:state.metric==="share"?100*c/n:c};
 });
}
function signedSlope(v){
 const rounded=Math.abs(v)<.005?0:v;
 return (rounded>0?"+":rounded<0?"−":"")+Math.abs(rounded).toFixed(2);
}
function regressionCard(e,ys,yMax,maxSample){
 const points=annualElementPoints(e.id,ys),fit=linearRegression(points);
 const d=dimBy(e.id),share=state.metric==="share",unit=share?"pp/year":"papers/year";
 const x0=37,x1=345,y0=13,y1=143;
 const first=ys[0],last=ys.at(-1);
 const x=year=>first===last?(x0+x1)/2:x0+(year-first)/(last-first)*(x1-x0);
 const y=value=>y1-value/yMax*(y1-y0),num=v=>v.toFixed(2);
 const id="regression-clip-"+e.id.replace(".", "-");
 const ticks=Array.from({length:5},(_,i)=>i*yMax/4).map(v=>Math.round(v*100)/100);
 const xYears=[...new Set(Array.from({length:Math.min(4,ys.length)},(_,i)=>ys[Math.round(i*(ys.length-1)/Math.max(1,Math.min(4,ys.length)-1))]))];
 const labelValue=v=>share?Math.round(v)+"%":Number(v.toFixed(1)).toString();
 const grid=ticks.map(v=>`<line x1="${x0}" x2="${x1}" y1="${num(y(v))}" y2="${num(y(v))}" class="${v===0?'regression-baseline':'regression-gridline'}"/><text x="${x0-7}" y="${num(y(v)+3.5)}" text-anchor="end" class="regression-axis">${labelValue(v)}</text>`).join("");
 const yearLabels=xYears.map(yr=>`<text x="${num(x(yr))}" y="163" text-anchor="${yr===first&&first!==last?'start':yr===last&&first!==last?'end':'middle'}" class="regression-axis">${yr}</text>`).join("");
 const fitLine=fit?`<line x1="${num(x(points[0].year))}" y1="${num(y(fit.predict(points[0].year)))}" x2="${num(x(points.at(-1).year))}" y2="${num(y(fit.predict(points.at(-1).year)))}" class="regression-fit" clip-path="url(#${id})"/>`:"";
 const dots=points.map(p=>{
  const actual=share?p.value.toFixed(1)+"%":p.value+" papers";
  const tip=`${displayLabel(e.id)} · ${p.year}: ${actual} (${p.count}/${p.n} corpus papers). Select to browse these papers.`;
  const cx=num(x(p.year)),cy=num(y(p.value)),r=(2.8+3.2*Math.sqrt(p.n/maxSample)).toFixed(2);
  return `<g class="regression-point" tabindex="0" role="button" data-regression-term="${e.id}" data-regression-year="${p.year}" aria-label="${esc(tip)}"><title>${esc(tip)}</title><circle cx="${cx}" cy="${cy}" r="8" class="regression-hit"/><circle cx="${cx}" cy="${cy}" r="${r}" class="regression-dot"/></g>`;
 }).join("");
 const slopeText=fit?signedSlope(fit.slope)+" "+unit:"Not enough years";
 const r2Text=fit&&fit.r2!==null?fit.r2.toFixed(2):"—";
 return `<article class="regression-card" data-regression-card="${e.id}" style="${theme(d)}"><header class="regression-card-heading"><h4><button class="regression-element-link" type="button" data-jump-term="${e.id}" title="Browse papers with ${esc(displayLabel(e.id))}">${elementIcon(e.id)}<span>${esc(displayLabel(e.id))}</span></button></h4><div class="regression-stats"><span class="regression-slope"><small>Slope</small><strong>${slopeText}</strong></span><span><small>R²</small><strong>${r2Text}</strong></span><span><small>Years</small><strong>${points.length}</strong></span></div></header><svg class="regression-svg" viewBox="0 0 360 174" aria-label="${esc(displayLabel(e.id))} annual ${share?'share':'count'} with linear regression" role="group"><defs><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}"/></clipPath></defs>${grid}${yearLabels}${fitLine}${dots}</svg></article>`;
}
function renderElementRegressions(ys){
 const maxSample=Math.max(1,...ys.map(y=>yearPapers[y].length));
 const yMax=state.metric==="share"?100:countAxisMax(maxSample);
 $("element-regressions").innerHTML=dims.map(d=>`<section class="regression-group" style="${theme(d)}"><h3><span class="regression-dimension-mark"></span>${esc(displayLabel(d.id))}</h3><div class="regression-grid">${d.elements.map(e=>regressionCard(e,ys,yMax,maxSample)).join("")}</div></section>`).join("");
}
function renderTrends(){
 const recent=years.filter(y=>y>=2020);
 const ys=state.period==="recent"&&recent.length?recent:years;
 $("metric-count").setAttribute("aria-pressed",state.metric==="count");$("metric-share").setAttribute("aria-pressed",state.metric==="share");$("all-period").setAttribute("aria-pressed",state.period==="all");$("recent-period").setAttribute("aria-pressed",state.period==="recent");
 $("trend-metric-label").textContent=state.metric==="share"?"Annual share (%) · percentage points per year":"Annual paper count · papers per year";
 const publicationScroll=$("venue-heatmap").scrollLeft;
 renderVenueMatrix(ys);
 $("venue-heatmap").scrollLeft=publicationScroll;
 renderElementRegressions(ys);
 renderAnnualMatrix(ys);
 renderCooccurrenceMatrix();
}
function handleRoute(){
 const hash=location.hash.slice(1).toLowerCase();state.route=["explore","taxonomy","trends","about"].includes(hash)?hash:"explore";
 for(const name of ["explore","taxonomy","trends","about"]){$(name).hidden=name!==state.route;const link=document.querySelector(`[data-nav="${name}"]`);link.classList.toggle("active",name===state.route);if(name===state.route)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current")}
 if(state.route==="trends")renderTrends();
 if(scrollTarget&&state.route==="explore"){scrollTarget=false;requestAnimationFrame(()=>$("library-section").scrollIntoView({behavior:animationsPaused?"instant":"smooth"}))}else window.scrollTo(0,0);
 requestAnimationFrame(()=>drawAll(performance.now()));
}
listen(document,"click",async ev=>{
 const point=ev.target.closest("[data-regression-term]");
 if(point){jumpToLibrary({terms:[point.dataset.regressionTerm],year:+point.dataset.regressionYear});return;}
 const b=ev.target.closest("button");
 if(b){
  if(b.dataset.toggleTerm){toggleTerm(b.dataset.toggleTerm);return}
  if(b.dataset.jumpVenue){jumpToLibrary({venue:b.dataset.jumpVenue,year:+b.dataset.jumpYear});return}
  if(b.dataset.jumpTerm){jumpToLibrary({terms:[b.dataset.jumpTerm],year:b.dataset.jumpYear?+b.dataset.jumpYear:null});return}
  if(b.dataset.pair){jumpToLibrary({terms:b.dataset.pair.split(",")});return}
  if(b.dataset.action==="filter-year"){const y=+b.dataset.year;if(state.min===y&&state.max===y)setRange(years[0],years.at(-1));else setRange(y,y);return}
  if(b.dataset.action==="jump-year"){jumpToLibrary({year:+b.dataset.year});return}
  if(b.dataset.remove){const id=b.dataset.remove;if(id==="query")state.query="";else if(id==="venue")state.venue="";else if(id==="range"){state.min=years[0];state.max=years.at(-1)}else state.terms.delete(id);state.page=1;syncFilters();renderExplore();return}
  if(b.dataset.page){state.page=+b.dataset.page;renderExplore();$("library-title").scrollIntoView({block:"start",behavior:animationsPaused?"instant":"smooth"});return}
  if(b.dataset.paper){showPaper(b.dataset.paper);return}
  if(b.dataset.action==="reset"){clearFilters();return}
  if(b.dataset.action==="browse-papers"){$("library-section").scrollIntoView({behavior:animationsPaused?"instant":"smooth"});return}
  if(b.dataset.action==="close-detail"){$("paper-dialog").close();return}
  if(b.dataset.copy){try{await navigator.clipboard.writeText(b.dataset.copy);toast("Copied to clipboard.")}catch{toast("Clipboard unavailable. You can select and copy the DOI or title.")}return}
 }
 const card=ev.target.closest("[data-paper-card]");if(card&&!ev.target.closest("a,button"))showPaper(card.dataset.paperCard);
});
listen(document,"keydown",ev=>{
 const p=ev.target.closest("[data-regression-term]");
 if(p&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();jumpToLibrary({terms:[p.dataset.regressionTerm],year:+p.dataset.regressionYear});}
});
listen($("paper-dialog"),"click",e=>{if(e.target===$("paper-dialog"))$("paper-dialog").close()});
listen($("paper-dialog"),"close",()=>{if(dialogOrigin?.isConnected)dialogOrigin.focus({preventScroll:true})});
$("sort").onchange=e=>{state.sort=e.target.value;state.page=1;renderExplore()};
for(const mode of ["grid","list"])$(""+mode+"-mode").onclick=()=>{state.view=mode;$("grid-mode").setAttribute("aria-pressed",mode==="grid");$("list-mode").setAttribute("aria-pressed",mode==="list");renderExplore()};
$("clear-year").onclick=()=>setRange(years[0],years.at(-1));
$("export").onclick=exportCsv;
for(const metric of ["count","share"])$("metric-"+metric).onclick=()=>{state.metric=metric;renderTrends()};
for(const period of ["all","recent"])$(period+"-period").onclick=()=>{state.period=period;renderTrends()};
listen(window,"hashchange",handleRoute);
/* Original, schematic teaching diagrams; no paper artwork is reproduced. */
function drawDiagram(canvas,time){
 const bounds=canvas.getBoundingClientRect();if(bounds.width<2||bounds.height<2)return;
 const ratio=Math.min(2,devicePixelRatio||1),w=Math.round(bounds.width*ratio),h=Math.round(bounds.height*ratio);
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const ctx=canvas.getContext("2d");if(!ctx)return;
 const d=dimBy(canvas.dataset.demo),id=canvas.dataset.demo,small=canvas.dataset.small==="1";
 const W=260,H=140,s=Math.min(w/W,h/H);
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);ctx.translate((w-W*s)/2,(h-H*s)/2);ctx.scale(s,s);
 const color=d.color, dark="#454d43",muted="#a4aaa0", light="#ffffff";
 const phase=animationsPaused?.66:((time/2900)%1),v=(1-Math.cos(phase*2*Math.PI))/2,step=Math.min(3,Math.floor(phase*4));
 function line(x1,y1,x2,y2,c=muted,width=1.5,dashed=false){ctx.save();ctx.beginPath();ctx.strokeStyle=c;ctx.lineWidth=width;ctx.lineCap="round";if(dashed)ctx.setLineDash([5,5]);ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore()}
 function rect(x,y,w,h,c,alpha=1){ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=c;ctx.fillRect(x,y,w,h);ctx.restore()}
 function dot(x,y,r,c,alpha=1){ctx.save();ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();ctx.restore()}
 function ring(x,y,r,c,width=1.8,alpha=1){ctx.save();ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke();ctx.restore()}
 function path(points,c,width=2,dash=false){ctx.save();ctx.beginPath();ctx.strokeStyle=c;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";if(dash)ctx.setLineDash([4,4]);points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.restore()}
 function text(t,x,y,c=muted,size=8){if(small)return;ctx.fillStyle=c;ctx.font=`600 ${size}px system-ui`;ctx.textAlign="left";ctx.fillText(t,x,y)}
 function axis(){line(28,113,238,113,muted);line(28,113,28,24,muted);[42,65,89].forEach(y=>line(28,y,238,y,"#a8ada04d",.9,true))}
 function arrow(x,y,x2,y2,c=color){line(x,y,x2,y2,c,2);const a=Math.atan2(y2-y,x2-x);line(x2,y2,x2-8*Math.cos(a-.5),y2-8*Math.sin(a-.5),c,2);line(x2,y2,x2-8*Math.cos(a+.5),y2-8*Math.sin(a+.5),c,2)}
 switch(id){
 case "A1":{
  axis();const vals=[[28,48,20,58],[47,25,42,61],[61,46,67,35],[31,72,50,80]],prior=vals[(step+3)%4],curr=vals[step];
  for(let i=0;i<4;i++){const bh=prior[i]+(curr[i]-prior[i])*Math.min(1,(phase*4-step)*2.5);rect(46+i*47,113-bh,25,bh,i===2?color:"#b8b3a8")}
  for(let i=0;i<4;i++)dot(84+i*30,130,i===step?3.5:2.4,i===step?color:muted);
  text("t"+(step+1),208,18,color,11);break
 }
 case "A2":{
  axis();const points=[];for(let i=0;i<10;i++)points.push([30+20*i,90-18*Math.sin(i*.85)-i*3+6*Math.sin(i*2.3)]);
  path(points.slice(0,6+step),color,3);const j=5+step;dot(points[j][0],points[j][1],4.4,color);ring(points[j][0],points[j][1],7+6*v,color,1.6,.8-v*.6);line(points[j][0],26,points[j][0],113,muted,1,true);text("new data",175,18,color,9);break
 }
 case "A3":{
  const pts=[[31,107],[57,85],[83,93],[115,60],[150,56],[176,31],[224,38]];
  path(pts,muted,2,true);const j=Math.min(5,Math.floor(phase*6)),f=phase*6-j,x=pts[j][0]+(pts[j+1][0]-pts[j][0])*f,y=pts[j][1]+(pts[j+1][1]-pts[j][1])*f;
  path([...pts.slice(0,j+1),[x,y]],color,3);for(const p of pts)dot(p[0],p[1],2.6,muted);dot(x,y,7,color);ring(x,y,12,color,1.5,.5);text("start",28,126);text("path",198,23,color);break
 }
 case "B1":{
  const xs=[38,73,108],ys=[48,76,100];ctx.save();ctx.globalAlpha=.45;for(let i=0;i<3;i++){dot(xs[i],ys[i],9,i===1?color:muted);line(xs[i],ys[i],150+i*31,98-i*26,muted,1,true)}ctx.restore();
  for(let i=0;i<3;i++){const x=xs[i]+(150+i*31-xs[i])*v,y=ys[i]+(98-i*26-ys[i])*v;dot(x,y,9,i===1?color:dark);if(i===1)ring(x,y,13,color,1.5,.8)}
  text("state A",29,22);text("state B",194,22);break
 }
 case "B2":{
  const xx=[51,94,137,180],heights=[26,60,42,75];axis();
  for(let i=0;i<4;i++){const th=heights[i],target=110-th,barW=26*(1-v);ctx.save();ctx.globalAlpha=1-v;rect(xx[i]-barW/2,target,barW,th,color);ctx.restore();dot(xx[i],target,5+3*v,color,v)}
  path(xx.map((x,i)=>[x,110-heights[i]]),color,2+v);text("bar → line",36,18,color,10);break
 }
 case "B3":{
  const angles=[0.1,1.6,3.2,4.7], lengths=[27,42,31,50];for(let i=0;i<4;i++){let fx=35+i*48,fy=104-lengths[i],tx=130+Math.cos(angles[i])*48,ty=70+Math.sin(angles[i])*43;let x=fx+(tx-fx)*v,y=fy+(ty-fy)*v;ctx.save();ctx.globalAlpha=1-v;rect(x-9,y,18,lengths[i],i===1?color:muted);ctx.restore();dot(x,y,6+v*9,i===1?color:dark,v)}
  text("representation A",25,17);text("representation B",160,17);break
 }
 case "C1":{
  const angle=.2+v*1.4,c=Math.cos(angle),s=Math.sin(angle);
  const project=(x,y,z)=>[130+(x*c-z*s)*.95,77+y+(x*s+z*c)*.37];
  const corners=[[-40,-27,-40],[40,-27,-40],[40,-27,40],[-40,-27,40],[-40,27,-40],[40,27,-40],[40,27,40],[-40,27,40]].map(p=>project(...p));
  [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([a,b])=>line(...corners[a],...corners[b],a<4?color:muted,2));
  corners.slice(0,4).forEach(p=>dot(...p,3.2,color));ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=2;ctx.arc(130,76,80,.5,2.1);ctx.stroke();text("viewing angle",90,135,color);break
 }
 case "C2":{
  for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=37+c*25,y=30+r*25;dot(x,y,5,(c===3&&r===1)?color:muted,(c===3&&r===1)?1:.65)}
  const x=112,y=55;ring(x,y,11+v*3,color,2);line(x+12,y-8,172,27,color,1.4);line(x+12,y+8,172,97,color,1.4);ctx.save();ctx.fillStyle="#ffffffa3";ctx.fillRect(172,27,63,70);ctx.strokeStyle=color;ctx.strokeRect(172,27,63,70);dot(203.5,62,12+6*v,color);ctx.restore();text("detail",186,117,color);break
 }
 case "C3":{
  const scale=1+v*1.6;ctx.save();ctx.beginPath();ctx.rect(31,15,198,108);ctx.clip();for(let r=0;r<5;r++)for(let c=0;c<8;c++){const x=130+(c*22-77)*scale,y=69+(r*19-38)*scale;dot(x,y,3.2*scale,(r===2&&c===4)?color:muted)}
  ctx.restore();ctx.strokeStyle=muted;ctx.strokeRect(31,15,198,108);line(32,126,228,126,muted);rect(32,124,45+100*v,4,color);text("overview",31,137);text("detail",199,137);break
 }
 case "D1":{
  axis();const vals=[36,58,29,79,43];for(let i=0;i<5;i++){const c=i===3?color:muted;rect(44+i*37,113-vals[i],23,vals[i],c,i===3?1:.45)}
  ring(166.5,34,9+v*7,color,2,.8-v*.54);text("focus",165,20,color);break
 }
 case "D2":{
  for(let i=0;i<4;i++){rect(136+i*23,107-[42,72,33,56][i],15,[42,72,33,56][i],i===1?color:muted,.85)}
  line(128,107,231,107,muted);dot(67,45,12,dark);line(67,57,67,88,dark,5);line(67,85,51,111,dark,4);line(67,85,82,111,dark,4);
  line(67,63,42,78,dark,4);line(67,64,100+12*v,65-16*v,dark,4);arrow(105+12*v,60-12*v,160,44,color);text("look here",148,19,color);break
 }
 case "D3":{
  for(let i=0;i<5;i++){const x=35+i*46;dot(x,65,12,i===3?color:muted,i===3?1:.65)}
  const x=35+138*v;arrow(x,26,x+18,26,color);line(x+18,33,x+18,44,color,2);ring(173,65,17+5*v,color,2,.8-v*.4);text("follow the cue",87,107,color);break
 }
 case "E1":{
  axis();for(let i=0;i<5;i++){const bh=[26,63,42,78,51][i];rect(43+i*38,113-bh,21,bh,color,i<=step+1?.9:.13)}
  if(step>0){line(28,23,28,113,color,2);text("value",30,17,color)}if(step>1)text("category",183,130,color);if(step===3){dot(211,19,4,color);text("series",218,22,color)}break
 }
 case "E2":{
  const nodes=[[130,18],[78,52],[182,52],[43,94],[98,94],[161,94],[216,94]];const edges=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];const level=step===0?1:step===1?3:7;
  for(const [a,b] of edges)line(...nodes[a],...nodes[b],b<level?color:"#c7c9bb",b<level?2:1,true);
  nodes.forEach((p,i)=>dot(...p,i===0?11:8,i<level?color:muted,i<level?1:.16));text("root",145,20,color);text("detail",200,121);break
 }
 case "E3":{
  for(let i=0;i<12;i++){const col=i%6,row=Math.floor(i/6),g=i%3,fx=33+col*38,fy=40+row*57,tx=56+g*73+(Math.floor(i/3)%2)*14,ty=49+Math.floor(Math.floor(i/3)/2)*36;dot(fx+(tx-fx)*v,fy+(ty-fy)*v,6.5,g===0?color:g===1?dark:muted)}
  for(let g=0;g<3;g++){ctx.save();ctx.globalAlpha=v*.75;ctx.strokeStyle=g===0?color:muted;ctx.lineWidth=1.6;ctx.setLineDash([4,3]);ctx.strokeRect(41+g*73,32,45,69);ctx.restore()}
  text("groups emerge",84,125,color);break
 }
 }
}
let lastFrame=0, frameId=0;
function drawAll(t){document.querySelectorAll(".demo-canvas").forEach(c=>{const r=c.getBoundingClientRect();if(r.bottom>=0&&r.top<=innerHeight&&r.width>0)drawDiagram(c,t)})}
function animationLoop(t){if(!animationsPaused&&t-lastFrame>80){drawAll(t);lastFrame=t}frameId=requestAnimationFrame(animationLoop)}
function syncMotion(){$("motion-toggle").setAttribute("aria-pressed",animationsPaused);$("motion-toggle").title=animationsPaused?"Resume illustrative animations":"Pause illustrative animations";$("motion-toggle").querySelector(".motion-label").textContent=animationsPaused?"Play animation":"Pause animation";$("motion-toggle").querySelector(".motion-symbol").textContent=animationsPaused?"▶":"Ⅱ"}
$("motion-toggle").onclick=()=>{animationsPaused=!animationsPaused;syncMotion();drawAll(performance.now())};
listen(window,"resize",()=>drawAll(performance.now()));
listen(window,"scroll",()=>{if(animationsPaused)drawAll(performance.now())},{passive:true});
initializeOverview();initFilters();syncFilters();renderTaxonomy();renderExplore();syncMotion();handleRoute();frameId=requestAnimationFrame(animationLoop);
return ()=>{controller.abort();cancelAnimationFrame(frameId);clearTimeout(toastTimer);if($("paper-dialog").open)$("paper-dialog").close();$("toast").hidden=true;};

}
const $=id=>document.getElementById(id);
let dispose=null;
function show(text,label,warning=""){
  const data=window.AtlasCSV.parseAtlas(text);
  if(dispose) dispose();
  $("main").hidden=false;
  $("atlas-footer").hidden=false;
  $("data-status").hidden=true;
  $("csv-source").textContent=label+" · "+data.papers.length+" papers · A1–E3";
  $("csv-error").textContent=warning;
  $("sort").value="newest";
  $("grid-mode").setAttribute("aria-pressed","true");
  $("list-mode").setAttribute("aria-pressed","false");
  dispose=mountAtlas(data);
}
function fail(e){
  $("main").hidden=true;$("atlas-footer").hidden=true;$("data-status").hidden=false;
  $("data-status-title").textContent="Paper library could not load (ABCDE edition)";
  $("data-status-message").textContent=e.message;
  $("data-actions").hidden=false;
}
async function importFile(file){
  if(!file)return;
  try {show(await file.text(),"Imported: "+file.name);}
  catch(e){if(dispose){$("csv-error").textContent="CSV was not loaded: "+e.message;}else fail(e);}
}
$("import-csv").onclick=()=>$("import-file").click();
$("import-file").onchange=e=>{importFile(e.target.files[0]);e.target.value="";};
$("csv-file").onchange=e=>{importFile(e.target.files[0]);e.target.value="";};
async function boot(){
  if(location.protocol!=="http:"&&location.protocol!=="https:"){
    fail(new Error("Open this atlas through localhost to load papers.csv automatically, or choose a CSV file below."));
    return;
  }
  $("data-status-title").textContent="Loading paper library…";
  $("data-status-message").textContent="Reading the current papers.csv file.";
  $("data-actions").hidden=true;
  try{
    const response=await fetch("papers.csv",{cache:"no-store"});
    if(!response.ok)throw new Error("papers.csv returned HTTP "+response.status+". Make sure the CSV is in the same folder as index.html.");
    show(await response.text(),"Current papers.csv");
  }catch(e){
    if(dispose){$("csv-error").textContent="CSV was not loaded: "+e.message;}
    else fail(e);
  }
}
$("retry-data").onclick=boot;
boot();
})();

