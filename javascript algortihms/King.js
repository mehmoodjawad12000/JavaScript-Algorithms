let arr = [1, 0.5, 2, 3, 4, 5, 6, 7, 8, 99, 78];

let largest = arr[0];
let smallest = arr[0];

for (let i = 1; i < arr.length; i++) {
    // If the current element is bigger than our champion, update 'largest'
    if (arr[i] > largest) {
        largest = arr[i];
    }
    
    // If the current element is smaller than our champion, update 'smallest'
    if (arr[i] < smallest) {
        smallest = arr[i];
    }
}

console.log("The largest number is:", largest);
console.log("The smallest number is:", smallest);