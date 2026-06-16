let history = [];
function calculate(operation) {
    let box1 = document.getElementById('num1').value;
    let box2 = document.getElementById('num2').value;
    let screen = document.getElementById('result-value');
    let symbol = "";
    screen.classList.remove('pop');
    void screen.offsetWidth;
    screen.classList.add('pop');
    if (box1 === "" || box2 === "") {
        screen.innerText = "Error: Enter both numbers";
        screen.style.color = red;
        return;
    }
    let a = parseFloat(box1);
    let b = parseFloat(box2);
    let answer = 0;
    screen.style.color = "";
    if (operation === 'add') {
        answer = a + b;
        symbol = "+";
    } 
    else if (operation === 'sub') {
        answer = a - b;
        symbol = "-";
    } 
    else if (operation === 'mult') {
        answer = a * b;
        symbol = "*";
    } 
    else if (operation === 'div') {
        if (b === 0) {
            screen.innerText = "Error: Divide by zero";
            screen.style.color = red;
            return;
        }
        answer = a / b;
        symbol = "/";
    }
    screen.innerText = answer;
    let equation = a + " " + symbol + " " + b + " = " + answer;
    history.push(equation);
    refreshHistoryUI();
}
function toggleHistory() {
    let panel = document.getElementById('history-panel');
    panel.classList.toggle('show');
}
function refreshHistoryUI() {
    let list = document.getElementById('history-list');
    list.innerHTML = "";
    if (history.length === 0) {
        list.innerHTML = "<li style='color: gray;'>No calculations yet.</li>";
        return;
    }
    for (let i = 0; i < history.length; i++) {
        list.innerHTML += "<li>" + history[i] + "</li>";
    }
}
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    let btn = document.getElementById('theme-btn');
    if (document.body.classList.contains('light-mode')) {
        btn.innerText = "Toggle Dark Mode";
    } else {
        btn.innerText = "Toggle Light Mode";
    }
}
