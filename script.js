const transactionForm = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const transactionList = document.getElementById("transaction-list");

const totalIncomeElement = document.getElementById("total-income");
const totalExpenseElement = document.getElementById("total-expense");
const balanceElement = document.getElementById("balance");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Update the summary
function updateSummary() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    totalIncomeElement.textContent =
        "₹" + totalIncome.toFixed(2);

    totalExpenseElement.textContent =
        "₹" + totalExpense.toFixed(2);

    balanceElement.textContent =
        "₹" + (totalIncome - totalExpense).toFixed(2);
}

// Display transactions
function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            "<li>No transactions added yet.</li>";
    }

    transactions.forEach(function(transaction) {
        const li = document.createElement("li");

        const details = document.createElement("span");
        details.textContent =
            transaction.description + " - ₹" +
            transaction.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        li.appendChild(details);
        li.appendChild(deleteButton);

        transactionList.appendChild(li);
    });
}

// Add a new transaction
transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    saveTransactions();
    updateSummary();
    displayTransactions();

    transactionForm.reset();
});

// Delete a transaction
function deleteTransaction(id) {
    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    updateSummary();
    displayTransactions();
}

// Show saved transactions when page opens
updateSummary();
displayTransactions();