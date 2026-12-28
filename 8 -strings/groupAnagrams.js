function groupAnagrams(strs){
    let map = new Map();
    for(let str of strs){
        let key = str.split("").sort().join(""); // this will sort alphabetically each string
        if(!map.has(key)){
            map.set(key, []);
        }
        map.get(key).push(str);
    }
    return Array.from(map.values());
}