let num = [1,2,4,5,6];

let evenNum= num.filter(val=>{
    if(val%2==0)return val; 
})


console.log(evenNum);



let num2=[1,2,3,4,5];

let evennum2=num.filter(val=>{return val%2===0});

console.log(evennum2);