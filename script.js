let remainingTime= 25 * 60;
let timerId = null;
let running = false;

const timerdisplay = document.getElementById('timer');

const display = () => {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timerdisplay.textContent =
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

const startbutton = document.getElementById('start');
startbutton.addEventListener('click',()=>{
    if(!running){
    timerId = setInterval(()=>{
        remainingTime=remainingTime-1;
        if(remainingTime===0){
            clearInterval(timerId);
        }
        display();
    },1000);
    running = true;
    }else{

    }

});

const pausebutton = document.getElementById('pause');
pausebutton.addEventListener('click',()=>{
    if (running){
        clearInterval(timerId);
        running = false;
    }else{
        timerId = setInterval(()=>{   
        remainingTime=remainingTime-1;
        display();
        },1000);
         if(remainingTime===0){
            clearInterval(timerId);
        }
        running = true;
    }
})

const resetbutton = document.getElementById('reset');
resetbutton.addEventListener('click',()=>{
        clearInterval(timerId);
        running = false;
        remainingTime= 25 * 60;
        display()
});
