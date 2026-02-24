const players = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson"
];

const getUpperNames = (playerNames) => {
    const newArray = playerNames.map((element) => {
        return element.toUpperCase();
    });

    return newArray;
};

console.log(getUpperNames(players));