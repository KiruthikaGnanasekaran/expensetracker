let transactions = JSON.parse(sessionStorage.getItem("transactions")) || [];

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");
const listEl = document.getElementById("transaction-list");

const usernameInput = document.getElementById("usernameInput");
const greeting = document.getElementById("greeting");
const saveNameBtn = document.getElementById("saveNameBtn");

// Load stored name (Will reset when tab closes)
window.onload = () => {
    const storedName = sessionStorage.getItem("userName");

    if (storedName) {
        greeting.textContent = `Hi, ${storedName} 👋`;
        usernameInput.style.display = "none";
        saveNameBtn.style.display = "none";
    }
};

saveNameBtn.addEventListener("click", () => {
    const name = usernameInput.value.trim();

    if (name !== "") {
        greeting.textContent = `Hi, ${name} 👋`;
        sessionStorage.setItem("userName", name);
        usernameInput.style.display = "none";
        saveNameBtn.style.display = "none";
    }
});

function updateUI() {
    listEl.innerHTML = "";
    let income = 0, expense = 0;

    transactions.forEach((t, index) => {
        const item = document.createElement("li");
        item.classList.add("transaction", t.type);
        item.innerHTML = `
            ${t.desc} - ₹${t.amount}
            <button onclick="deleteTransaction(${index})">❌</button>
        `;
        listEl.appendChild(item);

        if (t.type === "income") income += t.amount;
        else expense += t.amount;
    });

    incomeEl.innerText = `₹${income}`;
    expenseEl.innerText = `₹${expense}`;
    balanceEl.innerText = `₹${income - expense}`;

    sessionStorage.setItem("transactions", JSON.stringify(transactions));
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
}

document.getElementById("add-transaction").addEventListener("click", () => {
    const desc = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!desc || !amount) {
        alert("Please enter valid values!");
        return;
    }

    transactions.push({ desc, amount, type });
    updateUI();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
});

updateUI();

// Theme toggle (Dark mode will also reset)
const modeText = document.getElementById("mode-text");
const toggle = document.getElementById("theme-toggle");

// Load stored theme (from session)
if (sessionStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.checked = true;
    modeText.textContent = "Dark Mode 🌙";
}

toggle.addEventListener("change", () => {
    if (toggle.checked) {
        document.body.classList.add("dark");
        modeText.textContent = "Dark Mode 🌙";
        sessionStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark");
        modeText.textContent = "Light Mode ☀️";
        sessionStorage.setItem("theme", "light");
    }
});
