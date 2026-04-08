function binarySearch(arr, target) {
  let low = 0;
  let high = 0;
  while (arr[high] !== undefined) high++;
  high = high - 1;

  while (low <= high) {
    let mid = (low + high) / 2 | 0; // Bitwise OR for integer division
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
