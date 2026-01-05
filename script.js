const display = document.getElementById('display');
const buttons = document.querySelectorAll('.button');
let previousValue = null;

buttons.forEach((button) =>{
    button.addEventListener('click' , ()=>{
        const value = button.textContent
        if(value === 'C'){
            display.value = ''
            previousValue =null
        }else if(value === '='){
            try{
                display.value =eval(display.value)
                previousValue =eval(display.value)
            }catch{
                display.value = 'error'
                previousValue = null
            }
        }else{
            if(previousValue !== null && !isNaN(value)){
                display.value =''
                previousValue =null
            }else if(previousValue !== null && isNaN(value)){
                display.value =previousValue
                previousValue =null
            }
            display.value += value
        }
    });
}) ;
