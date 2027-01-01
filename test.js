function leadersInArray(arr){
    if(arr.length == 0) return false;
    let index = 0;
    for(let i = 0; i < arr.length - 1; i++){
        console.log(arr[index], "arr[index]");
        if(arr[index] < arr[i + 1]){
            index = i + 1;
        }
    }

    return arr.slice(index, arr.length);
}

console.log(leadersInArray([-3, 4, 1, -4, -5]));