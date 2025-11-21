let todos = [];

const listElement = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

loadData();
render();

function newTodo() {
    const text = prompt("Введіть нове завдання:");

    if (text && text.trim() !== "") {
        const newTodoItem = {
            id: Date.now(),
            text: text,
            isChecked: false
        };

        todos.push(newTodoItem);
        console.log('Added task:', newTodoItem);
        render();
    }
}

function renderTodo(todo) {
    const textClass = todo.isChecked ? 'text-success text-decoration-line-through' : '';
    const checkedAttr = todo.isChecked ? 'checked' : '';

    return `
    <li class="list-group-item">
        <input type="checkbox" 
               class="form-check-input me-2" 
               id="${todo.id}" 
               ${checkedAttr} 
               onchange="checkTodo(${todo.id})" />
        <label for="${todo.id}">
            <span class="${textClass}">${todo.text}</span>
        </label>
        <button class="btn btn-danger btn-sm float-end" onclick="deleteTodo(${todo.id})">delete</button>
    </li>
    `;
}

function render() {
    const html = todos.map(todo => renderTodo(todo)).join('');
    listElement.innerHTML = html;
    updateCounter();
    saveData();
}

function updateCounter() {
    itemCountSpan.innerText = todos.length;
    const uncheckedCount = todos.filter(todo => !todo.isChecked).length;
    uncheckedCountSpan.innerText = uncheckedCount;
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    render();
}

function checkTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, isChecked: !todo.isChecked };
        }
        return todo;
    });
    render();
}

function saveData() {
    localStorage.setItem('myTodos', JSON.stringify(todos));
}

function loadData() {
    const data = localStorage.getItem('myTodos');
    if (data) {
        todos = JSON.parse(data);
    } else {
        todos = [
            { id: 1, text: "Вивчити HTML", isChecked: true },
            { id: 2, text: "Вивчити CSS", isChecked: true },
            { id: 3, text: "Вивчити JavaScript", isChecked: false }
        ];
    }
}