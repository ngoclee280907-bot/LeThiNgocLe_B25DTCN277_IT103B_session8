const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo - Forward - 30 - 10 - 38",
    "Neymar - Forward - 18 - 20 - 32",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 36",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 37",
];

const reportByPosition = (players) => {
    const formattedPlayers = players.map((item) => {
        const parts = item.split(" - ");
        return {
            name: parts[0],
            position: parts[1],
            goals: Number(parts[2]),
            assists: Number(parts[3]),
            matches: Number(parts[4])
        };
    });

    const filteredPlayers = formattedPlayers.filter(player => player.goals >= 5);

    const groupedArray = [];

    filteredPlayers.forEach((player) => {
        const group = groupedArray.find(item => item.position === player.position);

        if (group === undefined) {
            groupedArray.push({
                position: player.position,
                count: 1,
                totalGoals: player.goals,
                totalAssists: player.assists,
                totalMatches: player.matches
            });
        } else {
            group.count = group.count + 1;
            group.totalGoals = group.totalGoals + player.goals;
            group.totalAssists = group.totalAssists + player.assists;
            group.totalMatches = group.totalMatches + player.matches;
        }
    });

    console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");

    let totalTeamGoals = 0;

    groupedArray.forEach((group) => {
        const performance = ((group.totalGoals + group.totalAssists) / group.totalMatches).toFixed(2);
        totalTeamGoals = totalTeamGoals + group.totalGoals;

        console.log("\n" + group.position + ":");
        console.log("- Số cầu thủ: " + group.count);
        console.log("- Tổng bàn thắng: " + group.totalGoals);
        console.log("- Tổng kiến tạo: " + group.totalAssists);
        console.log("- Tổng số trận: " + group.totalMatches);
        console.log("- Trung bình hiệu suất/trận: " + performance);
    });

    console.log("\n------------------------");
    console.log("Tổng bàn thắng toàn đội : " + totalTeamGoals);
};

reportByPosition(players);