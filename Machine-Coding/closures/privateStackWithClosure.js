function StackWithClosure(){
    let arr = [];
    return {
        pop(){
            return arr.pop();
        },
        push(elem){
            arr.push(elem);
        },
        peek(){
            return arr[arr.length - 1];
        },
        size(){
            return arr.length;
        }
    }
}
const privateStackWithClosure = StackWithClosure();
privateStackWithClosure.push(5);
privateStackWithClosure.push(7);
console.log(privateStackWithClosure.pop());
console.log(privateStackWithClosure.peek());
privateStackWithClosure.push(9);
privateStackWithClosure.push(10);
console.log(privateStackWithClosure.size());

console.log(privateStackWithClosure.peek());
console.log(privateStackWithClosure.pop());

