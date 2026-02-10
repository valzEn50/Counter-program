let countNum = document.getElementById('countNum');
const increase = document.getElementById('increase');
const decrease = document.getElementById('decrease');
const reset = document.getElementById('reset');

let count = 0;

increase.addEventListener('click', ()=>{
  count++
  countNum.textContent = count;
})


decrease.addEventListener('click', ()=>{
  count--
  countNum.textContent = count;
})

reset.addEventListener('click', ()=>{
  count = 0
  countNum.textContent = count;
})