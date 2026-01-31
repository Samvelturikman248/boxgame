let score = 0;

let box = document.getElementById('box');
let scoreText = document.getElementById('score');
let resetBtn = document.getElementById('reset');

let colors = ['red','blue','green','yellow','pink','purple','orange'];

box.onclick = function (){
    score++;
    scoreText.innerText = score;

    let randomColor = colors[Math.floor(Math.random()* colors.length)];
    box.style.background = randomColor;

    let x = Math.floor(Math.random()* 240);
    let y = Math.floor(Math.random()* 240);

    box.style.left = x + "px";
    box.style.top = y + "px";

}


resetBtn.onclick = function(){
    score = 0;
    scoreText.innerText = score;

    box.style.left = "10px";
    box.style.top = "10px";

}




