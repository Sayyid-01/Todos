const todo_name = document.getElementById("name");
const todo_description = document.getElementById("description");
const todo_add = document.getElementById("add");
const incompleteList = document.getElementById("incomplete-list");
const completeList = document.getElementById("complete-list");

const api_URL = "https://crudcrud.com/api/c13963b9f66d44f5ae0a3016edddd96e";

todo_add.addEventListener("click", addTodo);

function addTodo(event) {
    event.preventDefault();

    const todo = {
        name: todo_name.value,
        description: todo_description.value,
        completed: false
    };

    axios.post(`${api_URL}/todo`, todo)
        .then((response) => {
            showTodo(response.data);
            todo_name.value = "";
            todo_description.value = "";
        })
        .catch((error) => console.error(error));
}

function showTodo(todo) {
    const li = document.createElement("li");
    li.id = todo._id;

    li.innerHTML = `
        <span>${todo.name}</span>
        <span>${todo.description}</span>
        ${
            !todo.completed
                ? `<button class="complete_btn">Complete</button>`
                : ""
        }
        <button class="delete_btn">Delete</button>
    `;
    if (todo.completed) {
        completeList.appendChild(li);
    } else {
        incompleteList.appendChild(li);
    }
    const completeBtn = li.querySelector(".complete_btn");
    if (completeBtn) {
        completeBtn.addEventListener("click", () => completeTodo(todo));
    }

    const deleteBtn = li.querySelector(".delete_btn");
    deleteBtn.addEventListener("click", () => deleteTodo(todo._id, li));

}

function completeTodo(todo) {
    const todo_Details = {
        name: todo.name,
        description: todo.description,
        completed: true
    };

    axios.put(`${api_URL}/todo/${todo._id}`, todo_Details)
        .then(() => {
            document.getElementById(todo._id).remove();
            todo.completed = true;
            showTodo(todo);
        })
        .catch((error) => console.log(error));
}

function deleteTodo(id, element) {
    axios.delete(`${api_URL}/todo/${id}`)
        .then(() => {
            element.remove();
        })
        .catch((error) => console.log(error));
}


window.addEventListener("DOMContentLoaded", () => {
    axios.get(`${api_URL}/todo`)
        .then((response) => {
            response.data.forEach(todo => {
                showTodo(todo);
            });
        })
        .catch((error) => {
            console.log(error);
        });
});