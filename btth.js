const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];

// Chức năng 1: In ra danh sách cầu thủ theo định dạng: ["Nguyễn Văn A (FM): 10 bàn tháng"]

const viewListSquads = (squads) => { 
    const newSquads = squads.map((element) => {
        // Destructing 
        // const [name, goals, position] = element;
        // console.log("name - goals - position: ", name, goals, position);
        console.log("name: ", element[0]);
        console.log("goals: ", element[1]);
        console.log("position: ", element[2]);
        return `${element[0]} (${element[2]}): ${element[1]} bàn thắng`; 
    });
    return newSquads;
};

console.log("Danh sách cầu thủ:", viewListSquads(squad));

// Chức năng 2: Tìm kiếm cầu thủ (Sử dụng find)
const findPlayer = (squads, playerName) => {
    const resultSearch = squads.find(element => {
        const playerName = element[0];
        if(playerName.toUpperCase() === name.toUpperCase()) {
                return `${element[0]} (${element[2]}): ${element[1]} bàn thắng`; 
            }
    });
    return resultSearch;
    };

    if (findPlayer(squad, "Nguyen Van A")) {
        console.log("Kết quả tìm kiếm: ", findPlayer(squad, "Nguyen Van A"));
    } else {
        console.log("Không tìm thấy cầu thủ này");
    }
console.log(" Kết quả tìm kiếm: ", findPlayer(squad, "Nguyen Van A"));

// Chức năng 3: Lọc cầu thủ theo vị trí (Sử dụng filter)
const filterPosition = (squads, position) => {
    if (position !== "FW" && 
        position !== "MF" && 
        position !== "DF" && 
        position !== "GK"
    ){
        console.log("Vị trí không hợp lệ");
        return;
    } else {
         return squads.filter(element => {
            const positionName = element[2];
            return positionName.toUpperCase() === position.toUpperCase();
    } );
}
};

console.log(filterPosition(squad, "FW"));

// Chức năng 4: Thống kê tổng bàn thắng (Sử dụng reduce)
const totalGoals = (squads) => {
    const totalGoals = squads.reduce((previousValue, currentValue) => {
        console.log("previousValue: ", previousValue);
        const goalsPlayer = currentValue[1];
        return previousValue + goalsPlayer;
    }, 0);
};

console.log("Tổng số bàn thắng của đội là: ", totalGoals(squads));

// Chức năng 5: Kiểm tra hiệu suất (Sử dụng some và every)
const checkPlayer = (squads) => {

    const resultSome = squads.some((element) => {
        const goalsPlayer = element[1];
        return goalsPlayer === 0;
    });

    if (resultSome) {
        console.log("Có cầu thủ chưa ghi bàn");
    }

    const resultEvery = squads.every((element) => {
        const goalsPlayer = element[1];
        return goalsPlayer > 0;
    });

    if (resultEvery) {
        console.log("Tất cả cầu thủ đều đã ghi bàn");
    }
};

checkPlayer(squad); 

