const form = document.querySelector("#todoAddForm");
const addInput = document.querySelector("#todoName");
const toDo = document.querySelector(".list-group");
const firstCardBody = document.querySelectorAll(".card-body")[0];
const secondCardBody = document.querySelectorAll(".card-body")[1];
const clearButton = document.querySelector("#clearButton");
const filterInput=document.querySelector("#todoSearch")
let todos = [];

runEvents();
function runEvents() {
    form.addEventListener("submit", addTodo);
    document.addEventListener("DOMContentLoaded", pageLoaded);
    secondCardBody.addEventListener("click", removeFromUI);
    clearButton.addEventListener("click", removeEveryWhere);
    filterInput.addEventListener("keyup",filter);
}


function filter(e){
    
}


function removeEveryWhere() {
    const toDoSiyahisi = document.querySelectorAll(".list-group-item");
    if (toDoSiyahisi.length > 0)
         {
            //ekrandan silmek
        toDoSiyahisi.forEach(function (todo) 
        {
            todo.remove();
        }
    )
    todos=[];
    localStorage.setItem("todos",JSON.stringify(todos))
    }
    else{
        showMessage("warning","Silmək üçü ən azı 1 element olmalıdır")
    }

}


function removeFromUI(e) {
    if (e.target.className === "fa fa-remove") {
        //ekrandan silmek
        const todo = e.target.parentElement.parentElement;
        todo.remove();

        //storageden silmek
        removeFromStorage(todo.textContent);
        showMessage("success", "Your todo deleted")

    }
}


function removeFromStorage(removeTodo) {
    checkStorage();
    
    todos.forEach(function (todo, index) {
        if (removeTodo === todo) {
            todos.splice(index, 1);
        }
        localStorage.setItem("todos", JSON.stringify(todos))
    })
}



function addTodo(e) {

    const inputText = addInput.value.trim();
    if (inputText === null || inputText === "") {
        showMessage("warning", "Zəhmət olmasa dəyər daxil edin")
    }
    else {
        addTodoView(inputText);
        addTodoToStorage(inputText)
        showMessage("success", "Uğurla əlavə olundu")
    }

    e.preventDefault();

}
function pageLoaded() {
    checkStorage();
    todos.forEach(function (todo) {
        addTodoView(todo)


    })
}

function addTodoView(newTodo) {

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.textContent = newTodo;
    const a = document.createElement("a");
    a.className = "delete-item";
    a.href = "#";
    const i = document.createElement("i");
    i.className = "fa fa-remove";

    a.appendChild(i);
    li.appendChild(a);
    toDo.appendChild(li);

    addInput.value = "";
}

function addTodoToStorage(newTodo) {
    checkStorage();
    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
}

function checkStorage() {
    if (localStorage.getItem("todos") === null) {
        todos = [];
    }
    else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
}

function showMessage(type, message) {

    const div = document.createElement("div");
    div.className = `alert alert-${type}`;
    div.textContent = message;
    firstCardBody.appendChild(div);
    setTimeout(function () {
        div.remove()
    }, 2000)
}