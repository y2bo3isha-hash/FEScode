
document.getElementById("encryption").onclick = async () => {

    const printable =
        "0123456789"+
        "abcdefghijklmnopqrstuvwxyz"+
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ"+
        "!#$%&'()*+,-.:;<=>?@[\"\]^_`{|}~"+
        "\n ";
    const printables = printable.repeat(333);

    const digits = "0123456789";

    let old_text = document.getElementById("old_text").value;
    let encryption_text = "";
    let password = document.getElementById("password").value;
    let pass = "";

    for (let n of password){
        if (digits.includes(n)){
            pass += n;
        }
    }

    // الترجمة
    let entext = await fetch(
        "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(old_text) +
        "&langpair=ar|en"
    );

    let en_text = (await entext.json()).responseData.translatedText;

    // التبديل
    for (let letter of en_text){
        let index_letter = printable.indexOf(letter);
        let new_index_letter = index_letter + Number(pass);
        let new_letter = printables[new_index_letter];
        encryption_text += new_letter;
    }

    // العكس
    let new_text = encryption_text.split("").reverse().join("");

    document.getElementById("new_text").value = new_text;
};

document.getElementById("decryption").onclick = async () => {

    const elbatnirp =
        " \n"+
        "~}|{`_^]\"\[@?>=<;:.-,+*)('&%$#!"+
        "ZYXWVUTSRQPONMLKJIHGFEDCBA"+
        "zyxwvutsrqponmlkjihgfedcba"+
        "9876543210";
    const elbatnirps = elbatnirp.repeat(333);

    const digits = "0123456789";

    let old_text = document.getElementById("old_text").value;
    let decryption_text = "";
    let password = document.getElementById("password").value;
    let pass = "";

    for (let n of password){
        if (digits.includes(n)){
            pass += n;
        }
    }

    // العكس
    let inv_text = old_text.split("").reverse().join("");

    // التبديل
    for (let letter of inv_text){
        let index_letter = elbatnirp.indexOf(letter);
        let new_index_letter =index_letter + Number(pass);
        let new_letter = elbatnirps[new_index_letter];
        decryption_text += new_letter;
    }

    // الترجمة
    let entext = await fetch(
        "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(decryption_text) +
        "&langpair=en|ar"
    );

    let new_text = (await entext.json()).responseData.translatedText;

    document.getElementById("new_text").value = new_text;
};