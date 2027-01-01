// Given an integer array nums, return a list of all the leaders in the array.

// A leader in an array is an element whose value is strictly greater than all elements to its right in the given array. The rightmost element is always a leader. The elements in the leader array must appear in the order they appear in the nums array.

// Example 1:
// Input: nums = [1, 2, 5, 3, 1, 2]

// Output: [5, 3, 2]

// Explanation:

// 2 is the rightmost element, 3 is the largest element in the index range [3, 5], 5 is the largest element in the index range [2, 5]

// Example 2:
// Input: nums = [-3, 4, 5, 1, -4, -5]

// Output: [5, 1, -4, -5]

// Explanation:

// -5 is the rightmost element, -4 is the largest element in the index range [4, 5], 1 is the largest element in the index range [3, 5] and 5 is the largest element in the range [2, 5]

function leadersInArray(arr){
    // if(arr.length == 0) return false;
    let index = 0;
    console.log(index, "hjellllo");
    for(let i = 0; i < arr.length - 1; i++){
        console.log(arr[index], "arr[index]");
        if(arr[index] < arr[i + 1]){
            index = i + 1;
        }
    }
    return index;
}

console.log(leadersInArray[1, 2, 5, 3, 1, 2]);