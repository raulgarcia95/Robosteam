const curriculum = {
  "1r": { cycle: "Cicle inicial", title: "Programació analògica, Bee-Bot i Blue-Bot", intro: "Conceptes espacials, planificació de seqüències, càlcul, lectoescriptura i coneixement de l’entorn.", tools: "Bee-Bot · Blue-Bot · ScratchJr", terms: [
    {tool:"Bee-Bot", sessions:["Numeració 1–10","Sentits","Calendari","Sumes i restes","Lectoescriptura: noms"]},
    {tool:"Bee-Bot", sessions:["Oficis","Plantes","Estacions","Educació viària","Lectoescriptura","Geometria"]},
    {tool:"Blue-Bot", sessions:["Plantes","Estacions","Sumes i restes 2","Monedes","Descomposició","Lectoescriptura"]}
  ]},
  "2n": { cycle: "Cicle inicial", title: "Bee-Bot, Blue-Bot i iniciació a ScratchJr", intro: "Consolidació de la programació, la numeració, la resolució de problemes i la creació de material digital.", tools: "Bee-Bot · Blue-Bot · ScratchJr", terms: [
    {tool:"Bee-Bot", sessions:["Numeració 0–100","Sumes i restes 2","Lectoescriptura","Endevinalles","Geometria"]},
    {tool:"Blue-Bot", sessions:["Numeració 0–100","Sumes i restes 2","Lectoescriptura","Endevinalles","Geometria","Numeració 0–100"]},
    {tool:"ScratchJr", sessions:["Numeració 2","Reciclatge","Lectoescriptura 2","Projecte a proposta de la tutoria","Sumes i restes 3"]}
  ]},
  "3r": { cycle: "Cicle mitjà", title: "Programació per blocs, Makey Makey i robots", intro: "Algoritmes, bucles, condicionals, circuits bàsics, materials conductors, engranatges i motors.", tools: "Code.org · Makey Makey · Robotis", terms: [
    {tool:"Code.org", sessions:["Concepte de robòtica i alta a Code.org","Mòdul 2: laberint i bucles","Laberint bucles i Abella Bucles","Depuració de codi i condicionals","Activitat final: Flappy Bird"]},
    {tool:"Makey Makey", sessions:["Introducció a Makey Makey","Organització i planificació de l’invent","Construcció i inici de la programació amb Scratch","Finalització del robot i mural explicatiu","Mostra de robòtica als grups"]},
    {tool:"Robotis", sessions:["Presentació Robotis i mostra de robots","Robot 1: pollet","Robot 2: gos","Robot 3: escarabat","Robot 4: R+m Design · creació lliure"]}
  ]},
  "4t": { cycle: "Cicle mitjà", title: "LEGO, efectes papallona i RoboReptes", intro: "Mecanismes, sensors, prototips, causa-efecte, depuració i resolució cooperativa de missions.", tools: "LEGO Essential · materials maker · RoboReptes", terms: [
    {tool:"LEGO Essential", sessions:["Introducció a LEGO Essentials","Repte 1: la màquina del bon dia","Repte 2: petit gran assistent","Repte 3: el modern parc d’atraccions","Combat de sumo robòtic"]},
    {tool:"Efecte papallona", sessions:["Els efectes papallona","The Incredible Toon Machine","The Incredible Toon Machine","Disseny del nostre efecte papallona","Construcció de l’efecte"]},
    {tool:"RoboReptes", sessions:["Missió a Mart","Perill al laboratori","Aventura submarina","Rescat a la neu","Crea el teu propi RoboRepte"]}
  ]},
  "5è": { cycle: "Cicle superior", title: "Scratch, realitat virtual, drons i narrativa interactiva", intro: "Llenguatges per blocs, realitat virtual, desplaçament 360°, coordenades, angles i narrativa hipertextual.", tools: "Scratch · CoSpaces · dron · Genially", terms: [
    {tool:"Scratch", sessions:["Alta d’usuari i primer contacte","Flashcards: tres activitats mínim","Seqüència, condicional i loop","Projecte Noves Flashcards","Finalització i presentació"]},
    {tool:"CoSpaces + dron", sessions:["Introducció a CoSpaces i plantejament del món virtual","Creació del món virtual","Programació 2 / vol de dron 1","Programació 3 / vol de dron 2","Visualització amb ulleres 3D"]},
    {tool:"Genially", sessions:["Guió de la història interactiva","Creació d’imatges, pàgines i textos","Introducció a Genially i inici de programació","Programació a Genially","Finalització, depuració i presentació"]}
  ]},
  "6è": { cycle: "Cicle superior", title: "LEGO SPIKE, micro:bit i fabricació digital", intro: "Programació avançada, sensors i actuadors, variables, dades, prototipatge i disseny tridimensional.", tools: "LEGO SPIKE Prime · micro:bit · Tinkercad", terms: [
    {tool:"LEGO SPIKE Prime", sessions:["Introducció i mostra de material","Repte 1: Break Dance","Repte 2: entrenador personal","Repte 3: superneteja","Repte 4: història sonora"]},
    {tool:"micro:bit", sessions:["Presentació i tutorials inicials","Màquina de relaxació / joc de velocitat","Mesurem el so / comptador de passos","Termòmetre / detector de llum","Repte final: creació pròpia"]},
    {tool:"Tinkercad + impressió 3D", sessions:["Introducció al disseny i la impressió 3D","Formes bàsiques i avançades: una casa","Creació d’un dau","Creació de peces d’escacs","Creació lliure i possible impressió"]}
  ]}
};

const materials = [
  {name:"Bee-Bot", cycle:"Inicial", courses:"1r · 2n", color:"#f5b82e", text:"Programació analògica i digital, orientació espacial, seqüències i càlcul."},
  {name:"Blue-Bot", cycle:"Inicial", courses:"1r · 2n", color:"#55b8e8", text:"Programació des de tauleta, planificació, comprovació i depuració de recorreguts."},
  {name:"ScratchJr", cycle:"Inicial", courses:"2n", color:"#f3a63b", text:"Històries interactives i iniciació visual a la programació per blocs."},
  {name:"Code.org", cycle:"Mitjà", courses:"3r", color:"#78c6ba", text:"Algoritmes, laberints, bucles, condicionals i primers videojocs."},
  {name:"Makey Makey", cycle:"Mitjà", courses:"3r", color:"#e94d51", text:"Circuits, conductors, disseny d’invents i interacció amb Scratch."},
  {name:"Robotis", cycle:"Mitjà", courses:"3r", color:"#8bb7e8", text:"Construcció d’animals robòtics, engranatges, motors i transformació del moviment."},
  {name:"LEGO Education", cycle:"Mitjà", courses:"4t", color:"#ed4937", text:"Màquines, assistents, parcs d’atraccions, sensors i sumo robòtic."},
  {name:"RoboReptes", cycle:"Mitjà", courses:"4t", color:"#9ed36a", text:"Missions narratives per aplicar programació, càlcul, estratègia i cooperació."},
  {name:"Scratch", cycle:"Superior", courses:"5è", color:"#f5a33b", text:"Seqüències, condicionals, loops, variables i projectes interactius."},
  {name:"CoSpaces", cycle:"Superior", courses:"5è", color:"#9a75d2", text:"Creació i programació d’entorns virtuals immersius en tres dimensions."},
  {name:"Dron Tello", cycle:"Superior", courses:"5è", color:"#b8d3e8", text:"Planificació de rutes, distàncies, alçades, angles i vol programat."},
  {name:"Genially", cycle:"Superior", courses:"5è", color:"#db5b9c", text:"Narrativa hipertextual, producció visual i programació d’interaccions."},
  {name:"LEGO SPIKE", cycle:"Superior", courses:"6è", color:"#e84b43", text:"Models funcionals, motors, sensors i reptes de construcció creativa."},
  {name:"micro:bit", cycle:"Superior", courses:"6è", color:"#62d1c7", text:"Entrades, sortides, sensors, actuadors, variables i reptes propis."},
  {name:"Tinkercad", cycle:"Superior", courses:"6è", color:"#5ba6de", text:"Modelatge 3D, geometria espacial i preparació de peces per imprimir."},
  {name:"Impressió 3D", cycle:"Superior", courses:"6è", color:"#ef7138", text:"Del disseny digital a la fabricació d’objectes útils i prototips."}
];

let selectedCourse = "1r";
const courseTabs = document.querySelector("#course-tabs");
const courseIntro = document.querySelector("#course-intro");
const termColumns = document.querySelector("#term-columns");
const detailDialog = document.querySelector("#detail-dialog");
const dialogContent = document.querySelector("#dialog-content");

function renderCourse(){
  courseTabs.innerHTML = Object.keys(curriculum).map(course => `<button class="course-tab ${course===selectedCourse?"active":""}" data-course="${course}" role="tab" aria-selected="${course===selectedCourse}"><b>${course}</b><small>${curriculum[course].cycle}</small></button>`).join("");
  const data = curriculum[selectedCourse];
  courseIntro.innerHTML = `<div class="course-mark">${selectedCourse}</div><div><h3>${data.title}</h3><p>${data.intro}</p></div><div class="course-tools"><b>Materials principals</b><br>${data.tools}</div>`;
  termColumns.innerHTML = data.terms.map((term,t) => `<article class="term"><header><span>${t+1}r TRIMESTRE · ${term.sessions.length} SESSIONS</span><h3>${term.tool}</h3></header><ol class="session-list">${term.sessions.map((session,s)=>`<li><em>S${s+1}</em><button data-session="${t}:${s}">${session}</button></li>`).join("")}</ol></article>`).join("");
}

function openSession(termIndex, sessionIndex){
  const data=curriculum[selectedCourse], term=data.terms[termIndex], name=term.sessions[sessionIndex];
  dialogContent.innerHTML=`<article class="dialog-sheet"><p>${selectedCourse} · ${termIndex+1}r TRIMESTRE · SESSIÓ ${sessionIndex+1}</p><h2>${name}</h2><p>Aquesta sessió forma part de l’itinerari <b>${term.tool}</b> de la programació original.</p><div class="detail-grid"><section><h3>Situació d’aprenentatge</h3><p>Accés a la descripció, temporalització, competències específiques i transversals.</p></section><section><h3>Preparació docent</h3><p>Material necessari, organització dels grups, espai i passos previs.</p></section><section><h3>Desenvolupament</h3><p>Consigna, fases de treball, reptes i possibles adaptacions de la sessió.</p></section><section><h3>Avaluació i evidències</h3><p>Criteris, observació del procés, producte final i instruments vinculats.</p></section></div></article>`;
  detailDialog.showModal();
}

function renderMaterials(filter="Tots"){
  const filters=["Tots","Inicial","Mitjà","Superior"];
  document.querySelector("#material-filters").innerHTML=filters.map(item=>`<button class="${item===filter?"active":""}" data-filter="${item}">${item}</button>`).join("");
  document.querySelector("#material-grid").innerHTML=materials.filter(item=>filter==="Tots"||item.cycle===filter).map(item=>`<article class="material-card"><div class="brand-sign" style="--card:${item.color}">${item.name}</div><p>${item.text}</p><small>${item.courses} · CICLE ${item.cycle.toUpperCase()}</small></article>`).join("");
}

function openInfo(title, kicker="GUIA DE CENTRE"){
  dialogContent.innerHTML=`<article class="dialog-sheet"><p>${kicker}</p><h2>${title}</h2><p>Aquest apartat conservarà el contingut de la programació original en format web: text consultable, taules responsives, enllaços directes als recursos i versió preparada per imprimir.</p><div class="detail-grid"><section><h3>Contingut de la programació</h3><p>Redacció fidel al document, distribuïda en blocs curts i navegables.</p></section><section><h3>Connexions</h3><p>Enllaços als cursos, sessions, materials i criteris relacionats.</p></section><section><h3>Ús de centre</h3><p>Consulta per preparar la programació anual, una unitat o una sessió concreta.</p></section><section><h3>Actualització</h3><p>Marc normatiu separat del nucli didàctic per facilitar-ne la revisió.</p></section></div></article>`;
  detailDialog.showModal();
}

function search(query){
  const q=query.trim().toLocaleLowerCase("ca");
  const results=[];
  Object.entries(curriculum).forEach(([course,data])=>data.terms.forEach((term,t)=>term.sessions.forEach((session,s)=>{const haystack=`${course} ${data.cycle} ${data.title} ${term.tool} ${session}`.toLocaleLowerCase("ca");if(!q||haystack.includes(q))results.push({type:course,title:session,meta:`${t+1}r trimestre · ${term.tool}`})})));
  materials.forEach(item=>{if(!q||`${item.name} ${item.cycle} ${item.courses} ${item.text}`.toLocaleLowerCase("ca").includes(q))results.push({type:"Material",title:item.name,meta:`${item.courses} · ${item.text}`})});
  document.querySelector("#search-results").innerHTML=results.slice(0,10).map(item=>`<div class="search-result"><span>${item.type}</span><div><b>${item.title}</b><small>${item.meta}</small></div></div>`).join("")||`<p>No s’han trobat coincidències. Prova un curs, un robot, una àrea o un contingut.</p>`;
}

document.addEventListener("click",event=>{
  const course=event.target.closest("[data-course]"); if(course){selectedCourse=course.dataset.course;renderCourse();return}
  const session=event.target.closest("[data-session]"); if(session){const [t,s]=session.dataset.session.split(":").map(Number);openSession(t,s);return}
  const filter=event.target.closest("[data-filter]"); if(filter){renderMaterials(filter.dataset.filter);return}
  const guide=event.target.closest("[data-guide]"); if(guide){openInfo(guide.dataset.guide);return}
  const mission=event.target.closest("[data-mission]"); if(mission){openInfo(mission.closest(".mission").querySelector("h3").textContent,"ROBOREPTES · MATERIAL ORIGINAL");return}
  const entry=event.target.closest("[data-entry]"); if(entry){document.querySelectorAll(".entry").forEach(e=>e.classList.remove("active"));entry.classList.add("active");document.querySelector(entry.dataset.entry==="course"?"#programacio":entry.dataset.entry==="material"?"#materials":"#programacio").scrollIntoView();return}
});

document.querySelectorAll(".dialog-close").forEach(button=>button.addEventListener("click",()=>button.closest("dialog").close()));
document.querySelector("#search-trigger").addEventListener("click",()=>{document.querySelector("#search-dialog").showModal();search("");setTimeout(()=>document.querySelector("#global-search").focus(),50)});
document.querySelector("#global-search").addEventListener("input",event=>search(event.target.value));
document.querySelector(".menu-toggle").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(link=>link.addEventListener("click",()=>{document.querySelectorAll(".main-nav a").forEach(item=>item.classList.remove("active"));link.classList.add("active");document.querySelector(".main-nav").classList.remove("open")}));

renderCourse();
renderMaterials();
