

function getNumber() {
    let tableNumber = document.getElementById("enterNumber").value;
    let tableLength = document.getElementById("tableLength").value;

    let result = "";

    if (tableNumber == "" || tableLength == "") {
        document.getElementById("result").innerHTML = "Please enter both values!";
        return;
    }

    for (let i = 1; i <= tableLength; i++) {
        result += `${tableNumber} x ${i} = ${i * tableNumber} <br>`;
    }

    document.getElementById("result").innerHTML = result;
}


















