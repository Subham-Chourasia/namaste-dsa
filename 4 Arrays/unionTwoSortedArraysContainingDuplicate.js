
function unionTwoSortedArrays(arr1, arr2) {
    let i = 0, j = 0;
    let arr = [];

    while (i < arr1.length && j < arr2.length) {
        let value;

        if (arr1[i] <= arr2[j]) {
            value = arr1[i];
            i++;
        } else {
            value = arr2[j];
            j++;
        }

        if (arr.length === 0 || arr[arr.length - 1] !== value) {
            arr.push(value);
        }
    }

    while (i < arr1.length) {
        if (arr.length === 0 || arr[arr.length - 1] !== arr1[i]) {
            arr.push(arr1[i]);
        }
        i++;
    }

    while (j < arr2.length) {
        if (arr.length === 0 || arr[arr.length - 1] !== arr2[j]) {
            arr.push(arr2[j]);
        }
        j++;
    }

    return arr;
}

console.log(
    unionTwoSortedArrays(
        [1,1,1,2,3,4,5,5,6,7,7,7,7],
        [2,2,3,4,5,5,6,6,7,9]
    )
);
