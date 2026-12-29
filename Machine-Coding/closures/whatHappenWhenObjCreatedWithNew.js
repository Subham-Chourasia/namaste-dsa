function Person(name){
    this.name = name
}

Person.prototype.greet = function(){
    return `Hi i m ${this.name}`;
}

function myNewPerson(Constructor, ...args){
    const obj = {}; // step1 an empty object is created
    //step 2 the object protoype gets linked to constructor prototype
    const proto = Constructor.prototype;
    if(isObject(proto)){
        Object.setPrototypeOf(obj, proto);
    }

    // this inside the constructor is the  object we created
    const result = Constructor.apply(obj, args);

    return isObject(result) ? result : obj;
}

function isObject(value){
    return (typeof value === "object" && value != null || typeof value === "function");
}

const a = new Person("Subham");
const b = myNewPerson(Person, "Subham");

console.log(a.greet());
console.log(b.greet());
console.log(b instanceof Person);
