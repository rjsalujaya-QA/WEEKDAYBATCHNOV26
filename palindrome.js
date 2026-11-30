
let str = "madam";
function reverseString(str) {

  
    let characters = str.split("");
    let reversed = "";
    for (let i = characters.length - 1; i >= 0; i--) {  
        reversed = reversed + characters[i];
    }
    return reversed;
}
function isPalindrome(str) {

    let reversed = reverseString(str);
    if (str === reversed) {
        return true;
    } else {
        return false;
    }
}

console.log("Original String: " + str);
console.log("Reversed String: " + reverseString(str));
console.log("Palindrome: " + isPalindrome(str));