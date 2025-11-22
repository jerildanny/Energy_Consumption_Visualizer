//-----------------------------------------------------
// REAL-TIME ENERGY CONSUMPTION CHART
//-----------------------------------------------------

let realtimeCtx = document.getElementById("realtimeChart").getContext("2d");

let realTimeValues = [];
let labels = [];

let realtimeChart = new Chart(realtimeCtx, {
    type: "line",
    data: {
        labels: labels,
        datasets: [{
            label: "Energy Usage (Watts)",
            data: realTimeValues,
            borderWidth: 2,
            fill: false
        }]
    }
});

// Auto update every 2 seconds
setInterval(() => {
    let newPower = Math.floor(Math.random() * 200) + 50;

    document.getElementById("currentUsage").innerText = newPower + " W";

    let timeNow = new Date().toLocaleTimeString();

    if (realTimeValues.length > 10) {
        realTimeValues.shift();
        labels.shift();
    }

    realTimeValues.push(newPower);
    labels.push(timeNow);

    realtimeChart.update();

}, 2000);


//-----------------------------------------------------
// 7-DAY HISTORICAL DATA CHART
//-----------------------------------------------------

let historyCtx = document.getElementById("historyChart").getContext("2d");

let historyChart = new Chart(historyCtx, {
    type: "bar",
    data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [{
            label: "Daily Consumption (kWh)",
            data: [4.2, 5.1, 4.7, 3.9, 6.0, 5.3, 4.8],
            borderWidth: 1
        }]
    }
});
