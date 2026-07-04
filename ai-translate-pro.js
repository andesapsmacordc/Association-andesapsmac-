import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const db = getFirestore();

async function smartTranslate(text, lang){

    let key = btoa(text + "_" + lang); // unique key

    let ref = doc(db, "translations_cache", key);
    let cached = await getDoc(ref);

    // 🟢 STEP 1: CHECK CACHE
    if(cached.exists()){
        return cached.data().translated;
    }

    // 🔵 STEP 2: CALL AI IF NOT FOUND
    let response = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            q: text,
            source: "en",
            target: lang,
            format: "text"
        })
    });

    let data = await response.json();

    let translated = data.translatedText;

    // 🟡 STEP 3: SAVE TO CACHE
    await setDoc(ref, {
        original: text,
        translated: translated,
        lang: lang
    });

    return translated;
}
async function translatePage(lang){

    let elements = document.querySelectorAll("[data-ai]");

    for(let el of elements){

        let text = el.getAttribute("data-original");

        if(!text){
            text = el.innerText;
            el.setAttribute("data-original", text);
        }

        let translated = await smartTranslate(text, lang);

        el.innerText = translated;
    }
}
function changeLang(lang){
    localStorage.setItem("lang", lang);
    translatePage(lang);
}

window.onload = () => {
    let lang = localStorage.getItem("lang") || "en";
    translatePage(lang);
};