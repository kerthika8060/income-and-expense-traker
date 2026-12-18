let transactions = [];

const form = document.getElementById("transactionForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let description = document.getElementById("description").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;

    if (description === "" || amount <= 0 || type === "" || category === "" || date === "") {
        document.getElementById("errorMessage").innerText = "Please fill all fields correctly!";
        return;
    }

    let transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

    transactions.push(transaction);

    form.reset();

    document.getElementById("errorMessage").innerText = "";

    displayTransactions();

    updateSummary();

});

function displayTransactions() {

    let list = document.getElementById("transactionList");

    list.innerHTML = "";

    if (transactions.length === 0) {
        list.innerHTML = "<p>No transactions yet!</p>";
        return;
    }

    transactions.forEach(function(transaction) {

        let item = document.createElement("div");

        item.innerHTML = `
            <h3>${transaction.description}</h3>
            <p>Amount: ₹${transaction.amount}</p>
            <p>Type: ${transaction.type}</p>
            <p>Category: ${transaction.category}</p>
            <p>Date: ${transaction.date}</p>
            <button onclick="deleteTransaction(${transaction.id})">Delete</button>
            <hr>
        `;

        list.appendChild(item);

    });

}

function updateSummary() {

    let income = 0;
    let expense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    let balance = income - expense;

    document.getElementById("totalIncome").innerText = "₹" + income;
    document.getElementById("totalExpense").innerText = "₹" + expense;
    document.getElementById("balance").innerText = "₹" + balance;

}

function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    displayTransactions();

    updateSummary();

}