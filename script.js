// Proste dane na sztywno:
const data = [
  { month: "Styczeń", sales: 1200 },
  { month: "Luty",    sales: 1800 },
  { month: "Marzec",  sales: 1500 },
];

// Konfiguracja wykresu:
const labels = data.map(row => row.month);
const values = data.map(row => row.sales);

const ctx = document.getElementById("myChart");

new Chart(ctx, {
  type: "bar", // słupkowy
  data: {
    labels,
    datasets: [
      {
        label: "Sprzedaż (PLN)",
        data: values,
      },
    ],
  },
  options: {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Sprzedaż miesięczna",
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Miesiąc",
        },
      },
      y: {
        title: {
          display: true,
          text: "Sprzedaż",
        },
      },
    },
  },
});