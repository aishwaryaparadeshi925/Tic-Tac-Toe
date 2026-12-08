let txt=document.getElementById("txt")

let btn=document.getElementById("btn")
btn.addEventListener("click",()=>{
    max(txt.value)
})

function max(lio){
    let speech=new SpeechSynthesisUtterance(lio)
    speechSynthesis.speak(speech)

}