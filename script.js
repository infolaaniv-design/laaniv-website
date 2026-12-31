const names={HK01:"ORIENTRA",HK02:"TRELLION",HK03:"COMPASSA",HK04:"MONTARA",HK05:"CYPRESSA",HK06:"PETALUNE",HK07:"HOOKRAN",HK08:"SPANDREL",HK09:"MEANDRIX",HK10:"SHIELDA",HK11:"ASTRION",HK12:"MIHRAVA",HK13:"GRANATA",HK14:"TERRAZEN",HK15:"KITEORA",HK16:"GATEVYN",HK17:"STELLARA",HK18:"AVIORA",HK19:"DIAMORA",HK20:"MOSSARA",HK21:"VINESTRA",HK22:"ROSETTAQ",HK23:"SOLARIN",HK24:"NOMADEN",HK25:"HEXAVIA"};
const groups=[["Hand-Knotted","HK"],["Hand-Tufted","HT"],["Flatweave & Kilim","FW"]];
const products=groups.flatMap(([collection,prefix])=>Array.from({length:25},(_,i)=>{let code=prefix+String(i+1).padStart(2,"0");return{code,collection,title:names[code]||`${collection} Design ${String(i+1).padStart(2,"0")}`}}));
const grid=document.getElementById("grid"),modal=document.getElementById("modal");
const imageBase="assets/products_upload/";
function loadImage(img,code,num){const extensions=["png","webp","jpg","jpeg"];let i=0;function attempt(){if(i>=extensions.length){img.style.display="none";return}img.src=`${imageBase}${code}-${num}.${extensions[i++]}`}img.onerror=attempt;attempt()}
function render(filter="All",query=""){let list=products.filter(p=>(filter==="All"||p.collection===filter)&&(`${p.code} ${p.title} ${p.collection}`).toLowerCase().includes(query.toLowerCase()));grid.innerHTML=list.map(p=>`<article class="card" data-code="${p.code}" tabindex="0"><div class="visual"><img data-product="${p.code}" alt="${p.code} ${p.title}" loading="lazy"><div class="placeholder">${p.code}</div><span class="tag">${p.collection}</span></div><div class="cardmeta"><div><h3>${p.title}</h3><p>${p.code} · VIEW DESIGN</p></div><b>↗</b></div></article>`).join("")||"<p>No matching designs. Try another search.</p>";grid.querySelectorAll("img[data-product]").forEach(img=>loadImage(img,img.dataset.product,1));grid.querySelectorAll(".card").forEach(c=>{c.onclick=()=>openProduct(c.dataset.code);c.onkeydown=e=>{if(e.key==="Enter")openProduct(c.dataset.code)}})}
let currentGalleryCode="",currentGalleryIndex=0;
function showGalleryImage(index){
  currentGalleryIndex=(index+2)%2;
  const code=currentGalleryCode;
  const first=document.getElementById("detailimg1"),second=document.getElementById("detailimg2");
  const active=currentGalleryIndex===0?first:second;
  const inactive=currentGalleryIndex===0?second:first;
  active.style.display="block";inactive.style.display="none";
  active.classList.add("gallery-active");inactive.classList.remove("gallery-active");
  document.getElementById("galleryCount").textContent=`${currentGalleryIndex+1} / 2`;
  active.alt=`${code} product image ${currentGalleryIndex+1}`;
}
function openProduct(code){
  const p=products.find(x=>x.code===code);
  document.getElementById("detailcat").textContent=p.collection;
  document.getElementById("detailtitle").textContent=p.title;
  document.getElementById("detaildesc").textContent="A considered Laaniv design. Contact us for detailed specifications, dimensions, availability and custom requirements.";
  document.getElementById("detailcode").textContent="DESIGN CODE / "+code;
  currentGalleryCode=code;
  loadImage(document.getElementById("detailimg1"),code,1);
  loadImage(document.getElementById("detailimg2"),code,2);
  showGalleryImage(0);
  const msg=encodeURIComponent(`Hello Laaniv, I would like to enquire about ${code} – ${p.title}.`);
  document.getElementById("detailwa").href=`https://wa.me/9180902306055?text=${msg}`;
  document.getElementById("requirementDesign").textContent=`${code} · ${p.title}`;
  document.getElementById("requirementCollection").textContent=p.collection;
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}
const requirementModal=document.getElementById("requirementModal");
const detailwa=document.getElementById("detailwa");
detailwa.addEventListener("click",e=>{
  e.preventDefault();
  requirementModal.classList.add("open");
  requirementModal.setAttribute("aria-hidden","false");
});
document.querySelectorAll("[data-requirement-close]").forEach(el=>el.addEventListener("click",()=>{
  requirementModal.classList.remove("open");
  requirementModal.setAttribute("aria-hidden","true");
}));
document.getElementById("basicEnquiry").addEventListener("click",()=>{
  const p=products.find(x=>x.code===currentGalleryCode);
  const msg=encodeURIComponent(`Hello Laaniv, I would like to enquire about ${currentGalleryCode} – ${p.title}.`);
  window.open(`https://wa.me/9180902306055?text=${msg}`,"_blank","noopener");
});
document.getElementById("requirementForm").addEventListener("submit",e=>{
  e.preventDefault();
  const p=products.find(x=>x.code===currentGalleryCode);
  const d=new FormData(e.currentTarget);
  const lines=[
    "Hello Laaniv, I would like to enquire about the following rug:",
    `Design: ${currentGalleryCode} – ${p.title}`,
    `Collection: ${p.collection}`,
    `Requirement type: ${d.get("requirementType")}`,
    `Required size: ${d.get("size")}`,
    `Quantity: ${d.get("quantity")}`,
    `Preferred construction: ${d.get("construction") || "Need guidance"}`,
    `Delivery location: ${d.get("location")}`,
    d.get("notes") ? `Additional requirements: ${d.get("notes")}` : ""
  ].filter(Boolean);
  window.open(`https://wa.me/9180902306055?text=${encodeURIComponent(lines.join("\n"))}`,"_blank","noopener");
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && requirementModal.classList.contains("open")){
    requirementModal.classList.remove("open");
    requirementModal.setAttribute("aria-hidden","true");
  }
});
document.getElementById("galleryPrev").addEventListener("click",()=>showGalleryImage(currentGalleryIndex-1));
document.getElementById("galleryNext").addEventListener("click",()=>showGalleryImage(currentGalleryIndex+1));
document.getElementById("detailimg1").addEventListener("click",()=>showGalleryImage(currentGalleryIndex+1));
document.getElementById("detailimg2").addEventListener("click",()=>showGalleryImage(currentGalleryIndex+1));
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter,document.getElementById("search").value)});
document.querySelectorAll("[data-jump-filter]").forEach(a=>a.onclick=()=>{let f=a.dataset.jumpFilter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x.dataset.filter===f));render(f)});
document.getElementById("search").addEventListener("input",e=>{let active=document.querySelector("[data-filter].active");render(active?active.dataset.filter:"All",e.target.value)});
document.querySelectorAll("[data-close]").forEach(x=>x.onclick=closeModal);function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.getElementById("menu").onclick=()=>document.getElementById("nav").classList.toggle("open");document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>document.getElementById("nav").classList.remove("open"));
document.getElementById("year").textContent=new Date().getFullYear();render();

const specFields={
"Hand-Knotted":{
hint:"Individual pile knots tied around the warp foundation. Density and knot type should be confirmed against design complexity and the selected loom.",
fields:[
["Pile fibre","select","pile_fibre",["100% wool","Wool & silk blend","Wool & viscose blend","100% silk","Other / specify"]],
["Knot type","select","knot_type",["Persian / Senneh (asymmetric)","Turkish / Ghiordes (symmetric)","Other / manufacturer recommendation"]],
["Knot density","select","knot_density",["40–60 KPSI (coarser / bold design)","60–100 KPSI (medium detail)","100–150 KPSI (fine detail)","150+ KPSI (very fine detail)","Specify with manufacturer"]],
["Pile height (mm)","select","pile_height",["5–7 mm","8–10 mm","10–12 mm","13–16 mm","Custom / advise"]],
["Warp material","select","warp",["Cotton","Wool","Silk","Other / specify"]],
["Weft material","select","weft",["Cotton","Wool","Cotton / wool blend","Other / specify"]],
["Foundation / backing","select","foundation",["Traditional woven foundation","Cotton foundation","As advised by manufacturer"]],
["Pile finish","select","pile_finish",["Cut pile","Carved / sculpted","Hand-clipped level pile","Other"]],
["Fringe / ends","select","fringe",["Warp fringe (integral)","Knotted fringe","Bound / turned ends","No fringe"]],
["Dyeing preference","select","dyeing",["AZO-free synthetic dyes","Natural dyes","Open to recommendation"]]
]},
"Hand-Tufted":{
hint:"Tufted yarn is inserted into a primary cloth and secured with a bonding system and backing. Backing and adhesive details are important for indoor air quality and long-term stability.",
fields:[
["Face fibre","select","pile_fibre",["100% New Zealand wool","Indian wool","Wool blend","Viscose / art silk","Cotton","Polyester / other synthetic","Custom blend"]],
["Pile style","select","pile_style",["Cut pile","Loop pile","Cut-and-loop","High-low / sculpted","Combination"]],
["Pile height (mm)","select","pile_height",["6–8 mm","8–10 mm","10–12 mm","13–16 mm","17–20 mm","Custom / advise"]],
["Pile weight / density","select","pile_weight",["2,000–2,500 GSM","2,500–3,000 GSM","3,000–3,500 GSM","3,500–4,500 GSM","4,500+ GSM","Manufacturer to recommend"]],
["Tufting gauge","select","gauge",["1/8 inch","5/32 inch","1/10 inch","Manufacturer to recommend"]],
["Primary backing","select","primary_backing",["Cotton canvas","Poly-cotton woven cloth","Other / specify"]],
["Tuft-locking adhesive","select","adhesive",["Natural rubber latex","Synthetic latex","Low-VOC adhesive (specify)","Manufacturer to recommend"]],
["Secondary backing","select","secondary_backing",["Cotton cloth","Leno / scrim backing","Jute backing","Felt backing","No secondary backing / discuss"]],
["Surface finish","select","surface_finish",["Sheared / level","Hand-carved","Bevelled carving","Brushed / textured"]],
["Edge finish","select","edge_finish",["Whipped / serged","Cotton tape binding","Folded and stitched","Other"]]
]},
"Flatweave / Kilim":{
hint:"A flatweave is formed by interlacing warp and weft yarns, with no raised pile. Confirm weave structure, selvedges and end finish; reversibility depends on the chosen weave and finishing.",
fields:[
["Face fibre","select","face_fibre",["100% wool","Cotton","Wool & cotton blend","Jute","Wool & jute blend","Other / specify"]],
["Warp fibre","select","warp",["Cotton","Wool","Jute","Other / specify"]],
["Weft fibre","select","weft",["Wool","Cotton","Wool & cotton blend","Jute","Other / specify"]],
["Weave structure","select","weave_structure",["Dhurrie / plain weave","Kilim / slit tapestry weave","Interlocked tapestry weave","Soumak / wrapped weft","Herringbone","Other / advise"]],
["Weave density","select","weave_density",["Open / lightweight","Medium / balanced","Tight / dense","Specify ends & picks with maker"]],
["Yarn count / thickness","text","yarn_count","e.g. 2-ply wool, cotton count or yarn reference"],
["Pile height","select","pile_height",["Flat / no pile","Textured / raised weave (specify)"]],
["Reversibility","select","reversible",["Reversible both sides","Single-sided / backed","To be confirmed by weave design"]],
["Selvedge / side edge","select","selvedge",["Woven selvedge","Hand-bound edge","Stitched / reinforced edge","Other"]],
["Ends / fringe","select","ends",["Knotted fringe","Tassel fringe","Turned and hemmed","Bound ends","No fringe"]]
]}
};
function makeField([label,type,name,opts]){let wrap=document.createElement("label");wrap.textContent=label;let el;if(type==="select"){el=document.createElement("select");el.name=name;el.innerHTML='<option value="">Choose option</option>'+opts.map(x=>`<option>${x}</option>`).join("")}else{el=document.createElement("input");el.type=type;el.name=name;el.placeholder=opts}wrap.appendChild(el);return wrap}
function updateConstruction(){let selected=document.querySelector('input[name="construction"]:checked');let block=document.getElementById("constructionFields"),target=document.getElementById("dynamicFields");target.innerHTML="";if(!selected){block.classList.add("hidden");return}let spec=specFields[selected.value];block.classList.remove("hidden");document.getElementById("constructionHint").textContent=spec.hint;spec.fields.forEach(f=>target.appendChild(makeField(f)));block.scrollIntoView({behavior:"smooth",block:"nearest"})}
document.querySelectorAll('input[name="construction"]').forEach(x=>x.addEventListener("change",updateConstruction));
function formObject(form){return Object.fromEntries(new FormData(form).entries())}
function formatBrief(data,title){let lines=[`LAANIV — ${title}`,""];for(const [k,v] of Object.entries(data)){if(v&&k!=="consent")lines.push(`${k.replaceAll("_"," ").replace(/\b\w/g,c=>c.toUpperCase())}: ${v}`)}return lines.join("\n")}
document.getElementById("bespokeForm").addEventListener("submit",e=>{e.preventDefault();let data=formObject(e.currentTarget);let brief=formatBrief(data,"BESPOKE RUG REQUEST");let file=document.getElementById("referenceFile").files[0];if(file)brief+=`\n\nReference file selected: ${file.name}\n(I will attach this file separately.)`;let url=`https://wa.me/9180902306055?text=${encodeURIComponent(brief)}`;document.getElementById("bespokeStatus").textContent="Your bespoke brief is ready. WhatsApp will open in a new tab; review the message and press Send. Attach your reference file separately if selected.";window.open(url,"_blank","noopener");});
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();let d=formObject(e.currentTarget);let msg=formatBrief(d,"GENERAL ENQUIRY");let url=`https://wa.me/9180902306055?text=${encodeURIComponent(msg)}`;window.open(url,"_blank","noopener");document.getElementById("contactStatus").textContent="Your enquiry is prepared in WhatsApp. Review it and press Send to contact Laaniv.";});


// Compact Discover menu: works with mouse, keyboard and touch.
const discoverTrigger=document.querySelector(".nav-drop-trigger");
const discoverDropdown=document.querySelector(".nav-dropdown");
if(discoverTrigger&&discoverDropdown){
  discoverTrigger.addEventListener("click",()=>{
    const open=discoverDropdown.classList.toggle("open");
    discoverTrigger.setAttribute("aria-expanded",String(open));
  });
  document.addEventListener("click",e=>{
    if(!discoverDropdown.contains(e.target)){
      discoverDropdown.classList.remove("open");
      discoverTrigger.setAttribute("aria-expanded","false");
    }
  });
  discoverDropdown.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    discoverDropdown.classList.remove("open");
    discoverTrigger.setAttribute("aria-expanded","false");
  }));
}

// Full-size image viewer for process, project and journal images.
const lightbox=document.getElementById("imageLightbox");
const lightboxImage=document.getElementById("lightboxImage");
const lightboxCaption=document.getElementById("lightboxCaption");
let zoomImages=[],zoomIndex=0;
function openLightbox(img){
  const scope=img.closest(".craftsmanship-section,.projects-section,.journal-section");
  zoomImages=Array.from((scope||document).querySelectorAll(".craft-process img,.project-card img,.journal-card img")).filter(x=>x.complete&&x.naturalWidth>0);
  zoomIndex=Math.max(0,zoomImages.indexOf(img));
  showZoomImage();
  lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");
  document.body.classList.add("lightbox-open");
}
function showZoomImage(){
  const img=zoomImages[zoomIndex];if(!img)return;
  lightboxImage.src=img.currentSrc||img.src;
  lightboxImage.alt=img.alt||"Laaniv image";
  lightboxCaption.textContent=img.alt||"";
}
function closeLightbox(){
  lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");
  document.body.classList.remove("lightbox-open");
}
document.querySelectorAll(".image-zoom img,.project-card img,.journal-card img").forEach(img=>{
  img.addEventListener("click",()=>openLightbox(img));
  img.addEventListener("keydown",e=>{if(e.key==="Enter")openLightbox(img)});
});
document.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
document.querySelector(".lightbox-prev").addEventListener("click",()=>{zoomIndex=(zoomIndex+zoomImages.length-1)%zoomImages.length;showZoomImage()});
document.querySelector(".lightbox-next").addEventListener("click",()=>{zoomIndex=(zoomIndex+1)%zoomImages.length;showZoomImage()});
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener("keydown",e=>{
  if(!lightbox.classList.contains("open"))return;
  if(e.key==="Escape")closeLightbox();
  if(e.key==="ArrowLeft"){zoomIndex=(zoomIndex+zoomImages.length-1)%zoomImages.length;showZoomImage()}
  if(e.key==="ArrowRight"){zoomIndex=(zoomIndex+1)%zoomImages.length;showZoomImage()}
});
