const alarm = new Audio('alarm.mp3');

const totalTime = 25 * 60;
let remainingTime = totalTime;
let timerId = null;
let running = false;

const timerdisplay = document.getElementById('timer');
const progressCircle = document.getElementById('progress');//id="progress"の緑の円を取ってくる
const circumference = 2 * Math.PI * 280; //円周を計算してcircumferenceに保存
progressCircle.style.strokeDasharray = circumference; //strokeDasharray：点線の長さ　　緑の円の、CSS の、点線の線の長さを、1759 にする

const display = () => {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    document.title = 
    timerdisplay.textContent =`${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    const progress = 1 - remainingTime / totalTime; // 残り時間を最初のトータル時間で割ってそれを１から引いて経った時間の割合を求めている
    progressCircle.style.strokeDashoffset = -circumference * progress; //strokeDashoffset:円周の線を動かす量
}

const startbutton = document.getElementById('start');
startbutton.addEventListener('click', () => {
    if (!running) {
        timerId = setInterval(tick, 1000);
        running = true;
    }
});

const tick = () => {
    remainingTime = remainingTime - 1;
    if (remainingTime <= 0) {
        remainingTime = 0;
        clearInterval(timerId);
        running = false;    
        alarm.play();
    }
    display();
};


const pausebutton = document.getElementById('pause');
pausebutton.addEventListener('click', () => {
    if (running) {
        clearInterval(timerId);
        running = false;
    } else {
        timerId = setInterval(tick, 1000);
        running = true;
    }
});


const resetbutton = document.getElementById('reset');
resetbutton.addEventListener('click', () => {
    clearInterval(timerId);
    running = false;
    remainingTime = totalTime;
    display();
    alarm.pause();           // 一時停止
    alarm.currentTime = 0;   // 最初に戻す
});

