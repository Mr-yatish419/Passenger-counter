
let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
const initialSaveText = saveEl.textContent
let count=0;

function increment(){
    count+=1;
    countEl.textContent=count;//textcontent optional to innertext
    return count;
}

function save(){
    saveEl.textContent += count + " - ";
    countEl.textContent = 0;
    count = 0;
}


function reset() {
    count = 0
    countEl.textContent = 0
    saveEl.textContent = initialSaveText
}
