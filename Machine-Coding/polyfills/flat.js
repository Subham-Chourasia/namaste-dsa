Array.prototype.myFlat = function (depth = 1){
    const result = [];
    const flatten = (arr, d) => {
        for(const item of arr){
            if(Array.isArray(item) && d > 0){
                flatten(item, d-1);
            } else {
                result.push(item);
            }
        }
    }
    flatten(this, depth);
    return result;
}