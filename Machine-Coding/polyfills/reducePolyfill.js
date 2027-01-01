Array.prototype.reduce = function (callback, initialValue){
    if(typeof callback !== "function") {
        throw new TypeError(callback + " is not a function");
    }

    let acc, startIndex;
    let fixedLength = this.length;
    if (arguments.length >= 2){
        acc = initialValue;
        startIndex = 0;
    } else {
        //No initial value-- use first element and skip holes
        let found = false; // check that array has eleemnts and acc can be initialised
        for(let i = 0; i < fixedLength; i++){
            if(i in this){
                acc = this[i];
                startIndex = i + 1;
                found = true;
                break;
            }
        }
        if(!found){
            throw new TypeError("Reduce of empty array with no initial value");
        }
    }

    for(let i = startIndex; i < fixedLength; i++){
        if(i in this){
            acc = callback(acc, this[i],i, this);
        }
    }
    return acc;
}






// For [7].myReduce((a, b) => a + b):

// fixedLength is 1 and no initial value.
// In the first loop, i = 0 exists, so acc = 7 and startIndex = 1.
// The last loop starts with i = 1 and checks 1 < 1, which is false, so the body is skipped.
// It returns 7.