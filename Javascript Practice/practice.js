class Student {
    constructor(name){
        this.name = name;
    }

    greet(){
        console.log("Hello "+this.name);
    }
}


const student = new Student("sakib")


student.greet()