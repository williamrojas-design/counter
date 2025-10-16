import './style.css'

let counterElement = document.querySelector("h2");

let count = 0;

let buttons = document.querySelectorAll("button");

function updateCounterDisplay() {
  counterElement.textContent = count;

  if (count > 0) {
    counterElement.style.color = 'green';
  } else if (count < 0) {
    counterElement.style.color = 'red';
  } else {
    counterElement.style.color = 'black';
  }
}

updateCounterDisplay();

buttons.forEach(button => {
  button.addEventListener('click', function() {
    let classButton = (button.className).toLowerCase();

    if(classButton==="increase"){
      count++;
    }else if(classButton==="decrease"){
      count--;
    }else if(classButton==="reset"){
      count=0;
    }
    
    updateCounterDisplay();
  })
});
