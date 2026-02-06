const playBtn = document.getElementById("playBtn");
const audio = document.getElementById("audio");
const easterEgg = document.getElementById("easterEgg");
const counterEl = document.getElementById("counter");
const pointing = document.getElementById("pointingMeme");
const eSound = document.getElementById("eSound");
const eOverlay = document.getElementById("eOverlay");
const villager = document.getElementById("villagerMurrone");
const villagerAudio = document.getElementById("villagerAudio");
const body = document.body;

let plays = parseInt(localStorage.getItem("playCount") || 0);
counterEl.textContent = plays;

const colors = ["red","orange","yellow","green","cyan","blue","purple","pink","lime","white"];
let bgFlash = null;
let numFlash = null;
let villagerActive = false;

/* effetti colori */
function startBgFlash(){
    stopBgFlash();
    let i=0;
    bgFlash = setInterval(()=>{
        body.style.backgroundColor = colors[i++ % colors.length];
    },100);
}
function stopBgFlash(){
    clearInterval(bgFlash);
    body.style.backgroundColor="#f0f0f0";
}
function startNumFlash(){
    stopNumFlash();
    let i=0;
    numFlash = setInterval(()=>{
        counterEl.style.color = colors[i++ % colors.length];
    },100);
}
function stopNumFlash(){
    clearInterval(numFlash);
    counterEl.style.color="#333";
}

/* stato iniziale */
if(plays>0 && plays%50===0){
    pointing.style.display="block";
    startNumFlash();
}

/* PLAY */
playBtn.addEventListener("click",()=>{
    if(villagerActive) return;

    stopBgFlash();
    stopNumFlash();

    if(!audio.paused || !easterEgg.paused || !villagerAudio.paused) return;

    let chance = Math.random();

    if(chance < 0.01){
        villagerActive = true;
        villager.style.display="block";
        villagerAudio.currentTime=0;
        villagerAudio.play();
        return;
    }

    if(chance < 0.02){
        easterEgg.currentTime=0;
        easterEgg.play();
        startBgFlash();
    }else{
        audio.currentTime=0;
        audio.play();
    }

    plays++;
    counterEl.textContent=plays;
    localStorage.setItem("playCount",plays);

    if(plays>0 && plays%50===0){
        pointing.style.display="block";
        startNumFlash();
    }else{
        pointing.style.display="none";
    }
});

/* click su villager */
villager.addEventListener("click",()=>{
    if(villagerAudio.ended){
        villager.style.display="none";
        villagerActive = false;
    }
});

/* TASTO E */
document.addEventListener("keydown",(e)=>{
    if(e.key.toLowerCase()==="e"){
        eSound.currentTime=0;
        eSound.play();

        eOverlay.style.transition="none";
        eOverlay.style.opacity="1";
        eOverlay.style.backgroundImage="url('E.jpg')";
        void eOverlay.offsetWidth;
        eOverlay.style.transition="opacity 3s linear";
        eOverlay.style.opacity="0";
    }
});

/* DOUBLE CLICK SEGRETO SULLO SFONDO */
let lastBgClick = 0;

body.addEventListener("click", (e) => {
    if(e.target !== body) return;

    const now = Date.now();

    if(now - lastBgClick < 300){
        window.open("https://www.youtube.com/watch?v=q8BoMMuMND8", "_blank");
    }

    lastBgClick = now;
});
