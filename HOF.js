const sum = (firstNumber, secondNumber) => {
    return firstNumber + secondNumber;
}

const result = sum(10, 20);

console.log ("sum = ", result);

// HOF
// 1. Hàm nhận một hàm khác làm tham số
function greet(name) {
    return `Hello ${name}`;
}

console.log(greet("Nguyễn Văn A"));

function processUserInput(callback) {
    // callback <=> greet
    const name = "RE";
    console.log(callback(name));
    // Dòng 19 tương đương với đoạn code sau : greet("name");
}

processUserInput(greet);
// 2. Hàm trả về một hàm khác
function multiplier(x) {
    // x = 2
    return function (y) {
        return x * y;
    }
}

const double = multiplier(2);
// double <=> function (y) { return x * y; }
console.log ("double(): ", double(5));

// console.log(double(5)); // Output: 10





