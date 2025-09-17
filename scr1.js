let todoItemsContainer = document.getElementById("todoItemsContainer")
let saveButton = document.getElementById("saveButton");
// let todoList = [
//     {
//     text:"Learn HTML",
//     unique: 1

//     },
//     {
//     text:"Learn CSS"
//     ,unique: 2
//     },
//     {
//     text:"Learn JS",
//     unique: 3
//     }
// ]

saveButton.onclick = function(){ //storing values in local storage
    localStorage.setItem("todoList",JSON.stringify(todoList))
}

function getTodoListFromLocalStorage(){ //getting values from local storage
    let stringifiedTodoList = localStorage.getItem("todoList");
    let parsedTodoList = JSON.parse(stringifiedTodoList);
    console.log(parsedTodoList)
    if (parsedTodoList===null){
        return []

    }else{
        return parsedTodoList;
    }
}

let todoList = getTodoListFromLocalStorage();
let todosCount = todoList.length;
let toDoCount = todoList.length;   //Count for objects

//------------------To chane text like line through---------//
function onToDoStatusChanged(checkBoxId,labelId){
    let checkBoxElement = document.getElementById(checkBoxId)
    let labelElement = document.getElementById(labelId)

    labelElement.classList.toggle("checked");   //toggle button
    
}

//-----------------delete function-------------------------//
function onDeleteToDo(todoId){
    let todoElement = document.getElementById(todoId)
    todoItemsContainer.removeChild(todoElement)

    let indexNum = todoList.findIndex(eachItem =>{   //finding the index of list
        let id = "todo"+eachItem.unique;
        if(id === todoId){
            return true
        }else{
            return false
        }
    })
    todoList.splice(indexNum,1);  //remove object from list

}

//---------------adding items to list--------------//
function createAndAppendTodo(todo){
    let checkBoxId = "checkbox" + todo.unique;
    let labelId = "label" + todo.unique;
    let todoId = "todo" + todo.unique;

    let todoElement = document.createElement("li")
    todoElement.classList.add("todo-item-container","d-flex","flex-row")
    todoElement.id = todoId;
    todoItemsContainer.appendChild(todoElement)

    let inputElement = document.createElement("input")
    inputElement.type = "checkbox"
    inputElement.id = checkBoxId
    inputElement.classList.add("checkbox-input")
    inputElement.onclick = function(){
        onToDoStatusChanged(checkBoxId,labelId)
    }
    todoElement.appendChild(inputElement)

    let labelContainer = document.createElement("div")
    labelContainer.classList.add("label-container","d-flex","flex-row")
    todoElement.appendChild(labelContainer)

    let labelElement = document.createElement("label")
    labelElement.classList.add("checkbox-label")
    labelElement.setAttribute("for",checkBoxId)   //set attribue
    labelElement.id = labelId
    labelElement.textContent = todo.text;
    labelContainer.appendChild(labelElement)
    
    let deleteiconElement = document.createElement("div")
    deleteiconElement.classList.add("delete-icon-container")
    labelContainer.appendChild(deleteiconElement)

    let deleteIcon = document.createElement("i")
    deleteIcon.classList.add("far","fa-trash-alt","delete-icon")
    deleteIcon.onclick = function(){
        onDeleteToDo(todoId);
        
    }
    deleteiconElement.appendChild(deleteIcon)
    
}
for (let i of todoList){
    createAndAppendTodo(i)
}
// let todoSaveButton = document.createElement("button");
// todoSaveButton.textContent = "Save";
// todoSaveButton.classList.add("btn","btn-primary","save-button")
// todoSaveButton.onclick = function(){
//     localStorage.setItem("todoList",JSON.stringify(todoList))
// }
// todoItemsContainer.appendChild(todoSaveButton);

//-----------------add button function--------------//
function onAddTodo(){
    let inputContent = document.getElementById("todoUserInput")
    toDoCount = toDoCount +1
    if (inputContent.value===""){
        alert("Enter Valid Text");
        return ;
    }
    let newTodo={
        text:inputContent.value ,
        unique:toDoCount,
        completed:false
    }
    todoList.push(newTodo);
    createAndAppendTodo(newTodo);
    inputContent.value = ""

}
let addTodoButton = document.getElementById("addToDoButton");
addTodoButton.onclick = function(){
    onAddTodo();
}







