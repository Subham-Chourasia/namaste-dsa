function intersectionUsingFilter(arr1, arr2){
    let set = new Set(arr2);
    return arr1.filter((x) => set.has(x));
}