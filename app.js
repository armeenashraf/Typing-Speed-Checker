let texts = [
  "Believe in yourself, even when no one else does.",
  "Small steps every day lead to big achievements.",
  "Your only limit is the one you refuse to break.",
  "Kindness is a strength, not a weakness.",
  "Dream big, but start small.",
  "Success grows from consistency, not perfection.",
  "Every new day is another chance to improve.",
  "Patience today creates success tomorrow.",
  "Be proud of how far you've come.",
  "Happiness begins with gratitude.",
  "The best investment is the one you make in yourself.",
  "Courage is choosing to move forward despite fear.",
  "Your future is built by what you do today.",
  "Stay humble, work hard, and let results speak.",
  "A positive mindset can change everything."
];

let start , txt = texts[Math.floor(Math.random() * texts.length)];
document.getElementById('text').innerText = txt;

function startTimer(){
    if(!start) start = Date.now();
}
 
function checkspeed(){
    let typing = document.getElementById('input').value.trim();
    if(typing !== txt) return swal({
        title: "Text doesn't match" ,
        icon: 'error'
    })
    let sec = (Date.now() - start) / 1000;
    let wpm = Math.round((typing.split(' ').length / sec)*60);
    document.getElementById('result').innerText = `⏱️ ${sec.toFixed(1)}s | ⚡ ${wpm}WPM`
}

document.addEventListener('copy' , (e)=>{
    e.preventDefaut;
    swal({
        title: 'No Cheating' ,
        text: 'Write it by yourself' , 
        icon: 'error' 
    })
})

function nextSentence(){
    txt = texts[Math.floor(Math.random() * texts.length)];
    document.getElementById("text").innerText = txt;
    document.getElementById("input").value = "";
    document.getElementById("result").innerText = "";
    start = null;
}
