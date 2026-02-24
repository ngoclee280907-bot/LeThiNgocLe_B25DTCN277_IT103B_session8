function sayHello(name) {
    console.log(`Hello, ${name}!`);
}

function processUserInput(callback) {
    const name = "RE";
    callback(name);
}

processUserInput(sayHello);

setInterval(() => {
    console.log("Running...: ");
}, 1000);
