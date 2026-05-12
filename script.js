function add(num1, num2){
  return num1+num2;
}

function sub(num1, num2){
  return num1-num2;
}

function mult(num1, num2){
  return num1*num2;
}

function divide(num1, num2){
  return num1/num2;
}

function operate(op,num1,num2){
    if(op==='+'){
    alert(`Result is ${add(num1,num2)}`);
  }
  else if(op==='-'){
    alert(`Result is ${sub(num1,num2)}`);
  }
  else if(op==='*'){
    alert(`Result is ${mult(num1,num2)}`);
  }
  else if(op==='/'){
    alert(`Result is ${divide(num1,num2)}`);
  }
}

function evaluateString(str){
  let temp=str.split(" ");
  operate(Number(temp[0]),temp[1],Number(temp[2]));
}
let input="";
const spec=["Rem","AC","equal"];
const ops=["add","mult","sub","divide"];
const buttons=document.querySelectorAll("button");

for (const button of buttons){
button.addEventListener("click",(event)=>{
  if(spec.includes(event.target.id)){
    return;
    }
  else if(ops.includes(event.target.id)){}
  input+=event.target.textContent+" ";
  console.log(input);
}
);}
const Rem=document.querySelector("#Rem");
const AC=document.querySelector("#AC");
const equal=document.querySelector("equal");
Rem.addEventListener("click",(event)=>{
  if(input===""){
    return;
  }
  input= input.slice(0, -1);
  console.log(input);
});
AC.addEventListener("click",(event)=>{
  if(input===""){
    return;
  }
  input="";
  console.log(input);
});
equal.addEventListener("click",(event)=>{
  if(input===""){
    return;
  }

});




