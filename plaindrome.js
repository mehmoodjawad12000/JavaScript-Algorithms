function isPalindrome(str) {
    str = str.toLowerCase(); // ignore case
    let length = str.length;

    for (let i = 0; i < length / 2; i++) {
        if (str[i] !== str[length - 1 - i]) {
            return false;
        }
    }

    return true;
}

console.log(isPalindrome("jawad")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("Madam")); // true