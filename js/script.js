
// Array to store todo list items
// Each item is an object with 'task' and 'date' properties
let todoList = [];

function validateForm() {
    const todoInput = document.getElementById('todo-input').value;
    const dateInput = document.getElementById('date-input').value;

    // Check if inputs are empty
    if (todoInput === '' || dateInput === '') {
        alert('Please fill in both fields.');
    } else {
        // Add the todo item if inputs are valid
        addTodo(todoInput, dateInput);
        // Clear the input fields
        document.getElementById('todo-input').value = '';
        document.getElementById('date-input').value = '';
    }
}

function addTodo(todo, date) {
    // Create a new todo item object
    const todoItem = {
        task: todo,
        date: date
    };

    // Add the new item to the todoItems array
    todoList.push(todoItem);

    // Display the updated todo list
    displayTodos();

}

function displayTodos() {
    const todoListElement = document.getElementById('todo-list');
    todoListElement.innerHTML = ''; // Clear the list before displaying

    // Loop through each todo item and create a list item element
    todoList.forEach((item, index) => {
        todoListElement.innerHTML += `<div class = "text-gray-700 text-xl">${item.task} - ${item.date}</div>` 
    });
}

function clearTodos() {
    // Clear the todo list array
    todoList = [];
    
    // Clear the displayed todo list
    displayTodos();

}

function filterTodos() {
    const filterText = prompt('Enter a keyword to filter todos:');
    
    if (filterText) {
        const filteredTodos = todoList.filter(item => item.task.includes(filterText));
        
        // Display the filtered todos
        const todoListElement = document.getElementById('todo-list');
        todoListElement.innerHTML = ''; // Clear the list before displaying
        
        filteredTodos.forEach(item => {
            todoListElement.innerHTML += `<div class = "text-gray-700 text-xl">${item.task} - ${item.date}</div>`;
        });
    }
}