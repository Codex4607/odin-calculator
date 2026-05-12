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
