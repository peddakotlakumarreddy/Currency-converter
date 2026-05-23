// ===============================
// 🌙 DARK MODE
// ===============================

function toggleTheme() {

    document.body.classList.toggle(
        "dark-mode"
    );

}

// ===============================
// 🔄 SWAP CURRENCIES
// ===============================

function swapCurrencies() {

    let from =
    document.getElementById(
        "fromCurrency"
    );

    let to =
    document.getElementById(
        "toCurrency"
    );

    let temp = from.value;

    from.value = to.value;
    to.value = temp;

}

// ===============================
// 💱 CONVERT CURRENCY
// ===============================

async function convertCurrency() {

    let amount =
    document.getElementById(
        "amount"
    ).value;

    let from =
    document.getElementById(
        "fromCurrency"
    ).value;

    let to =
    document.getElementById(
        "toCurrency"
    ).value;

    // Validation
    if(amount === "" || amount <= 0){

        alert(
            "Please enter valid amount"
        );

        return;

    }

    // API URL
    let url =
    `https://api.exchangerate-api.com/v4/latest/${from}`;

    try {

        let response =
        await fetch(url);

        let data =
        await response.json();

        let rate =
        data.rates[to];

        let converted =
        (amount * rate).toFixed(2);

        // Show result
        document.getElementById(
            "result"
        ).innerText =
        `${amount} ${from} = ${converted} ${to}`;

        // Rate info
        document.getElementById(
            "rateInfo"
        ).innerText =
        `1 ${from} = ${rate} ${to}`;

        // Add history
        addToHistory(
            `${amount} ${from} → ${converted} ${to}`
        );

    }

    catch(error){

        alert(
            "Error fetching exchange rates"
        );

    }

}

// ===============================
// 📜 HISTORY
// ===============================

function addToHistory(text) {

    let historyList =
    document.getElementById(
        "historyList"
    );

    let li =
    document.createElement("li");

    li.innerText = text;

    historyList.prepend(li);

}