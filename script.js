const valores = {
  'full-blindagem': 93000,
  'full-sem': 66800,

  'chk-turbo': 5700,
  'chk-whells': 3200,
  'chk-customw': 1400,
  'chk-smoke': 950,
  'chk-tint': 950,
  'chk-neoncol': 950,
  'chk-head': 950,
  'chk-xenon': 950,
  'chk-livery': 300,
  'chk-plate': 2200,

  'chk-externoSul': 700,
  'chk-externoNorte': 1200,
  'chk-kitdrift': 12500,
  'chk-rastreador': 12500
};

let acumuladoRepasse = 0;

let counters = {
  reparo: 0, pneu: 0, nitro: 0, kit: 0, pneuVend: 0, chave: 0
};

function updateItem(item, value) {
  counters[item] += value;
  if (counters[item] < 0) counters[item] = 0;
  document.getElementById(`cnt-${item}`).textContent = counters[item];
  updateAll();
}

function updateAll() {
  let total = 0;

  // Checkboxes fixos
  for (const id in valores) {
    const checkbox = document.getElementById(id);
    if (checkbox && checkbox.checked) total += valores[id];
  }

  // Dropdowns
  total += parseInt(document.getElementById("sel-motor").value);
  total += parseInt(document.getElementById("sel-freio").value);
  total += parseInt(document.getElementById("sel-transmissao").value);
  total += parseInt(document.getElementById("sel-suspensao").value);
  total += parseInt(document.getElementById("sel-blindagem").value);

  // Sliders
  total += document.getElementById("rng-cosmetic").value * 1200;
  document.getElementById("val-cosmetic").textContent = document.getElementById("rng-cosmetic").value;
  total += document.getElementById("rng-respray").value * 1400;
  document.getElementById("val-respray").textContent = document.getElementById("rng-respray").value;
  total += document.getElementById("rng-neon").value * 950;
  document.getElementById("val-neon").textContent = document.getElementById("rng-neon").value;

  // Serviços internos
  total += counters.reparo * 300;
  total += counters.pneu * 125;

  // Vendas
  total += counters.nitro * 7500;
  total += counters.chave * 600;

  // Desconto de parceria (30%)
  const parceria = document.getElementById("chk-parceria").checked;
  if (parceria) {
    total *= 0.7;
  }

  // Atualiza total
  document.getElementById("totalDisplay").textContent =
    `R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;

  // Cálculo de repasse (10% sobre vendas)
  const repasseCheckbox = document.getElementById("chk-repasse");
  const repasseDiv = document.getElementById("repasseDisplay");

  if (repasseCheckbox.checked) {
    let valorNitro = counters.nitro * 7500;
    let valorChave = counters.chave * 600;

    let somaRepassavel = valorNitro + valorChave;

    // aplica desconto se parceria ativa
    if (parceria) somaRepassavel *= 0.7;

    let valorRepasse = somaRepassavel * 0.10;

    repasseDiv.style.display = "block";
    repasseDiv.textContent =
      `Repassar (10% sobre vendas): R$ ${valorRepasse.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
  } else {
    repasseDiv.style.display = "none";
  }
}

function resetAll() {
  // Desmarca todos os checkboxes
  for (const id in valores) {
    const el = document.getElementById(id);
    if (el) el.checked = false;
  }

  // Reseta selects
  ['sel-motor', 'sel-freio', 'sel-transmissao', 'sel-suspensao', 'sel-blindagem']
    .forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "0";
    });

  // Reseta sliders
  ['rng-cosmetic', 'rng-respray', 'rng-neon'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = 0;
    document.getElementById(`val-${id.split('-')[1]}`).textContent = "0";
  });

  // Reseta counters
  for (const key in counters) {
    counters[key] = 0;
    const el = document.getElementById(`cnt-${key}`);
    if (el) el.textContent = "0";
  }

  // Desmarca opções especiais
  document.getElementById("chk-parceria").checked = false;
  document.getElementById("chk-repasse").checked = false;

  // Zera valores exibidos
  document.getElementById("totalDisplay").textContent = "R$ 0,00";
  document.getElementById("repasseDisplay").style.display = "none";
  document.getElementById("repasseDisplay").textContent = "Repassar: R$ 0,00";
  
}


// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("input, select").forEach(el => {
    el.addEventListener("input", updateAll);
  });
  updateAll();
});

function acumularRepasse() {
  const parceria = document.getElementById("chk-parceria").checked;

  let valorNitro = counters.nitro * 7500;
  let valorChave = counters.chave * 700;

  let somaRepassavel = valorNitro + valorChave;

  if (parceria) somaRepassavel *= 0.7;

  let valorRepasse = somaRepassavel * 0.10;

  acumuladoRepasse += valorRepasse;

  document.getElementById("repasseAcumuladoDisplay").textContent =
    `Acumulado de repasse: R$ ${acumuladoRepasse.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}
