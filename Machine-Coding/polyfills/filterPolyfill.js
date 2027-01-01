Array.prototype.myFilter = function(callback, this){
    if(typeof callback !== "function") {
        throw new TypeError(callback + " is not a function");
    }

    const result = []; //we dont know what length array we should be returning
    for(let i = 0; i < arr.length; i++){
        if( i in arr && callback.call(thisArg, this[i], i, this)){
            result.push(this[i]);
        }
    }
    return result;
};