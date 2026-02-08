let chart;

function calculate() {
  const n = +document.getElementById("n").value;
  const d = +document.getElementById("d").value;

  const k1 = +document.getElementById("k1").value / 100;
  const k2 = +document.getElementById("k2").value / 100;
  const k3 = +document.getElementById("k3").value / 100;
  const k4 = +document.getElementById("k4").value / 100;

  // Місячні
  const Dtotal = n * d;
  const Dfood = Dtotal * k1;
  const Dconfectionery = Dfood * k2;
  const Dcandy = Dconfectionery * k3;
  const Dcaramel = Dcandy * k4;

  // Річні
  const yearly = [
    Dtotal * 12,
    Dfood * 12,
    Dconfectionery * 12,
    Dcandy * 12,
    Dcaramel * 12
  ];

document.getElementById("results").innerHTML = `
  <h3>Місячні показники</h3>

  <p>Загальний місячний дохід населення: <strong>${Dtotal.toLocaleString()} грн</strong></p>
  <p>Витрати на продукти харчування (K1): <strong>${Dfood.toLocaleString()} грн</strong></p>
  <p>Витрати на кондитерські вироби (K2): <strong>${Dconfectionery.toLocaleString()} грн</strong></p>
  <p>Витрати на цукерки (K3): <strong>${Dcandy.toLocaleString()} грн</strong></p>
  <p>Витрати на карамельні цукерки (K4): <strong>${Dcaramel.toLocaleString()} грн</strong></p>

  <hr>

  <h3>Річні показники</h3>

  <p>Загальний річний дохід населення: <strong>${(Dtotal * 12).toLocaleString()} грн</strong></p>
  <p>Витрати на продукти харчування (K1): <strong>${(Dfood * 12).toLocaleString()} грн</strong></p>
  <p>Витрати на кондитерські вироби (K2): <strong>${(Dconfectionery * 12).toLocaleString()} грн</strong></p>
  <p>Витрати на цукерки (K3): <strong>${(Dcandy * 12).toLocaleString()} грн</strong></p>
  <p>Витрати на карамельні цукерки (K4): <strong>${(Dcaramel * 12).toLocaleString()} грн</strong></p>

  <hr>

  <p><strong>Місячна місткість ринку:</strong> ${Dcaramel.toLocaleString()} грн</p>
  <p><strong>Річна місткість ринку:</strong> ${(Dcaramel * 12).toLocaleString()} грн</p>
`;


  drawChart(
    [Dtotal, Dfood, Dconfectionery, Dcandy, Dcaramel],
    yearly
  );
}

function drawChart(monthData, yearData) {
  const ctx = document.getElementById("chart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "Загальний дохід",
        "Продукти",
        "Кондитерські",
        "Цукерки",
        "Карамель"
      ],
      datasets: [
        {
          label: "Місячні, грн",
          data: monthData,
          backgroundColor: "#6a5af9"
        },
        {
          label: "Річні, грн",
          data: yearData,
          backgroundColor: "#c7bfff"
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom"
        },
        datalabels: {
          anchor: "end",
          align: "top",
          formatter: value => value.toLocaleString(),
          font: {
            size: 11,
            weight: "bold"
          }
        }
      },
      scales: {
        y: {
          ticks: {
            callback: value => value.toLocaleString()
          }
        }
      }
    },
    plugins: [ChartDataLabels]
  });
}
