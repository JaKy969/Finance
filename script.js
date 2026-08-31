const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark-mode");

    if (themeToggle) {

        themeToggle.checked = true;

    }

}

if (themeToggle) {

    themeToggle.onclick = function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("theme", "dark");

        }

        else {

            localStorage.setItem("theme", "light");

        }

    };

}

const openPopup = document.getElementById("openPopup");

const popup = document.getElementById("popup");

const saveButton = document.getElementById("saveButton");

const cancelButton = document.getElementById("cancelButton");

const activityList = document.getElementById("activityList");

const amountInput = document.getElementById("amount");

if (amountInput) {

    amountInput.addEventListener("input", function () {

        let value = this.value.replace(/\D/g, "");

        value = new Intl.NumberFormat("id-ID").format(value);

        this.value = value;

    });

}

loadData();

if (openPopup) {

    openPopup.onclick = function () {

        popup.style.display = "flex";

    };

}

if (cancelButton) {

    cancelButton.onclick = function () {

        popup.style.display = "none";

        resetForm();

    };

}

if (saveButton) {

    saveButton.onclick = function () {

        const type = document.getElementById("type").value;

        const amount = document.getElementById("amount").value;

        const date = document.getElementById("date").value;

        const note = document.getElementById("note").value;

        if (amount === "" || date === "" || note === "") {

            alert("Isi semua data terlebih dahulu!");

            return;

        }

        const transaction = {

            id: Date.now(),

            type: type,

            amount: amount,

            date: date,

            note: note

        };

        let data = JSON.parse(

            localStorage.getItem("financeData")

        ) || [];

        data.unshift(transaction);

        localStorage.setItem(

            "financeData",

            JSON.stringify(data)

        );

        addCard(transaction);

        updateBalance();

        popup.style.display = "none";

        resetForm();

    };

}

function addCard(transaction) {

    if (!activityList) {

        return;

    }

    const card = document.createElement("div");

    card.classList.add("activity-card");

    if (transaction.type === "Pemasukan") {

        card.classList.add("income-card");

    }

    else {

        card.classList.add("expense-card");

    }

    card.innerHTML = `

        <div class="card-header">

            <h3>
                ${transaction.type}
            </h3>

            <span>
                Rp ${transaction.amount}
            </span>

        </div>

        <div class="card-detail">

            <p>
                <strong>Tanggal:</strong>
                ${transaction.date}
            </p>

            <p>
                <strong>Catatan:</strong>
                ${transaction.note}
            </p>

            <button 
                class="delete-button"
                onclick="deleteTransaction(${transaction.id}, event)"
            >
                Hapus
            </button>

        </div>

    `;

    card.onclick = function () {

        card.classList.toggle("show-detail");

    };

    activityList.prepend(card);

}

function deleteTransaction(id, event) {

    event.stopPropagation();

    let data = JSON.parse(

        localStorage.getItem("financeData")

    ) || [];

    const newData = data.filter(function (item) {

        return String(item.id) !== String(id);

    });

    localStorage.setItem(

        "financeData",

        JSON.stringify(newData)

    );

    event.target.closest(".activity-card").remove();

    updateBalance();

}

function loadData() {

    let data = JSON.parse(

        localStorage.getItem("financeData")

    ) || [];

    data.forEach(function (transaction) {

        addCard(transaction);

    });

    updateBalance();

}

function resetForm() {

    if (amountInput) {

        amountInput.value = "";

    }

    const date = document.getElementById("date");

    const note = document.getElementById("note");

    if (date) {

        date.value = "";

    }

    if (note) {

        note.value = "";

    }

}

function updateBalance() {

    const balanceElement = document.getElementById("balance");

    if (!balanceElement) {

        return;

    }

    let data = JSON.parse(

        localStorage.getItem("financeData")

    ) || [];

    let total = 0;

    data.forEach(function (item) {

        let amount = Number(

            item.amount.replace(/\./g, "")

        );

        if (item.type === "Pemasukan") {

            total += amount;

        }

        else {

            total -= amount;

        }

    });

    const formatted = new Intl.NumberFormat(

        "id-ID"

    ).format(total);

    balanceElement.innerText = "Rp " + formatted;

}

window.onclick = function (event) {

    if (event.target == popup) {

        popup.style.display = "none";

        resetForm();

    }

};