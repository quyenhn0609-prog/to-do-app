// Lấy các phần tử DOM
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Hàm thêm công việc mới
function addTask() {
    const taskText = todoInput.value.trim();

    // Nếu input trống thì không làm gì cả
    if (taskText === '') return;

    // Tạo phần tử li mới
    const li = document.createElement('li');
    li.innerHTML = `<span>${taskText}</span>`;

    // Thêm vào danh sách ul
    todoList.appendChild(li);

    // Xóa nội dung ô input sau khi thêm thành công
    todoInput.value = '';
}

// Lắng nghe sự kiện khi click nút Thêm
addBtn.addEventListener('click', addTask);

// Thêm tính năng nhấn phím Enter để thêm cho tiện dụng
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});