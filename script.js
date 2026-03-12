let expenses = [];

// Load saved data when page loads
let savedExpenses = localStorage.getItem("expenses");

if (savedExpenses) {
  expenses = JSON.parse(savedExpenses);
  updateExpenseList();
}

// Handle form submission
document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();

  let description = document.getElementById("description").value;
  let amount = Number(document.getElementById("amount").value);

  let unique_id = Date.now();

  expenses.push({
    description: description,
    amount: amount,
    unique_id: unique_id,
  });

  localStorage.setItem("expenses", JSON.stringify(expenses));

  updateExpenseList();
  document.getElementById("form").reset();
});

// Update Transaction List
function updateExpenseList() {
  let expenseList = document.getElementById("list");
  expenseList.innerHTML = "";

  expenses.forEach(function (expense) {
    let li = document.createElement("li");
    li.className = "list-group-item";

    li.textContent = `${expense.description}: $${expense.amount}`;

    let deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger btn-sm float-end";
    deleteBtn.textContent = "Delete";

    li.appendChild(deleteBtn);
    expenseList.appendChild(li);

    deleteButton(deleteBtn, expense.unique_id);
  });

  calculateTotal();
}

// Delete Transaction
function deleteButton(button, id) {
  button.addEventListener("click", function () {
    expenses = expenses.filter(function (expense) {
      return expense.unique_id !== id;
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    updateExpenseList();
  });
}

// Calculate Balance, Income, Expense
function calculateTotal() {
  let total = expenses
    .map(function (expense) {
      return expense.amount;
    })
    .reduce(function (sum, amount) {
      return sum + amount;
    }, 0);

  let income = expenses
    .filter(function (expense) {
      return expense.amount > 0;
    })
    .reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0);

  let expense = expenses
    .filter(function (expense) {
      return expense.amount < 0;
    })
    .reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0);

  document.getElementById("balance").textContent = `$${total.toFixed(2)}`;
  document.getElementById("income").textContent = `$${income.toFixed(2)}`;
  document.getElementById("expenses").textContent =
    `$${Math.abs(expense).toFixed(2)}`;
}
