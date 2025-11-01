let ti = document.querySelector(".f2");
let inc = document.querySelector(".s2");
let ex = document.querySelector(".s4");
let tod = document.querySelector(".tod");
let inp = document.querySelector(".i1");
let inpp = document.querySelector(".i2");
let bu = document.querySelector(".bu");
let f = document.querySelector("form");

let transactions = JSON.parse(localStorage.getItem("transactions")) || []; // load from local storage
let amount = 0;
let expense = 0;

// Update UI and balance
function updateBalance() {
  let total = 20000 + amount;
  let akri = total - expense;
  if (akri < 0) {
    ti.style.color="red";
  } else {
    ti.style.color="green";
  }
  ti.textContent = `${akri}`;
}

// Render all transactions from array
function renderTransactions() {
  tod.innerHTML = ""; // clear old data
  amount = 0;
  expense = 0;

  transactions.forEach((t) => {
    const box = document.createElement("div");
    box.className = "box";

    const span1 = document.createElement("span");
    span1.className = "pehla";
    span1.textContent = t.name;

    const span2 = document.createElement("span");
    span2.className = "dosra";
    span2.textContent = `${t.amount > 0 ? "+" : "-"}${Math.abs(t.amount)}`;
    span2.style.color = t.amount > 0 ? "green" : "red";

    const btn = document.createElement("button");
    btn.textContent = "x";
    btn.addEventListener("click", () => {
      deleteTransaction(t);
    });

    box.appendChild(btn);
    box.appendChild(span1);
    box.appendChild(span2);
    tod.append(box);

    // update totals
    if (t.amount > 0) amount += t.amount;
    else expense += Math.abs(t.amount);
  });

  inc.textContent = amount;
  inc.style.color="green"
  ex.textContent = expense;
  ex.style.color="red"
  updateBalance();
}

// Save transactions to localStorage
function saveToLocal() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Add new transaction
f.addEventListener("submit", (e) => {
  e.preventDefault();
  let name = inp.value.trim();
  let value = Number(inpp.value);

  if (name === "" || isNaN(value) || inpp.value.trim() === "") return;

  let newTransaction = { name: name, amount: value };
  transactions.push(newTransaction);
  saveToLocal();
  renderTransactions();
  f.reset();
});

// Delete a transaction
function deleteTransaction(t) {
  transactions = transactions.filter((item) => item !== t);
  saveToLocal();
  renderTransactions();
}

// Initial load
renderTransactions();
