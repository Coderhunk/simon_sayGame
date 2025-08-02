let gameSeq = [];
let userSeq = [];

let btns = ['yellow', 'purple', 'green', 'red'];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(event) {
    if (started == false){
        console.log("Game started")
        started = true;
    }
    levelUp();
    
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);

}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function() {
        btn.classList.remove("userFlash");
    }, 250);

}

function levelUp(){
    userSeq = [];
    level++;
    h2.textContent = `Level ${level}`;
    

    let randIdx = Math.floor(Math.random() * 3);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    gameFlash(randBtn);
}

function checkAns(idx){
    // console.log("curr level: ", level);
    // let idx  = level - 1;

    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp, 1000);
        }
        console.log("Correct!");
    }else{
        h2.innerHTML = `Wrong! your score was <b>${level}</b> <br> Press any key to restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {document.querySelector("body").style.backgroundColor = "white";}, 200);
        reset();
        console.log("Wrong!");
}
}

function btnPress(){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
    btn.addEventListener("click", btnPress)
}

function reset() {
    gameSeq = [];
    userSeq = [];
    started = false;
    level = 0;
    // h2.textContent = "Press any key to start";
}   