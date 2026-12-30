// function intersectionOfTwoArrays(arr1, arr2){
//     let arr = []; 
//     let largestArr, smallArr;
//     if(arr1.length > arr2.length){
//         largestArr = arr1;
//         smallArr = arr2;
//     } else{
//         largestArr = arr2;
//         smallArr = arr1;
//     }
//     for(let i = 0; i< largestArr.length; i++){
//         if(smallArr.includes(largestArr[i]) && !arr.includes(largestArr[i])){
//             arr.push(largestArr[i]);
//         }
//     }
//     return arr;
// }

console.log(intersectionOfTwoArrays([4,9,5], [9,4,8]));
//no duplicate element
//element which is in both arr1 and arr2;


function intersectionOfTwoArrays(arr1, arr2){
    let set1 = new Set(arr1);
    console.log(set1, "Set111");
    let result = new Set();
    for(const num of new Set(arr2)){
        if(set1.has(num)){
            result.add(num);
        }
    }
    return [...result];
}