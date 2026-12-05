(function(){
var mb=document.querySelector(".hamburger"),mn=document.getElementById("mobile-menu"),root=document.documentElement;
function closeAll(){document.querySelectorAll(".navitem.open").forEach(function(li){li.classList.remove("open");var b=li.querySelector("[data-drop]");if(b){b.setAttribute("aria-expanded","false");}});}
function setMenu(o){if(!mn||!mb){return;}mn.classList.toggle("open",o);mb.setAttribute("aria-expanded",o?"true":"false");mb.setAttribute("aria-label",o?"Close menu":"Open menu");mb.textContent=o?"\u2715":"\u2630";root.style.overflow=o?"hidden":"";}
if(mb){mb.addEventListener("click",function(){setMenu(!mn.classList.contains("open"));});}
document.querySelectorAll("[data-drop]").forEach(function(b){b.addEventListener("click",function(){var li=b.parentNode,o=!li.classList.contains("open");closeAll();li.classList.toggle("open",o);b.setAttribute("aria-expanded",o?"true":"false");});});
document.addEventListener("click",function(e){if(!e.target.closest(".navitem")){closeAll();}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeAll();setMenu(false);}});
window.addEventListener("resize",function(){if(window.innerWidth>900){setMenu(false);}});
})();
