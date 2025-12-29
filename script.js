

let tableNumber = prompt("Enter a table number");
let tableLength = prompt("Enter a length of table");

if (tableNumber == "" || tableLength == "") {
    alert("Please enter a value");
} else {
    let result = "";

    for (let i = 1; i <= tableLength; i++) {
        result = result + tableNumber + " x " + i + " = " + (i * tableNumber) + "\n";
    }

    alert(result);
}


















