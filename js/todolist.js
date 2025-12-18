const todoList = JSON.parse(localStorage.getItem('lists')) || [{
    name:'Buy Lunch',
    dueDate:'2025-05-10'}, {
    name:'Code',
    dueDate:'2025-17-10'

}]

const completedList = JSON.parse(localStorage.getItem('completed')) || [];

renderTodoList();
renderCompletedList();
function renderTodoList(){
let todoListHTML = '';


todoList.forEach((todoOObject, index) => {
    const { name, dueDate } = todoOObject;
    const html = `
  <div class="todo-row">
    <div class="todo-name">${name}</div>
    <div class="todo-date">${dueDate}</div>

    <div class="todo-actions">
      <button class="delete-todo js-delete-todo">Delete</button>
      <button class="complete-todo js-complete-todo">Complete</button>
    </div>
  </div>
`;

    localStorage.setItem('lists', JSON.stringify(todoList))
    todoListHTML += html;
});

    document.querySelector('.js-result').innerHTML = todoListHTML;

    document.querySelectorAll('.js-delete-todo').forEach((deleteButton, index) => {
        deleteButton.addEventListener('click', () => {
            todoList.splice(index, 1);
            renderTodoList();
            saveStorage();
        })
    })

    document.querySelectorAll('.js-complete-todo').forEach((completeButton, index) => {
        completeButton.addEventListener('click', () => {
            const completedTodo = todoList.splice(index, 1)[0];
            completedList.push(completedTodo);

           document.querySelector('.js-completed-task').innerHTML = `
            <div class="completed-row">
                <span>${completedTodo.name}</span>
                <span>${completedTodo.dueDate}</span>
            </div>
            `;
            
            renderTodoList();
            renderCompletedList();
            saveStorage();
            
        })
   
    })
}

document.querySelector('.js-add-todo').addEventListener('click', () => {
    addTodo();
});

function addTodo() {
    const inputElement = document.querySelector('.js-input');
    const name = inputElement.value
    
    const dateInputElement = document.querySelector('.js-due-date');
    const dueDate = dateInputElement.value

    todoList.push({
        name,
        dueDate
    });
    inputElement.value = '';

    dateInputElement.value = "";

    renderTodoList();

    saveStorage();
}
function renderCompletedList() {
    let completedHTML = '';

    completedList.forEach(todo => {
        completedHTML += `
            <div class="completed-row">
                <span>${todo.name}</span>
                <span>${todo.dueDate}</span>
            </div>
        `;
    });

    document.querySelector('.js-completed-task').innerHTML = completedHTML;
}


function handleKeyDown(event) {
    if (event.key === 'Enter') {
        addTodo();
    }
}

function saveStorage () {
    localStorage.setItem('lists', JSON.stringify(todoList))
    localStorage.setItem('completed', JSON.stringify(completedList));
}