function trapWater(heights) {
  let left = 0, right = 0;
  while (heights[right] !== undefined) right++;
  right--;

  let leftMax = 0, rightMax = 0, total = 0;
  while (left < right) {
    if (heights[left] < heights[right]) {
      if (heights[left] >= leftMax) leftMax = heights[left];
      else total += leftMax - heights[left];
      left++;
    } else {
      if (heights[right] >= rightMax) rightMax = heights[right];
      else total += rightMax - heights[right];
      right--;
    }
  }
  return total;
}
