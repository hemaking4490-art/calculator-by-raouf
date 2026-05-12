let screen = document.getElementById("screen");

function addValue(value){
    screen.value += value;
}

function clearScreen(){
    screen.value = "";
}

function deleteLast(){
    screen.value = screen.value.slice(0, -1);
}

function calculate(){
    screen.value = eval(screen.value);
}

function darkMode(){
    document.body.classList.add("dark-mode");
}

function lightMode(){
    document.body.classList.remove("dark-mode");
}
