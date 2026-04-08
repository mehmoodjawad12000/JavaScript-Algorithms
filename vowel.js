function vowel_remove(v) {
    let arr = ['a','e','i','o','u','A','E','I','O','U'];
    v = v.split("");

    for (let i = 0; i < v.length; i++) {
        if (arr.includes(v[i])) {
            v.splice(i, 1);
            i--; // important!
        }
    }

    return v.join("");
}
console.log(vowel_remove("jawad"));