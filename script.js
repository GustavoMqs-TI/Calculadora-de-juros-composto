// ===============================
// FUNÇÃO: FORMATA MOEDA EM BR
// ===============================
function formatarMoeda(valor) {
    valor = valor.replace(/\D/g, ""); // remove tudo que não é número

    if (valor.length === 0) return "0,00";

    if (valor.length < 3) valor = valor.padStart(3, "0");

    let int = valor.slice(0, -2);
    let dec = valor.slice(-2);

    int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return int + "," + dec;
}

// ===============================
// LIMPA CAMPO AO CLICAR
// ===============================
function limparCampo(campo) {
    campo.addEventListener("focus", () => {
        campo.dataset.editando = "1";
        campo.value = "";
    });

    campo.addEventListener("blur", () => {
        campo.dataset.editando = "0";

        if (campo.value.trim() === "") {
            campo.value = "0,00";
            return;
        }

        campo.value = formatarMoeda(campo.value);
    });
}

// ===============================
// CONFIGURA CAMPO COM MÁSCARA
// ===============================
function configurarMoeda(campo) {
    campo.addEventListener("input", () => {
        if (campo.dataset.editando === "1") return;
        campo.value = formatarMoeda(campo.value);
    });
}

// ===============================
// FORMATAR RESULTADO BR
// ===============================
function formatarBR(valor) {
    return valor
        .toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// ===============================
// CAMPOS
// ===============================
const valorInicial = document.getElementById("valorInicial");
const aporte = document.getElementById("aporte");
const taxa = document.getElementById("taxa");
const periodo = document.getElementById("periodo");
const periodoTipo = document.getElementById("periodoTipo");
const periodoUnidade = document.getElementById("periodoUnidade");

limparCampo(valorInicial);
configurarMoeda(valorInicial);

limparCampo(aporte);
configurarMoeda(aporte);

// limpa taxa ao clicar
taxa.addEventListener("focus", () => {
    taxa.value = "";
});

// ===============================
// BOTÃO LIMPAR
// ===============================
document.getElementById("limpar").addEventListener("click", () => {
    valorInicial.value = "0,00";
    aporte.value = "0,00";
    taxa.value = "0.00";
    periodo.value = 1;

    document.getElementById("resultado").style.display = "none";
});

// ===============================
// BOTÃO CALCULAR
// ===============================
document.getElementById("calcular").addEventListener("click", () => {

    let pv = parseFloat(valorInicial.value.replace(/\./g, "").replace(",", "."));
    let ap = parseFloat(aporte.value.replace(/\./g, "").replace(",", "."));
    let taxaNum = parseFloat(taxa.value.replace(",", "."));

    if (isNaN(pv)) pv = 0;
    if (isNaN(ap)) ap = 0;
    if (isNaN(taxaNum)) taxaNum = 0;

    if (periodoTipo.value === "anual") {
        taxaNum = (1 + taxaNum / 100) ** (1 / 12) - 1;
    } else {
        taxaNum = taxaNum / 100;
    }

    let meses = periodoUnidade.value === "anos"
        ? periodo.value * 12
        : periodo.value;

    meses = parseInt(meses);

    let montante =
        pv * Math.pow(1 + taxaNum, meses) +
        ap * ((Math.pow(1 + taxaNum, meses) - 1) / taxaNum);

    if (!isFinite(montante)) montante = 0;

    let totalAportado = pv + ap * meses;
    let rendimento = montante - totalAportado;

    document.getElementById("resultado").style.display = "block";
    document.getElementById("valorFinal").textContent = "R$ " + formatarBR(montante);
    document.getElementById("rendimento").textContent = "R$ " + formatarBR(rendimento);
    document.getElementById("aportado").textContent = "R$ " + formatarBR(totalAportado);
});


// ===============================
// TEMA CLARO / ESCURO
// ===============================
document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;
    const themeBtn = document.getElementById("themeBtn");

    // aplica tema salvo
    const saved = localStorage.getItem("theme");

    if (saved === "light") {
        body.classList.add("light-theme");
        themeBtn.textContent = "🌞";
    } else {
        body.classList.remove("light-theme");
        themeBtn.textContent = "🌙";
    }

    // alterna tema
    themeBtn.addEventListener("click", () => {
        const isLight = body.classList.toggle("light-theme");

        themeBtn.textContent = isLight ? "🌞" : "🌙";
        localStorage.setItem("theme", isLight ? "light" : "dark");

        themeBtn.classList.remove("spin");
        themeBtn.offsetWidth; // reflow
        themeBtn.classList.add("spin");
    });

});
