async function translateText(text, targetLang){

    try {

        let response = await fetch("https://libretranslate.de/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                q: text,
                source: "en",
                target: targetLang,
                format: "text"
            })
        });

        let data = await response.json();
        return data.translatedText;

    } catch (error) {
        console.log("Translation error:", error);
        return text;
    }
}