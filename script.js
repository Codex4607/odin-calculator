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
  if(num2!=0){
  return num1/num2;
  }
  else{
    return "undefined";
  }
}

function operate(op,num1,num2){
  num1=Number(num1);
  num2=Number(num2);
    if(op==='+'){
    return add(num1,num2);
  }
  else if(op==='-'){
    return sub(num1,num2);
  }
  else if(op==='×'){
    return mult(num1,num2);
  }
  else if(op==='÷'){
    return divide(num1,num2);
  }
}

function updateDisplay(){
  if((num1+op+num2)==""){
    display.textContent="0";
  }
  else{
  display.textContent=num1+op+num2;
  }
}
const digitbtns=document.querySelectorAll(".digit");
const opbtns=document.querySelectorAll(".op button:not(#equal)");
const buttons=document.querySelectorAll("button");
let num1 = "";
let op = "";
let num2 = "";
const display=document.querySelector(".display");
updateDisplay();
for (const button of buttons){
  button.addEventListener("click",(event)=>{
    if(Array.from(digitbtns).includes(event.target)){
      if(op==""){
        num1+=event.target.textContent;
        updateDisplay();
      }
      else{
        num2+=event.target.textContent;
        updateDisplay();
      }
    } 
    else if(Array.from(opbtns).includes(event.target)){
      if(op==="" && num1===""){
        num1+="0";
        op+=event.target.textContent;
        updateDisplay();
      }
      else if(op===""){
        op=event.target.textContent;
        updateDisplay();
      }
      else if(op!==""){
        if(num2!=""){
        num1=String(operate(op,num1,num2));
        op=event.target.textContent;
        num2="";
        updateDisplay();

      }
      else{
          op=event.target.textContent;
          updateDisplay();
        }
      

    }  }
    else if(event.target.id==="AC"){
      num1="";
      num2="";
      op="";
      updateDisplay();
    }
    else if(event.target.id==="Rem"){
      if(num2!==""){
        num2=num2.slice(0,-1);
        updateDisplay();
      }
      else if(op!==""){
        op="";
        updateDisplay();
      }
      else{
        num1=num1.slice(0,-1);
        updateDisplay();
      }
    }
    else if(event.target.id==="equal"){
      if(op!=="" && num2!==""){
        num1=String(operate(op,num1,num2));
        op="";
        num2="";
        updateDisplay();
      }
    }
    else if(event.target.id==="decimal"){
      if(op!=""){
        if(num2===""){
          num2+="0";
        }
        if(!num2.includes(".")){
        num2+=event.target.textContent;
        updateDisplay();
        }
      }
      else{
       if(num1==""){
        num1+="0";
      }
      if(!num1.includes(".")){
        num1+=event.target.textContent;
        updateDisplay();
      }
    }}
    
  })
}


