const btnMakeYellow = document.getElementById('btn-make-yellow');
btnMakeYellow.style.backgroundColor = 'yellow'
const btnMakeRed = document.getElementById('btn-make-red');
btnMakeRed.style.backgroundColor = 'red';


function makeYellow(){
    document.body.style.backgroundColor = 'yellow';
    btnMakeYellow.style.backgroundColor = 'white';
    btnMakeRed.style.backgroundColor = 'red';
    btnMakeGreen.style.backgroundColor = 'green';
    btnMakeBlue.style.backgroundColor = 'blue';
    btnMakePurple.style.backgroundColor = 'purple';
    
}
function makeRed(){
    document.body.style.backgroundColor = 'red';
    btnMakeRed.style.backgroundColor = 'white';
    btnMakeYellow.style.backgroundColor = 'yellow';
    btnMakeGreen.style.backgroundColor = 'green';
    btnMakeBlue.style.backgroundColor = 'blue';
    btnMakePurple.style.backgroundColor = 'purple';
}
const btnMakeGreen = document.getElementById('btn-make-green');
btnMakeGreen.style.backgroundColor = 'green';
btnMakeGreen.onclick = function(){
    document.body.style.backgroundColor = 'green';
    btnMakeGreen.style.backgroundColor = 'white';
    btnMakeRed.style.backgroundColor = 'red';
    btnMakeYellow.style.backgroundColor = 'yellow';
    btnMakeBlue.style.backgroundColor = 'blue';
    btnMakePurple.style.backgroundColor = 'purple';
}

const btnMakeBlue = document.getElementById('btn-make-blue');
btnMakeBlue.style.backgroundColor = 'blue';
btnMakeBlue.onclick = makeBlue;
function makeBlue(){
    document.body.style.backgroundColor = 'blue';
    btnMakeBlue.style.backgroundColor = 'white';
    btnMakeRed.style.backgroundColor = 'red';
    btnMakeYellow.style.backgroundColor = 'yellow';
    btnMakeGreen.style.backgroundColor = 'green';
    btnMakePurple.style.backgroundColor = 'purple';
}

const btnMakePurple = document.getElementById('btn-make-purple');
btnMakePurple.style.backgroundColor = 'purple';
btnMakePurple.addEventListener('click',function(){
    document.body.style.backgroundColor = 'purple';
    btnMakePurple.style.backgroundColor = 'white';
    btnMakeRed.style.backgroundColor = 'red';
    btnMakeYellow.style.backgroundColor = 'yellow';
    btnMakeGreen.style.backgroundColor = 'green';
    btnMakeBlue.style.backgroundColor = 'blue';
})