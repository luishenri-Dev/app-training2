const form = document.getElementById('form');
const list = document.getElementById('list');
const balance = document.getElementById('balance');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let saldoInicial = parseFloat(localStorage.getItem('saldoInicial')) || 0;

let chart;

// Trocar abas
function trocarAba(id) {
  document.querySelectorAll('.aba').forEach(el => el.classList.remove('ativa'));
  document.getElementById(id).classList.add('ativa');
}

// Atualizar UI
function updateUI() {
  list.innerHTML = '';

  let total = saldoInicial;
  let entradas = 0;
  let saidas = 0;

  transactions.forEach((t, index) => {
    const li = document.createElement('li');
    li.classList.add(t.type);

    li.innerHTML = `
      ${t.description} - R$ ${t.amount}
      <button onclick="remove(${index})">❌</button>
    `;

    list.appendChild(li);

    if (t.type === 'entrada') {
      total += t.amount;
      entradas += t.amount;
    } else {
      total -= t.amount;
      saidas += t.amount;
    }
  });

  balance.innerText = total.toFixed(2);

  atualizarGrafico(entradas, saidas);

  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Adicionar transação
form.addEventListener('submit', e => {
  e.preventDefault();

  const description = document.getElementById('description').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const type = document.getElementById('type').value;

  transactions.push({ description, amount, type });

  form.reset();
  updateUI();
});

// Remover
function remove(index) {
  transactions.splice(index, 1);
  updateUI();
}

// Saldo inicial
function definirSaldo() {
  saldoInicial = parseFloat(document.getElementById('saldoInicial').value) || 0;
  localStorage.setItem('saldoInicial', saldoInicial);
  updateUI();
}

// Gráfico de colunas
function atualizarGrafico(entradas, saidas) {
  const ctx = document.getElementById('grafico').getContext('2d');

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Entradas', 'Saídas'],
      datasets: [{
        label: 'Financeiro',
        data: [entradas, saidas],
        backgroundColor: ['#22c55e', '#ef4444']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

// Inicializar
updateUI();