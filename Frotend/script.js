const form = document.querySelector("#expense-form");
const amount = document.querySelector("#amount");
const description = document.querySelector("#description");
const category = document.querySelector("#category");
const expenseList = document.querySelector("#expense-list");

let editId = null;

const API = "http://localhost:4000/expenses";

// Load Expenses
async function displayExpenses() {
    const response = await fetch(API);
    const expenses = await response.json();

    expenseList.innerHTML = "";
    expenses.forEach(expense => {
        const li = document.createElement("li");
        li.innerHTML = `
        Amount: ${expense.amount},
        Description: ${expense.description},
        Category: ${expense.category}
        `;

        // Edit
        const editBtn = document.createElement("button");
        editBtn.innerText = "Edit";

        editBtn.onclick = () => {
            amount.value = expense.amount;
            description.value = expense.description;
            category.value = expense.category;
            editId = expense.id;
        };

        // Delete
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";

        deleteBtn.onclick = async () => {
            await fetch(`${API}/${expense.id}`, {
                method: "DELETE"
            });
            displayExpenses();
        };

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        expenseList.appendChild(li);
    });
}

// Submit Form

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const expense = {
        amount: amount.value,
        description: description.value,
        category: category.value
    };

    if (editId) {
        await fetch(`${API}/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expense)
        });

        editId = null;

    } else {
        await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expense)
        });

    }
    form.reset();
    displayExpenses();
});

displayExpenses();