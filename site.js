
const SITE={whatsapp:"6281803700140",email:"golfwithgamby@gmail.com",instagram:"https://www.instagram.com/golfwithgamby/"};
const wa=(msg)=>"https://wa.me/"+SITE.whatsapp+"?text="+encodeURIComponent(msg);
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(a.dataset.wa||"Hi Gamby, I'd like to enquire about golf coaching."));
document.querySelectorAll("[data-package]").forEach(a=>a.href=wa("Hi Gamby, I'd like to enquire about "+a.dataset.package+". Could you share your availability and booking process?"));
document.querySelectorAll("[data-email]").forEach(a=>a.href="mailto:"+SITE.email+"?subject="+encodeURIComponent("Golf coaching enquiry"));
document.querySelectorAll("[data-phone]").forEach(a=>{a.href="https://wa.me/"+SITE.whatsapp;a.textContent="+62 818 0370 0140"});
document.querySelectorAll("[data-email-text]").forEach(a=>{a.href="mailto:"+SITE.email;a.textContent=SITE.email});
const toggle=document.querySelector(".menu-toggle"),links=document.querySelector(".navlinks");
if(toggle&&links)toggle.addEventListener("click",()=>{const open=links.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
