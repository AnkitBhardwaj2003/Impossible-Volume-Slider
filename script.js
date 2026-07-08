const slider = document.getElementById("slider");
const value = document.getElementById("value");
const speaker = document.getElementById("speaker");
const box = document.querySelector(".container");

let fakeVolume = 50;

slider.addEventListener("input", () => {

    // 1. Reverse the slider
    fakeVolume = 100 - Number(slider.value);

    // 2. Randomly teleport
    if(Math.random() < 0.30){
        fakeVolume = Math.floor(Math.random()*101);
        slider.value = fakeVolume;
    }

    // 3. Display wrong percentage
    let display = fakeVolume;

    if(Math.random() < 0.50){
        display = Math.floor(Math.random()*101);
    }

    value.innerText = display + "%";

    // 4. Random slider width
    slider.style.width =
        (150 + Math.random()*180) + "px";

    // 5. Shake the card
    box.classList.add("shake");

    setTimeout(()=>{
        box.classList.remove("shake");
    },300);

    // 6. Random speaker icon
    const icons = [
        "fa-volume-high",
        "fa-volume-low",
        "fa-volume-off",
        "fa-volume-xmark"
    ];

    speaker.className =
        "fa-solid " +
        icons[Math.floor(Math.random()*icons.length)];

});


// 7. Speaker runs away
speaker.addEventListener("mouseenter",()=>{

    speaker.style.position="absolute";

    speaker.style.left =
        Math.random()*400 + "px";

    speaker.style.top =
        Math.random()*220 + "px";

});


// 8. Double click rotates everything
box.addEventListener("dblclick",()=>{

    box.classList.add("rotate");

    setTimeout(()=>{
        box.classList.remove("rotate");
    },500);

});


// 9. Every 2 seconds slider changes itself
setInterval(()=>{

    slider.value=Math.floor(Math.random()*101);

    value.innerText=
    Math.floor(Math.random()*101)+"%";

},2000);


// 10. Sometimes drag goes backwards
slider.addEventListener("mousemove",()=>{

    if(Math.random()<0.15){

        slider.value=Math.max(
            0,
            slider.value-10
        );

    }

});


// 11. Random color
setInterval(()=>{

    speaker.style.color=
    `hsl(${Math.random()*360},80%,50%)`;

},500);


// 12. Troll message
const msgs=[
"Too slow 😂",
"Wrong direction 😈",
"Nice try!",
"Who designed this?",
"Almost...",
"Volume not found 🤣",
"404 Audio",
"System confused 😵",
"Try again 😜"
];

setInterval(()=>{

    document.querySelector(".hint").innerHTML=
    msgs[Math.floor(Math.random()*msgs.length)];

},1500);