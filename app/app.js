const program={
  "1r":{cycle:"Cicle inicial",sessions:18,resources:28,progress:100,focus:"Instruccions i orientaci�",description:"Iniciaci� al pensament computacional mitjan�ant moviment, seq��ncies i primers reptes amb Bee-Bot.",terms:[
    ["1r trimestre","Pensem instruccions","Orientaci�, ordres i seq��ncies curtes",["Algoritmes","Educaci� f�sica"],"Sense dispositiu"],
    ["2n trimestre","Programem recorreguts","Predicci�, execuci� i correcci� sobre taulers",["Geometria","Coneixement del medi"],"Bee-Bot"],
    ["3r trimestre","Hist�ries en moviment","Seq��ncies narratives i iniciaci� als blocs",["Llengua","Narrativa digital"],"ScratchJr"]]},
  "2n":{cycle:"Cicle inicial",sessions:18,resources:34,progress:92,focus:"Planificaci� i depuraci�",description:"Consolidaci� d'algoritmes, estrat�gies de correcci� i aplicaci� de la rob�tica a continguts curriculars.",terms:[
    ["1r trimestre","Rutes i estrat�gies","Algoritmes, girs i descomposici� de recorreguts",["Algoritmes","Matem�tiques"],"Blue-Bot"],
    ["2n trimestre","Bee-Bot curricular","Reptes de planetes, oficis, geometria i reciclatge",["Medi","Geometria"],"Bee-Bot"],
    ["3r trimestre","Creo i explico","Narracions interactives amb escenes i personatges",["Lleng�es","Educaci� art�stica"],"ScratchJr"]]},
  "3r":{cycle:"Cicle mitj�",sessions:20,resources:18,progress:84,focus:"Programaci� i interacci�",description:"Programaci� per blocs i construcci� de sistemes interactius senzills amb objectes de l'entorn.",terms:[
    ["1r trimestre","Programaci� per blocs","Esdeveniments, seq��ncies, bucles i animaci�",["Scratch","Narrativa digital"],"Ordinador"],
    ["2n trimestre","Objectes que responen","Conductivitat, entrades i respostes programades",["Electricitat","Disseny"],"Makey Makey"],
    ["3r trimestre","L�mina interactiva","Projecte interdisciplinari de comunicaci�",["Lleng�es","Medi"],"Makey Makey"]]},
  "4t":{cycle:"Cicle mitj�",sessions:21,resources:22,progress:78,focus:"Robots, sensors i sistemes",description:"Comprensi� del robot com a sistema: estructura, moviment, sensors, control i presa de decisions.",terms:[
    ["1r trimestre","Robots en moviment","Motors, direcci�, dist�ncia i precisi�",["Mesura","Mecanismes"],"Robot m�bil"],
    ["2n trimestre","Percebre l'entorn","Sensors, condicionals i resposta autom�tica",["Sensors","Medi"],"Robotis / LEGO"],
    ["3r trimestre","RoboRepte cooperatiu","Planificaci�, proves i resoluci� d'una missi�",["Treball cooperatiu","Estrat�gia"],"RoboReptes"]]},
  "5�":{cycle:"Cicle superior",sessions:22,resources:19,progress:70,focus:"Dades, sensors i prototipatge",description:"Programaci� de microcontroladors, interpretaci� de dades i fabricaci� de components per a prototips.",terms:[
    ["1r trimestre","micro:bit essencial","Entrades, sortides, variables i condicionals",["Programaci�","Matem�tiques"],"micro:bit"],
    ["2n trimestre","Mesurem l'entorn","Soroll, llum, temperatura i representaci� de dades",["Dades","Medi"],"micro:bit"],
    ["3r trimestre","Dissenyem i fabriquem","Modelatge 3D i construcci� d'un prototip �til",["Disseny 3D","Tecnologia"],"Tinkercad"]]},
  "6�":{cycle:"Cicle superior",sessions:24,resources:25,progress:62,focus:"Projectes RoboSTEAM",description:"Integraci� de programaci�, rob�tica i fabricaci� digital per investigar i resoldre reptes oberts.",terms:[
    ["1r trimestre","Repte i investigaci�","Necessitats, preguntes, dades i ideaci�",["ABP","Recerca"],"Multimaterial"],
    ["2n trimestre","Construcci� del prototip","Disseny, programaci�, proves i documentaci�",["Prototipatge","Programaci�"],"RoboSTEAM"],
    ["3r trimestre","Missi� i comunicaci�","RoboReptes, drons i presentaci� de solucions",["Comunicaci�","Avaluaci�"],"Dron / Robot"]]}
};

const art={
  beebot:`<svg viewBox="0 0 400 180"><defs><linearGradient id="b" x1="0" x2="1"><stop stop-color="#192640"/><stop offset="1" stop-color="#304b78"/></linearGradient></defs><rect width="400" height="180" fill="url(#b)"/><g opacity=".18" stroke="#8db6ff"><path d="M0 30h400M0 90h400M0 150h400M70 0v180M140 0v180M210 0v180M280 0v180M350 0v180"/></g><g transform="translate(142 35)"><ellipse cx="60" cy="68" rx="71" ry="48" fill="#f2c94c"/><path d="M18 55h84M25 84h70" stroke="#172033" stroke-width="10"/><circle cx="31" cy="103" r="17" fill="#101827"/><circle cx="89" cy="103" r="17" fill="#101827"/><circle cx="42" cy="45" r="7" fill="#fff"/><circle cx="78" cy="45" r="7" fill="#fff"/><path d="M38 18 25 0M82 18 95 0" stroke="#f2c94c" stroke-width="6" stroke-linecap="round"/></g></svg>`,
  makey:`<svg viewBox="0 0 400 180"><rect width="400" height="180" fill="#dceafb"/><g transform="translate(115 18)"><path d="M30 15h145v125H30z" fill="#e3313d" stroke="#9f1d28" stroke-width="5"/><circle cx="65" cy="55" r="24" fill="#fff"/><circle cx="140" cy="55" r="24" fill="#fff"/><path d="M70 104h66M103 92v25" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M30 38H0m30 35H5m170-35h28m-28 35h34" stroke="#57677f" stroke-width="5"/><circle cx="0" cy="38" r="7" fill="#f2c94c"/><circle cx="209" cy="73" r="7" fill="#35b98b"/></g></svg>`,
  microbit:`<svg viewBox="0 0 400 180"><rect width="400" height="180" fill="#172333"/><g transform="translate(96 22)"><rect x="10" y="5" width="190" height="125" rx="28" fill="#273a52" stroke="#79d8ff" stroke-width="4"/><circle cx="54" cy="42" r="17" fill="#111a27" stroke="#d4e3ef" stroke-width="3"/><circle cx="156" cy="42" r="17" fill="#111a27" stroke="#d4e3ef" stroke-width="3"/><g fill="#f45b69"><circle cx="83" cy="72" r="5"/><circle cx="105" cy="72" r="5"/><circle cx="127" cy="72" r="5"/><circle cx="94" cy="91" r="5"/><circle cx="116" cy="91" r="5"/></g><g fill="#d6b54c"><circle cx="35" cy="132" r="10"/><circle cx="72" cy="132" r="10"/><circle cx="109" cy="132" r="10"/><circle cx="146" cy="132" r="10"/><circle cx="183" cy="132" r="10"/></g></g></svg>`,
  missions:`<svg viewBox="0 0 400 180"><defs><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f2dfc7"/><stop offset="1" stop-color="#bd6544"/></linearGradient></defs><rect width="400" height="180" fill="url(#m)"/><circle cx="315" cy="38" r="26" fill="#fff1ce"/><path d="M0 126c75-35 135 12 198-17s119 6 202-10v81H0z" fill="#874435"/><g transform="translate(153 67)" fill="#31435a" stroke="#e8edf3" stroke-width="4"><rect width="96" height="58" rx="10"/><circle cx="22" cy="67" r="16"/><circle cx="74" cy="67" r="16"/><path d="M48 0v-25m0 0 18-8M0 29h-16m112 0h16"/><circle cx="32" cy="28" r="5" fill="#69d7ff"/><circle cx="64" cy="28" r="5" fill="#69d7ff"/></g></svg>`
};

const projects=[
  {id:"beebot",name:"Bee-Bot i Blue-Bot",range:"1r-2n",count:"36 recursos",desc:"Orientaci�, seq��ncies, depuraci� i aplicacions curriculars sobre tauler.",tags:["Matem�tiques","Medi"],art:art.beebot},
  {id:"makey",name:"Makey Makey + Scratch",range:"3r-4t",count:"5 reptes",desc:"Interacci� f�sica, conductivitat, so, narrativa i creaci� de l�mines interactives.",tags:["Art�stica","Lleng�es"],art:art.makey},
  {id:"microbit",name:"micro:bit i sensors",range:"5�",count:"6 reptes",desc:"Variables, condicionals, dades i mesura de soroll, llum, temperatura i moviment.",tags:["Matem�tiques","Medi"],art:art.microbit},
  {id:"missions",name:"RoboReptes i missions",range:"4t-6�",count:"4 projectes",desc:"Experi�ncies narratives cooperatives per aplicar programaci�, rob�tica i estrat�gia.",tags:["Interdisciplinari","ABP"],art:art.missions}
];

let selectedCourse="1r";
const tabs=document.querySelector("#course-tabs");
const terms=document.querySelector("#term-list");
const summary=document.querySelector("#course-summary");

function renderProgram(){
  tabs.innerHTML=Object.entries(program).map(([course,data])=>`<button class="course-tab ${course===selectedCourse?"active":""}" role="tab" aria-selected="${course===selectedCourse}" data-course="${course}"><b>${course}</b><span>${data.cycle}</span></button>`).join("");
  const data=program[selectedCourse];
  terms.innerHTML=data.terms.map((term,index)=>`<article class="term-card"><div class="term-index"><span>TRIMESTRE ${index+1}</span><b>${term[0]}</b></div><div class="term-main"><b>${term[1]}</b><p>${term[2]}</p></div><div class="term-tech">${term[3].map(tag=>`<span class="chip">${tag}</span>`).join("")}<span class="chip device">${term[4]}</span></div><button data-term="${index}">Obre</button></article>`).join("");
  summary.innerHTML=`<span>${data.cycle}</span><h3>${selectedCourse} de prim�ria</h3><p>${data.description}</p><div class="summary-stats"><div><strong>${data.sessions}</strong><small>sessions</small></div><div><strong>${data.resources}</strong><small>recursos vinculats</small></div></div><div class="progress-label"><span>Digitalitzaci�</span><b>${data.progress}%</b></div><div class="progress"><i style="width:${data.progress}%"></i></div><div class="summary-links"><button data-summary="annual">Programaci� anual</button><button data-summary="assessment">Criteris i avaluaci�</button><button data-summary="resources">Materials necessaris</button></div>`;
}
renderProgram();

document.addEventListener("click",event=>{
  const course=event.target.closest("[data-course]");
  if(course){selectedCourse=course.dataset.course;renderProgram();return}
  const term=event.target.closest("[data-term]");
  if(term){openTerm(Number(term.dataset.term));return}
  const project=event.target.closest("[data-project]");
  if(project){openProject(project.dataset.project);return}
});

const projectGrid=document.querySelector("#project-grid");
projectGrid.innerHTML=projects.map(project=>`<article class="project-card" data-project="${project.id}" tabindex="0"><div class="project-art">${project.art}</div><div class="project-body"><div class="project-meta"><span>${project.range}</span><span>${project.count}</span></div><h3>${project.name}</h3><p>${project.desc}</p><div class="project-footer">${project.tags.map(tag=>`<span class="chip">${tag}</span>`).join("")}</div></div></article>`).join("");

const dialog=document.querySelector("#program-dialog");
const dialogContent=document.querySelector("#dialog-content");
function openTerm(index){const data=program[selectedCourse],term=data.terms[index];dialogContent.innerHTML=`<div class="dialog-sheet"><p class="overline">${selectedCourse} � ${term[0]}</p><h2>${term[1]}</h2><p>${term[2]}</p><div class="dialog-sections"><section><h3>Aprenentatges</h3><p>Seq��ncia did�ctica vinculada a ${term[3].join(", ").toLowerCase()}.</p></section><section><h3>Material principal</h3><p>${term[4]}, targetes de programaci� i fitxa de registre.</p></section><section><h3>Documentaci�</h3><p>Guia docent, fitxa d'alumnat, recursos projectables i annexos.</p></section><section><h3>Avaluaci�</h3><p>Observaci� del proc�s, producte final i explicaci� de l'estrat�gia.</p></section></div></div>`;dialog.showModal()}
function openProject(id){const item=projects.find(project=>project.id===id);dialogContent.innerHTML=`<div class="dialog-sheet"><p class="overline">PROJECTE TECNOL�GIC � ${item.range}</p><h2>${item.name}</h2><p>${item.desc}</p><div class="dialog-sections"><section><h3>Progressi�</h3><p>Itinerari graduat per sessions, reptes i nivells de dificultat.</p></section><section><h3>Activitats puntuals</h3><p>Propostes filtrables per contingut curricular, �rea i durada.</p></section><section><h3>Recursos</h3><p>${item.count}: guies, fitxes, imatges, arxius i materials projectables.</p></section><section><h3>Connexions curriculars</h3><p>${item.tags.join(" � ")} i compet�ncia digital.</p></section></div></div>`;dialog.showModal()}

document.querySelectorAll("dialog .dialog-close").forEach(button=>button.addEventListener("click",()=>button.closest("dialog").close()));
document.querySelector("#screen-mode").addEventListener("click",()=>document.querySelector("#screen-dialog").showModal());
document.querySelector("#curriculum-button").addEventListener("click",()=>{dialogContent.innerHTML=`<div class="dialog-sheet"><p class="overline">DOCUMENT DE CONSULTA</p><h2>Programaci� curricular RoboSTEAM</h2><p>Vista estructurada de cursos, trimestres, compet�ncies, criteris d'avaluaci� i sabers relacionats. En la versi� completa permetr� consultar, imprimir i exportar la programaci�.</p><div class="dialog-sections"><section><h3>Organitzaci�</h3><p>1r-6� � 18 trimestres � progressi� comuna.</p></section><section><h3>Normativa</h3><p>Elements independents i versionats per facilitar-ne l'actualitzaci�.</p></section></div></div>`;dialog.showModal()});

document.querySelector("#find-activities").addEventListener("click",()=>{
  const course=document.querySelector("#filter-course").value,area=document.querySelector("#filter-area").value,content=document.querySelector("#filter-content").value,material=document.querySelector("#filter-material").value;
  const chosen=[course,area,content,material].filter(value=>value!=="all");
  document.querySelector("#finder-result").innerHTML=chosen.length?`<b>3 activitats compatibles</b><br>${chosen.join(" � ")}<br><span>Resultat de mostra; es connectar� amb el cat�leg real de fitxes.</span>`:`<b>18 activitats disponibles</b><br>Aplica algun filtre per afinar la consulta.`;
});

const sidebar=document.querySelector(".sidebar");document.querySelector(".mobile-menu").addEventListener("click",()=>sidebar.classList.toggle("open"));document.querySelectorAll(".sidebar nav a").forEach(link=>link.addEventListener("click",()=>{document.querySelectorAll(".sidebar nav a").forEach(item=>item.classList.remove("active"));link.classList.add("active");sidebar.classList.remove("open")}));
document.querySelectorAll(".view-switch button").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".view-switch button").forEach(item=>item.classList.remove("active"));button.classList.add("active")}));

