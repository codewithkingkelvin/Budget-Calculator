let totalBudget = 0;
let totalExpenses = 0;

// Elements
const budgetInput = document.getElementById("budget-input");
const expenseTitle = document.getElementById("expense-title");
const expenseAmount = document.getElementById("expense-amount");

const budgetValue = document.getElementById("budget-value");
const expenseValue = document.getElementById("expense-value");
const balanceValue = document.getElementById("balance-value");

const expenseList = document.getElementById("expense-list");

// Add Budget
document.getElementById("add-budget").addEventListener("click", () => {
  let value = parseFloat(budgetInput.value);

  if (isNaN(value) || value <= 0) {
    alert("Enter a valid budget \nOr you don't have any money ? 😂");
    return;
  }

  totalBudget = value;
  budgetValue.textContent = "₦" + totalBudget;

  updateBalance();
  budgetInput.value = "";
});

// Add Expense
document.getElementById("add-expense").addEventListener("click", () => {
  let title = expenseTitle.value;
  let amount = parseFloat(expenseAmount.value);

  if (title === "" || isNaN(amount) || amount <= 0) {
    alert("Enter valid expense details");
    return;
  }

  totalExpenses += amount;
  expenseValue.textContent = "₦" + totalExpenses;

  // Add to list
  let div = document.createElement("div");
  div.innerHTML = `<span>${title}</span><span>₦${amount}</span>`;
  expenseList.appendChild(div);

  updateBalance();

  expenseTitle.value = "";
  expenseAmount.value = "";
});

// Update Balance
function updateBalance() {
  let balance = totalBudget - totalExpenses;
  balanceValue.textContent = "₦" + balance;

  if (balance < 0) {
    balanceValue.style.color = "red";
  } else {
    balanceValue.style.color = "green";
  }
}
