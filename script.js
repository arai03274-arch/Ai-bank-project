let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

document.getElementById("username").innerText = "Welcome, " + user.username;
document.getElementById("balance").innerText = "Balance: ₹" + user.balance;

function go(page) {
    window.location.href = page;
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}
async function loadData(type) {
    let res = await fetch("../data/investment.json");
    let data = await res.json();

    let items = data[type];

    let labels = ["1Y", "2Y", "3Y", "4Y", "5Y"];

    let datasets = items.map(item => ({
        label: item.name,
        data: item.returns,
        borderWidth: 2
    }));

    // GRAPH
    new Chart(document.getElementById("chart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: datasets
        }
    });

    // LIST
    let list = document.getElementById("list");
    list.innerHTML = "";

    items.forEach(item => {
        let div = document.createElement("div");
        div.className = "box";
        div.innerText = item.name;

        div.onclick = () => {
            localStorage.setItem("selected", JSON.stringify(item));
            window.location.href = "stock.html";
        };

        list.appendChild(div);
    });
}