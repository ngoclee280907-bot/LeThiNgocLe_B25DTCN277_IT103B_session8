const players = [
  "Messi - Forward - 25 - 15",
  "Ronaldo - Forward - 30 - 10",
  "Neymar - Forward - 18 - 20",
  "De Bruyne - Midfielder - 8 - 25",
  "Kante - Midfielder - 2 - 5",
  "Van Dijk - Defender - 5 - 3",
  "Alisson - Goalkeeper - 0 - 1",
];

function reportTopPerformers(minPerformance, players) {

  let total = 0;

  for (let i = 0; i < players.length; i++) {

    const parts = players[i].split(" - ");

    const name = parts[0];
    const goals = Number(parts[2]);
    const assists = Number(parts[3]);

    const performance = goals + assists;

    if (performance >= minPerformance) {
      console.log(name + ": " + performance);
      total += performance;
    }
  }

  console.log("Tổng hiệu suất: " + total);

  return total;
}

reportTopPerformers(30, players);
reportTopPerformers(20, players);
reportTopPerformers(50, players);