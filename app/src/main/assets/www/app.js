const ADMIN_EMAIL="isaisebastianvazquezlopez5@gmail.com";
const TIKTOK_URL="https://www.tiktok.com/@_sebx7x1";
const initialWalls=[
 {id:"w1",name:"Scribble type",category:"Dark",src:"assets/wallpaper-1.jpg"},
 {id:"w2",name:"Noir figure",category:"Dark",src:"assets/wallpaper-2.jpg"},
 {id:"w3",name:"Blue visor",category:"Gaming",src:"assets/wallpaper-3.jpg"},
 {id:"w4",name:"Monochrome eyes",category:"Black & White",src:"assets/wallpaper-4.jpg"},
 {id:"w5",name:"Squid style",category:"Gaming",src:"assets/wallpaper-5.jpg"},
 {id:"w6",name:"Dark queen",category:"Black & White",src:"assets/wallpaper-6.jpg"},
 {id:"w7",name:"Mono character",category:"Black & White",src:"assets/wallpaper-7.jpg"}
];
let walls=[...initialWalls], current=null, category="Todos", activeTab="home", user=null;
const $=id=>document.getElementById(id);
const saved=new Set(JSON.parse(localStorage.getItem("wallsebxs-favs")||"[]"));
function makeSnow(){for(let i=0;i<34;i++){const f=document.createElement("span");f.className="flake";f.textContent=Math.random()>.5?"✦":"•";f.style.left=Math.random()*100+"%";f.style.animationDuration=(7+Math.random()*11)+"s";f.style.animationDelay=(-Math.random()*15)+"s";f.style.fontSize=(7+Math.random()*10)+"px";$("snow").append(f)}}
function render(){
 const q=$("search").value.toLowerCase();
 const shown=walls.filter(w=>(category==="Todos"||w.category===category)&&(`${w.name} ${w.category}`).toLowerCase().includes(q));
 $("wallCount").textContent=`${shown.length} fondos`;
 $("wallGrid").innerHTML=shown.map(w=>`<article class="wall-card" data-id="${w.id}"><img src="${w.src}" alt="${w.name}" loading="lazy"><button class="fav" data-fav="${w.id}" aria-label="Favorito">${saved.has(w.id)?"♥":"♡"}</button><div class="wall-name">${w.name}</div></article>`).join("");
 document.querySelectorAll(".wall-card").forEach(el=>el.addEventListener("click",e=>{if(e.target.closest("[data-fav]"))return;openDetail(el.dataset.id)}));
 document.querySelectorAll("[data-fav]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();toggleFav(b.dataset.fav)}));
}
function toggleFav(id){saved.has(id)?saved.delete(id):saved.add(id);localStorage.setItem("wallsebxs-favs",JSON.stringify([...saved]));render()}
function openDetail(id){current=walls.find(w=>w.id===id);if(!current)return;$("detailImage").src=current.src;$("detailTitle").textContent=current.name;$("likeBtn").textContent=saved.has(id)?"♥":"♡";$("detail").classList.remove("hidden")}
$("backBtn").onclick=()=>$("detail").classList.add("hidden");
$("likeBtn").onclick=()=>{toggleFav(current.id);$("likeBtn").textContent=saved.has(current.id)?"♥":"♡"};
$("downloadBtn").onclick=async()=>{if(!current)return;if(window.Android&&window.Android.saveAsset){const ok=window.Android.saveAsset(current.src,`wallsebxs-${current.id}.jpg`);$("downloadBtn").textContent=ok?"✓ GUARDADO":"ERROR AL GUARDAR";return;}try{const r=await fetch(current.src);const blob=await r.blob();const filename=`wallsebxs-${current.id}.jpg`;if(window.Android&&window.Android.saveBase64File){const reader=new FileReader();reader.onloadend=()=>{const base64=String(reader.result).split(",")[1];const ok=window.Android.saveBase64File(base64,filename);$("downloadBtn").textContent=ok?"✓ GUARDADO":"ERROR AL GUARDAR"};reader.readAsDataURL(blob);return;}const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);$("downloadBtn").textContent="✓ DESCARGADO"}catch(e){window.open(current.src,"_blank");$("downloadBtn").textContent="ABRIR IMAGEN"}};
$("supportBtn").onclick=()=>window.location.href=TIKTOK_URL;
$("enterBtn").onclick=()=>{$("intro").classList.add("hidden");$("app").classList.remove("hidden");$("tabbar").classList.remove("hidden")};
$("search").addEventListener("input",render);
$("categories").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;category=b.dataset.cat;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render()});
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{activeTab=b.dataset.tab;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));$("favoritesPanel").classList.toggle("hidden",activeTab!=="favorites");$("downloadsPanel").classList.toggle("hidden",activeTab!=="downloads");if(activeTab==="favorites"){category="Todos";$("search").value="";walls=initialWalls.filter(w=>saved.has(w.id));render()}else{walls=[...initialWalls];if(activeTab==="explore")$("search").focus();render()}});
$("accountBtn").onclick=()=>$("adminModal").classList.remove("hidden");
$("closeAdmin").onclick=()=>$("adminModal").classList.add("hidden");
$("googleLogin").onclick=async()=>{if(!window.WALLSEBXS_FIREBASE_CONFIG||!window.WALLSEBXS_FIREBASE_CONFIG.apiKey){$("authStatus").textContent="Falta configurar Firebase. Consulta README.md; no se habilita el panel sin autenticación real.";return} $("authStatus").textContent="Configura Firebase Auth y las reglas del servidor antes de publicar.";};
makeSnow();render();
// Firebase admin integration is intentionally not simulated. Enable only after secure backend setup.

if ("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
