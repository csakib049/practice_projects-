class student{
    constructor(name,id){
        this.name=name;//instance variable
        this.id=id;
    }

    calculate(){ //instance method
        let a=23; // local variable 

        console.log("Hi there my name is ",this.name);
        console.log("Hi there my ID is ",this.id);
        console.log("the local variable is :",a);
    }
}

// creating an object 

const s1 = new student("sakib",390);

s1.calculate();