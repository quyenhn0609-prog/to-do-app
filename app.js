const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

function addTask() {
    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');

    // Thêm nội dung văn bản công việc kèm theo nút xóa [X]
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" style="background-color: #dc3545; padding: 3px 8px; font-size: 12px;">X</button>
    `;

    // Lắng nghe sự kiện xóa ngay khi nút xóa của item này được click
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', function() {
        todoList.removeChild(li);
    });

    todoList.appendChild(li);
    todoInput.value = '';
}

addBtn.addEventListener('click', addTask);
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});