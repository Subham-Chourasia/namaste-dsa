Array,prototype.mymap = function (callback, thisArg){
    if (typeof callback !== "function"){
        throw new TypeError(callback + "is not a function");
    }

    const result = new Array(this.length);
    for(let i = 0; i < this.length; i++){
        if (i in this) {
            result[i] = callback.call(thisArg, this[i], i , this);
        }
    }
    return result;
}
