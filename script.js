let circle2 = document.getElementById("circle2");
let start = document.getElementById("start");
let time = document.getElementById("time");
let stop = document.getElementById("stop");
let reset = document.getElementById("reset");
let circle=document.getElementById("circle")
let s = 0;
let m = 0;
let h = 0;
let interval = null;
circle2.style.animation = "ring linner 1s linear infinite";
circle2.style.animationPlayState = "running";
circle.style.animation = " ring2 linner 1s linear infinite reverse";
circle.style.animationPlayState = "running";

start.addEventListener("click", () => {
    if (interval != null)
        return;
    circle2.style.visibility = "visible";

    circle2.style.animationPlayState = "running";
     circle.style.visibility = "visible";

    circle.style.animationPlayState = "running";

    interval = setInterval(() => {
        start.innerHTML = "start";
        s++;
        if (s == 60) {
            s = 0;
            m++;
        }

        if (m == 60) {
            m = 0;
            h++;
        }

        time.innerHTML = String(h).padStart(2, '0') + ":" + String(m).padStart(2, '0') + ":" + String(s).padStart(2, '0');


    }, 1000);
})

stop.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    start.innerHTML = "resume";
    circle2.style.visibility = "hidden";
    circle2.style.animationPlayState = "paused";  // pause
    circle.style.visibility = "hidden";
    circle.style.animationPlayState = "paused";

})

reset.addEventListener("click", () =>{
    clearInterval(interval);
    time.innerHTML="00:00:00";
    interval=null;
    h=0;s=0;m=0;
    start.innerHTML="start"
     circle2.style.visibility = "hidden";
    circle2.style.animationPlayState = "paused";
    circle.style.visibility = "hidden";
    circle.style.animationPlayState = "paused";
})
