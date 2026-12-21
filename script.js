const menuToggle=document.getElementById("menuToggle");
const navigation=document.getElementById("navigation");
if(menuToggle&&navigation){menuToggle.addEventListener("click",()=>{navigation.classList.toggle("open");menuToggle.textContent=navigation.classList.contains("open")?"✕":"☰";});}
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const filter=btn.dataset.filter;document.querySelectorAll(".project-card").forEach(card=>card.classList.toggle("hidden",filter!=="all"&&card.dataset.category!==filter));}));
