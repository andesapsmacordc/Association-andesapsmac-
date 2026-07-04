/* =====================================================
   ANDESAPS-MAC OFFICIAL SYSTEM
   SCRIPT.JS - FINAL CLEAN VERSION
===================================================== */

/* ===============================
   LANGUAGE SYSTEM
================================ */

function setLang(lang){

document.querySelectorAll('[data-fr]').forEach(el=>{

el.style.display = (lang==='fr') ? 'block' : 'none';

});

document.querySelectorAll('[data-sw]').forEach(el=>{

el.style.display = (lang==='sw') ? 'block' : 'none';

});

document.querySelectorAll('[data-en]').forEach(el=>{

el.style.display = (lang==='en') ? 'block' : 'none';

});

document.querySelectorAll('[data-ar]').forEach(el=>{

el.style.display = (lang==='ar') ? 'block' : 'none';

});

document.querySelectorAll('[data-ur]').forEach(el=>{

el.style.display = (lang==='ur') ? 'block' : 'none';

});

}

/* ===============================
   COUNTERS (MEMBERS / DONATIONS)
================================ */

let members = 0;
let donations = 0;

function addMember(){

members++;
document.getElementById("totalMembers").innerText = members;

localStorage.setItem("members", members);

}

function addDonation(amount){

donations += amount;

document.getElementById("totalDonations").innerText = donations + " FC";

localStorage.setItem("donations", donations);

}

/* Load saved data */

window.onload = function(){

if(localStorage.getItem("members")){
members = parseInt(localStorage.getItem("members"));
document.getElementById("totalMembers").innerText = members;
}

if(localStorage.getItem("donations")){
donations = parseInt(localStorage.getItem("donations"));
document.getElementById("totalDonations").innerText = donations + " FC";
}

}

/* ===============================
   SIMPLE SLIDER
================================ */

let slideIndex = 0;

function showSlides(){

let slides = document.querySelectorAll(".slide");

for(let i=0;i<slides.length;i++){
slides[i].style.display = "none";
}

slideIndex++;

if(slideIndex > slides.length){
slideIndex = 1;
}

if(slides[slideIndex-1]){
slides[slideIndex-1].style.display = "block";
}

setTimeout(showSlides, 3000);

}

showSlides();

/* ===============================
   FORM HANDLING (MEMBERSHIP)
================================ */

function submitMember(){

alert("Merci! Membre enregistré avec succès.");

addMember();

}

/* ===============================
   DONATION FORM
================================ */

function donate(amount){

alert("Merci pour votre don de " + amount + " FC");

addDonation(amount);

}

/* ===============================
   BASIC ERROR FIX
================================ */

console.log("ANDESAPS-MAC SYSTEM LOADED SUCCESSFULLY");
let deferredPrompt;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;

  // unaweza kuongeza button kwenye UI yako
  console.log("App ready to install");
});

function installApp() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choice) => {
      deferredPrompt = null;
    });
  }
}
/* ===========================================
   ANDESAPS-MAC
   DON PAGE SCRIPT
=========================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("ANDESAPS-MAC Donation Page Loaded");

    /* ===========================
       Smooth Scroll
    =========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

    /* ===========================
       Fade In Animation
    =========================== */

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.style.opacity="1";

                entry.target.style.transform="translateY(0px)";

            }

        });

    },{

        threshold:0.15

    });

    document.querySelectorAll(".card,.trust li,.mission,.don-form").forEach(item=>{

        item.style.opacity="0";

        item.style.transform="translateY(40px)";

        item.style.transition="all .8s ease";

        observer.observe(item);

    });

    /* ===========================
       Payment Buttons
    =========================== */

    const payments=document.querySelectorAll(".payment-buttons button");

    payments.forEach(btn=>{

        btn.addEventListener("click",()=>{

            payments.forEach(b=>{

                b.style.background="#0b6b3a";

            });

            btn.style.background="#f4a100";

            alert("Mode de paiement sélectionné : "+btn.innerText);

        });

    });

    /* ===========================
       Donation Form
    =========================== */

    const form=document.querySelector("form");

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        const name=form.querySelector('input[type="text"]').value.trim();

        const email=form.querySelector('input[type="email"]').value.trim();

        if(name==="" || email===""){

            alert("Veuillez remplir tous les champs obligatoires.");

            return;

        }

        alert(
"Merci "+name+
" !\n\nVotre demande de don a été enregistrée.\n\nVous serez redirigé vers le système de paiement sécurisé."
);

        form.reset();

    });

    /* ===========================
       Counter Animation
    =========================== */

    function animateValue(element,start,end,duration){

        let startTime=null;

        function animation(current){

            if(!startTime) startTime=current;

            const progress=Math.min((current-startTime)/duration,1);

            element.textContent=Math.floor(progress*(end-start)+start);

            if(progress<1){

                requestAnimationFrame(animation);

            }

        }

        requestAnimationFrame(animation);

    }

    document.querySelectorAll("[data-counter]").forEach(counter=>{

        animateValue(

            counter,

            0,

            parseInt(counter.dataset.counter),

            2000

        );

    });

    /* ===========================
       Back To Top
    =========================== */

    const topButton=document.createElement("button");

    topButton.innerHTML="↑";

    topButton.id="backTop";

    document.body.appendChild(topButton);

    topButton.style.position="fixed";
    topButton.style.bottom="25px";
    topButton.style.right="25px";
    topButton.style.width="50px";
    topButton.style.height="50px";
    topButton.style.borderRadius="50%";
    topButton.style.border="none";
    topButton.style.background="#0b6b3a";
    topButton.style.color="#fff";
    topButton.style.fontSize="22px";
    topButton.style.cursor="pointer";
    topButton.style.display="none";
    topButton.style.zIndex="999";

    window.addEventListener("scroll",()=>{

        if(window.scrollY>300){

            topButton.style.display="block";

        }else{

            topButton.style.display="none";

        }

    });

    topButton.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

});