function getHint(secret, guess) {
  let bulls = 0, cows = 0;
  let sCount = [0,0,0,0,0,0,0,0,0,0];
  let gCount = [0,0,0,0,0,0,0,0,0,0];

  for (let i = 0; secret[i] !== undefined; i++) {
    if (secret[i] === guess[i]) {
      bulls++;
    } else {
      sCount[secret[i] - '0']++;
      gCount[guess[i] - '0']++;
    }
  }

  for (let j = 0; j < 10; j++) {
    // Manual min calculation
    cows += (sCount[j] < gCount[j]) ? sCount[j] : gCount[j];
  }
  return bulls + "A" + cows + "B";
}
