
function isAnagram(str1, str2) {

    str1 = str1.toLowerCase();
    str2 = str2.toLowerCase();
    let arr1 = str1.split("");
    let arr2 = str2.split("");
    arr1.sort();
    arr2.sort();
    let sortedStr1 = arr1.join("");
    let sortedStr2 = arr2.join("");
    return sortedStr1 === sortedStr2;
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));
