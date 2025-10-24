function Analyzenumbers(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new Error("");
  }

  const peersNumbers = numbers.filter(num => num % 2 === 0);
  const oddsNumbers = numbers.filter(num => num % 2 !== 0);

  peersNumbers.sort((a, b) => a - b);
  oddsNumbers.sort((a, b) => b - a);

  const average = arr =>
    arr.length ? arr.reduce((sum, n) => sum + n, 0) / arr.length : 0;

  const peersAverage = average(peersNumbers);
  const oddsAverage = average(oddsNumbers);

  return {
    peers: peersNumbers,
    Odds: oddsNumbers,
    moyPeers: peersAverage,
    moyOdds: oddsAverage
  };
}

const result = Analyzenumbers([9, 3, 5, 2, 8, 10, 1, 4, 7]);

console.log("Peers :", result.peers);
console.log("Odds :", result.Odds);
console.log("MoyPeers :", result.moyPeers.toFixed(2));
console.log("MoyOdds :", result.moyOdds.toFixed(2));
