// Given an array nums of size n, return the majority element.

// The majority element is the element that appears more than ⌊n / 2⌋ times. You may assume that the majority element always exists in the array.

// Example 1:

// Input: nums = [3,2,3]
// Output: 3
// Example 2:

// Input: nums = [2,2,1,1,1,2,2]
// Output: 2
function majorityElement(arr){
    let map = new Map();
    let majorityElem = 0;
    let majorityKey;
    for(let i = 0; i < arr.length; i++){
        if(map.has(arr[i])){
            let val = map.get(arr[i]);
            map.set(arr[i], ++val);
        } else{
            map.set(arr[i], 1);
        }
    }
    for([key, val] of map){
        if(val > majorityElem){
            majorityKey = key;
            majorityElem = val;
        }
    }

    return majorityKey;
}

    console.log(majorityElement([2,2,1,3,4,5,6,5,3,3]));
