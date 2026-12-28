function moveZerosToEnd(arr){

    let i = 0;

    for(let j =  1; j < arr.length; j++){
        if(arr[i] == 0 && arr[j] != 0 ){
            [arr[i], arr[j]] = [arr[j], arr[i]];
            i++;
        }
    }
    return arr;
}

console.log(moveZerosToEnd([1,0,8]));


function moveZerosToEnd(arr){
    let i = 0;
    for(let j =  0; j < arr.length; j++){
        if(arr[j] != 0 ){
            [arr[i], arr[j]] = [arr[j], arr[i]];
            i++;
        }
    }
    return arr;
}
//note here if i and j both are zero we swap the same element and j keeps moving on encountering non zero
console.log(moveZerosToEnd([1,0,8,1,1,0,0,0,0,1]));