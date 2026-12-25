let expenses = [];
let monthlyBudget = 5000;

function saveData() {
    localStorage.setItem("dailyExpenses", JSON.stringify(expenses));
    localStorage.setItem("monthlyBudget", String(monthlyBudget));
}

function loadData() {
    let savedExpenses = localStorage.getItem("dailyExpenses");
    let savedBudget = localStorage.getItem("monthlyBudget");

    if (savedExpenses) {
        expenses = JSON.parse(savedExpenses);
    }
    if (savedBudget !== null) {
        monthlyBudget = Number(savedBudget);
    }

    document.getElementById("budgetInput").value = monthlyBudget;
    renderExpenses();
}

function setBudget() {
    let budgetValue = Number(document.getElementById("budgetInput").value);
    let errorMsg = document.getElementById("errorMsg");

    if (isNaN(budgetValue) || budgetValue < 0 || document.getElementById("budgetInput").value.trim() === "") {
        errorMsg.textContent = "Please enter a valid monthly budget.";
        return;
    }

    errorMsg.textContent = "";
    monthlyBudget = budgetValue;
    saveData();
    updateSummary();
}

function addExpense() {
    let nameInput = document.getElementById("expenseName");
    let amountInput = document.getElementById("expenseAmount");
    let categorySelect = document.getElementById("expenseCategory");
    let errorMsg = document.getElementById("errorMsg");

    let name = nameInput.value.trim();
    let amount = Number(amountInput.value);
    let category = categorySelect.value;

    if (name === "" || isNaN(amount) || amount <= 0) {
        errorMsg.textContent = "Please enter a valid expense name and amount.";
        return;
    }

    errorMsg.textContent = "";

    let newExpense = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(newExpense);
    saveData();

    nameInput.value = "";
    amountInput.value = "";
    renderExpenses();
}

function deleteExpense(id) {
    expenses = expenses.filter(function (item) {
        return item.id !== id;
    });
    saveData();
    renderExpenses();
}

function updateSummary() {
    let total = 0;
    let highest = null;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
        if (highest === null || expenses[i].amount > highest.amount) {
            highest = expenses[i];
        }
    }

    let remaining = monthlyBudget - total;

    document.getElementById("totalExpense").textContent = "₹" + total;

    let remainingEl = document.getElementById("remainingBalance");
    remainingEl.textContent = (remaining < 0 ? "-₹" + Math.abs(remaining) : "₹" + remaining);
    remainingEl.style.color = remaining < 0 ? "#dc2626" : "#16a34a";

    let highestEl = document.getElementById("highestExpense");
    if (highest === null) {
        highestEl.textContent = "None";
    } else {
        highestEl.textContent = highest.name + " (₹" + highest.amount + ")";
    }
}

function renderExpenses() {
    let filter = document.getElementById("filterCategory").value;
    let listEl = document.getElementById("expenseList");
    let emptyMsg = document.getElementById("emptyMsg");

    listEl.innerHTML = "";

    let visibleExpenses = expenses.filter(function (item) {
        return filter === "All" || item.category === filter;
    });

    for (let i = 0; i < visibleExpenses.length; i++) {
        let item = visibleExpenses[i];

        let li = document.createElement("li");
        li.className = "expense-item";

        let infoDiv = document.createElement("div");
        infoDiv.className = "expense-info";

        let titleSpan = document.createElement("span");
        titleSpan.className = "expense-title";
        titleSpan.textContent = item.name;

        let catSpan = document.createElement("span");
        catSpan.className = "expense-cat";
        catSpan.textContent = item.category;

        infoDiv.appendChild(titleSpan);
        infoDiv.appendChild(catSpan);

        let rightDiv = document.createElement("div");
        rightDiv.className = "expense-right";

        let amountSpan = document.createElement("span");
        amountSpan.className = "expense-amount";
        amountSpan.textContent = "₹" + item.amount;

        let delBtn = document.createElement("button");
        delBtn.className = "delete-btn";
        delBtn.textContent = "Delete";
        delBtn.onclick = function () {
            deleteExpense(item.id);
        };

        rightDiv.appendChild(amountSpan);
        rightDiv.appendChild(delBtn);

        li.appendChild(infoDiv);
        li.appendChild(rightDiv);
        listEl.appendChild(li);
    }

    if (visibleExpenses.length === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
    }

    updateSummary();
}

loadData();
