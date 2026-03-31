// finding elements
const todoForm = document.querySelector('.todo-form');
const todoInput = document.querySelector('#inputTodo');
const todoLists = document.querySelector('#lists');
const messageElement = document.querySelector('#message');

// createTodo
const createTodo = (todoId, todoValue) => {
    const todoElement = document.createElement('li');
    todoElement.id = todoId;
    todoElement.classList.add('li-style');
    todoElement.innerHTML = `
        <span> ${todoValue} </span>
        <span> 
            <button class="btn" id="deleteButton"> 
                 <i class="fas fa-trash"></i>
            </button> 
        </span>
    `;
    todoLists.appendChild(todoElement);

    // delete task
    const deleteButton = todoElement.querySelector('#deleteButton');
    deleteButton.addEventListener('click', deleteTodo);
}

// delete todo 
const deleteTodo = (event) => {
    const selectedTodo = event.target.parentElement.parentElement.parentElement;

    todoLists.removeChild(selectedTodo);
    showMessage('task deleted', 'danger');

    // deleted task from localStorage
    let todos = getTodosFromLocalStorage();
    todos = todos.filter((todo) => todo.todoId !== selectedTodo.id);
    localStorage.setItem('mytodos', JSON.stringify(todos));
}

// localStorage function
const getTodosFromLocalStorage = () => {
    return localStorage.getItem('mytodos') ?
        JSON.parse(localStorage.getItem('mytodos')) : [];
}

// showMessage
const showMessage = (text, status) => {
    messageElement.textContent = text;
    messageElement.classList.add(`bg-${status}`);

    setTimeout(() => {
        messageElement.textContent = '';
        messageElement.classList.remove(`bg-${status}`);
    }, 1000)
}

// addTodo function
const addTodo = (event) => {
    event.preventDefault();
    const todoValue = todoInput.value;

    // unique id genarate
    const todoId = Date.now().toString();

    // create todo item (todo + deleteicon)
    createTodo(todoId, todoValue);

    // show message popup after adding task
    showMessage('Task added', 'success');

    // adding todo in localStorage
    const todos = getTodosFromLocalStorage();
    todos.push({ todoId, todoValue });
    localStorage.setItem('mytodos', JSON.stringify(todos));

    todoInput.value = '';
}


// adding listener
todoForm.addEventListener('submit', addTodo)

// loadTodos
const loadTodos = () => {
    const todos = getTodosFromLocalStorage();
    todos.map((todo) => createTodo(todo.todoId, todo.todoValue));
}

// reload workf
window.addEventListener('DOMContentLoaded', loadTodos)