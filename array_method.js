const number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < number.length; i++) {
    if (number[i] % 2 === 0) {
        continue; 
    }
    console.log(number[i]);
}

// forEach()
// forEach khác for ở chỗ: Không cần biết trước số lần lặp 
// Không thể sử dụng được các từ khoá : continue, break, return 
number.forEach((value, index, array) =>{
    if (number[i] % 2 === 0) {
        return; 
    }
    console.log(value, index, array);

});

// Bài toán: Lọc ra các phần tử chẵn và trả về 1 mảng mới có các phần tử chẵn đó

let newNumber = [];
for (let i = 0; i < number.length; i++) {
    if (number[i] % 2 === 0) {
        newNumber.push(number[i]);
    }
}

console.log("newNumber: ", newNumber);

// filter(): sử dụng để duyệt qua các phần tử của mảng 
// trả về 1 mảng mới có các phần từ thoả mãn điểu kiện 

const resultFiltered = number.filter((element, index, array) => element % 2 === 0);

console.log("resultFiltered: ", resultFiltered);

// Bài toán tìm kiếm trong mảng xem có phần tử nào = 5 ? Nếu có trả về phần tử đầu tiên tìm thấy, nếu không trả về null

for (let i = 0; i < number.length; i++) {
    if (number[i] === 5) {
        console.log(number[i], i);
        break;
    }
}
// find(): duyệt qua các phần tử của mảng, trả về phần tử đầu tiên được tìm thấy 
// nếu không tìm thấy sẽ trả về null
const resultFind = number.find(element => element === 5);

console.log("resultFind: ", resultFind);

// Bài toán: Tạo một mảng mới từ mảng numbers, có các gia strij được 
// format sau: ["Vị trí 1", "Vị trí 2", "Vị trí 3", ...]

let formatNumber = [];
for (let i = 0; i < number.length; i++) {
    formatNumber.push(`Vị trí ${i}`);
}
console.log("formatNumber: ", number);

// map(): srw dụng để duyệt qua các phần tử của mảng 
// tả về 1 màng mói có số lượng phần từ bằng với số lưuonjg phần tử của mảng cũ
// (nhưng đã được định dạng, tinh chỉnh)

const mapNumber = number.map((element) => `Vị trí ${element}`);

console.log("mapNumber: ", mapNumber);

const scores = [8, 6, 9, 10, 15];

// Bài toán: Kiểm tra xem lớp CNTT7 có học tốt không? Điều kiện
// Tất cả các điểm số của sinh viên cần phải >= 5
// Nếu thoả mãn thì trả về true, nếu không thoả mã thì trả về false

const checkRusult = () => {
    let flag = true;
    for (let i = 0; i < scores.length; i++) {
        if (scores[i] < 5) {
            flag = false;
        }
    }
    return flag;
};

console.log("checkRusult: ", checkRusult());

// every(): duyệt qua các phần tử của mảng, trả về true
// nếu tất cả điều kiện thoả mãn, trả về false khi 1 điều kiện bị sai

// some(): duyệt qua các phần tử của mảng, trả về true nếu chỉ cần 1 điều kiện
// thoả mãn, trả về false khi tất cả điều kiện bị sai

const result = scores.every(score => score >= 5);

console.log("result: ", result);

// Bài toán: Tính tổng các phần tử trong mảng numbers
let total = 0;
for (let i = 0; i < number.length; i++) {
    total += number[i];
}

// Khi i = 0 => total = 0 + 1 = 1
// Khi i = 1 => total = 1 + 2 = 3
// Khi i = 2 => total = 3 + 3 = 6

// reduce(): duyệt qua các phần tử của mảng, trả về 1 giá trị duy nhất
const resultTotal = number.reduce((previousValue, currentValue) => {
    return previousValue + currentValue;
},0 );

console.log("resultTotal: ", resultTotal);
