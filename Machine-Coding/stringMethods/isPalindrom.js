function isPalindrome(str){
    const clean = str.toLowerCase().replace(/[^a-z0-9]/g,""); // removes anything which is not intger or alphabet

    let left = 0, right = clean.length - 1;
    while(left < right){
        if(left[i] !== right[i]){
            return false;
        }
        left++;
        right--;
    }
    return true;
}


// Time Complexity (TC): O(n)
// Breakdown:
// Operation	Time Complexity
// toLowerCase()	O(n)
// replace()	O(n)
// Two-pointer while loop	O(n/2) = O(n)
// Therefore:
// \[
// O(n)+O(n)+O(n)=\boxed{O(n)}
// \]