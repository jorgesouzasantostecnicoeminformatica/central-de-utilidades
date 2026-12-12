
// FORMATAÇÃO DE VALORES EM REAIS
const formatarMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

// FUNÇÃO PARA MOSTRAR RESULTADOS NA PÁGINA
function mostrarResultado(elemento, linhas, tipo = "") {
    elemento.className = "resultado";

    if (tipo) {
        elemento.classList.add(tipo);
    }

    elemento.replaceChildren();

    linhas.forEach((linha, indice) => {
        if (indice > 0) {
            elemento.appendChild(document.createElement("br"));
        }

        elemento.appendChild(document.createTextNode(linha));
    });
}

// FUNÇÃO PARA LER OS VALORES DOS CAMPOS
function obterNumero(id) {
    const campo = document.getElementById(id);
    const valor = campo.value.trim();

    if (valor === "") {
        return NaN;
    }

    return Number(valor);
}

// ========================================
// 1. CALCULADORA DE DESCONTOS
// ========================================

function calcularDesconto(preco, percentual) {
    const economia = preco * percentual / 100;
    const precoFinal = preco - economia;

    return {
        economia,
        precoFinal
    };
}

document.getElementById("form-descontos")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const preco = obterNumero("preco");
        const desconto = obterNumero("percentual-desconto");

        const resultado = document.getElementById("resultado-descontos");

        if (!Number.isFinite(preco) ||
            !Number.isFinite(desconto) ||
            preco <= 0 || desconto < 0 || desconto > 100) {

            mostrarResultado(resultado, [
                "Informe valores válidos.",
                "O desconto deve estar entre 0 e 100%."
            ], "erro");

            return;
        }

        const calculo = calcularDesconto(preco, desconto);

        mostrarResultado(resultado, [
            "RESULTADO DO DESCONTO",
            "Preço original: " + formatarMoeda.format(preco),
            "Desconto: " + desconto + "%",
            "Valor economizado: " + formatarMoeda.format(calculo.economia),
            "Preço final: " + formatarMoeda.format(calculo.precoFinal)
        ], "sucesso");
    });


// ========================================
// 2. CALCULADORA DE PARCELAS
// ========================================

function calcularParcela(valorTotal, quantidade) {
    return valorTotal / quantidade;
}

document.getElementById("form-parcelas")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const valor = obterNumero("valor-compra");
        const parcelas = obterNumero("quantidade-parcelas");

        const resultado = document.getElementById("resultado-parcelas");

        if (!Number.isFinite(valor) ||
            !Number.isFinite(parcelas) ||
            valor <= 0 ||
            !Number.isInteger(parcelas) ||
            parcelas <= 0) {

            mostrarResultado(resultado, [
                "Informe um valor de compra válido.",
                "A quantidade de parcelas deve ser um número inteiro maior que zero."
            ], "erro");

            return;
        }

        const valorParcela = calcularParcela(valor, parcelas);

        mostrarResultado(resultado, [
            "RESULTADO DO PARCELAMENTO",
            "Valor total: " + formatarMoeda.format(valor),
            "Quantidade de parcelas: " + parcelas,
            "Valor de cada parcela: " + formatarMoeda.format(valorParcela)
        ], "sucesso");
    });


// ========================================
// 3. SIMULADOR DE INVESTIMENTOS
// ========================================

function simularInvestimento(inicial, aporte, taxa, meses) {

    let saldo = inicial;
    let totalInvestido = inicial;

    for (let i = 1; i <= meses; i++) {

        // Primeiro aplica o rendimento
        saldo = saldo + (saldo * taxa / 100);

        // Depois realiza o aporte mensal
        saldo = saldo + aporte;

        totalInvestido = totalInvestido + aporte;
    }

    const rendimento = saldo - totalInvestido;

    return {
        saldo,
        totalInvestido,
        rendimento
    };
}

document.getElementById("form-investimentos")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const inicial = obterNumero("valor-inicial");
        const aporte = obterNumero("aporte-mensal");
        const taxa = obterNumero("taxa-mensal");
        const meses = obterNumero("periodo-meses");

        const resultado = document.getElementById("resultado-investimentos");

        if (!Number.isFinite(inicial) ||
            !Number.isFinite(aporte) ||
            !Number.isFinite(taxa) ||
            !Number.isFinite(meses) ||
            inicial < 0 ||
            aporte < 0 ||
            taxa < 0 ||
            !Number.isInteger(meses) ||
            meses <= 0 ||
            (inicial === 0 && aporte === 0)) {

            mostrarResultado(resultado, [
                "Informe valores válidos para realizar a simulação."
            ], "erro");

            return;
        }

        const calculo = simularInvestimento(
            inicial,
            aporte,
            taxa,
            meses
        );

        mostrarResultado(resultado, [
            "RESULTADO DO INVESTIMENTO",
            "Saldo final: " + formatarMoeda.format(calculo.saldo),
            "Total investido: " + formatarMoeda.format(calculo.totalInvestido),
            "Rendimento obtido: " + formatarMoeda.format(calculo.rendimento)
        ], "sucesso");
    });


// ========================================
// 4. DIVISOR DE DESPESAS
// ========================================

// Array para guardar as despesas cadastradas
const despesas = [];

// Elementos da página
const formularioDespesa = document.getElementById("form-despesa");
const listaDespesas = document.getElementById("lista-despesas");
const resultadoTotal = document.getElementById("resultado-total");
const resultadoDivisao = document.getElementById("resultado-divisao");
const campoPessoas = document.getElementById("quantidade-pessoas");

// Calcula o total percorrendo o array
function calcularTotalDespesas() {

    let total = 0;

    for (const despesa of despesas) {
        total = total + despesa.valor;
    }

    return total;
}

// Atualiza o total e a lista de despesas
function atualizarListaDespesas() {

    listaDespesas.replaceChildren();

    if (despesas.length === 0) {

        const itemVazio = document.createElement("li");
        itemVazio.textContent = "Nenhuma despesa cadastrada.";

        listaDespesas.appendChild(itemVazio);

    } else {

        despesas.forEach(function(despesa, indice) {

            const item = document.createElement("li");

            const texto = document.createElement("span");

            texto.textContent =
                despesa.descricao + ": " +
                formatarMoeda.format(despesa.valor);

            const botaoRemover = document.createElement("button");

            botaoRemover.type = "button";
            botaoRemover.textContent = "Remover";
            botaoRemover.classList.add("botao-remover");

            // Evento para remover uma despesa
            botaoRemover.addEventListener("click", function() {

                despesas.splice(indice, 1);

                atualizarListaDespesas();
                atualizarDivisao();

            });

            item.appendChild(texto);
            item.appendChild(botaoRemover);

            listaDespesas.appendChild(item);
        });
    }

    const total = calcularTotalDespesas();

    mostrarResultado(resultadoTotal, [
        "Total das despesas: " + formatarMoeda.format(total)
    ], "sucesso");
}

// Calcula quanto cada pessoa deverá pagar
function calcularValorPorPessoa(total, pessoas) {
    return total / pessoas;
}

// Atualiza o resultado da divisão
function atualizarDivisao() {

    if (despesas.length === 0) {

        mostrarResultado(resultadoDivisao, [
            "Cadastre pelo menos uma despesa para realizar a divisão."
        ]);

        return;
    }

    if (campoPessoas.value.trim() === "") {

        mostrarResultado(resultadoDivisao, [
            "Informe a quantidade de pessoas para calcular a divisão."
        ]);

        return;
    }

    const pessoas = obterNumero("quantidade-pessoas");

    if (!Number.isFinite(pessoas) ||
        !Number.isInteger(pessoas) ||
        pessoas <= 0) {

        mostrarResultado(resultadoDivisao, [
            "Informe uma quantidade inteira de pessoas maior que zero."
        ], "erro");

        return;
    }

    const total = calcularTotalDespesas();
    const valorPessoa = calcularValorPorPessoa(total, pessoas);

    mostrarResultado(resultadoDivisao, [
        "RESULTADO DA DIVISÃO",
        "Total das despesas: " + formatarMoeda.format(total),
        "Quantidade de pessoas: " + pessoas,
        "Valor por pessoa: " + formatarMoeda.format(valorPessoa)
    ], "sucesso");
}

// Evento para adicionar uma despesa
formularioDespesa.addEventListener("submit", function(event) {

    event.preventDefault();

    const descricao = document.getElementById("descricao-despesa")
        .value.trim();

    const valor = obterNumero("valor-despesa");

    if (descricao === "" ||
        !Number.isFinite(valor) ||
        valor <= 0) {

        mostrarResultado(resultadoDivisao, [
            "Informe uma descrição e um valor válido para a despesa."
        ], "erro");

        return;
    }

    // Criação de objeto e armazenamento no array
    const novaDespesa = {
        descricao: descricao,
        valor: valor
    };

    despesas.push(novaDespesa);

    formularioDespesa.reset();

    atualizarListaDespesas();
    atualizarDivisao();
});

// Evento para calcular a divisão
document.getElementById("form-divisao")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        atualizarDivisao();
    });

// Atualiza a divisão quando a quantidade de pessoas mudar
campoPessoas.addEventListener("input", function() {
    atualizarDivisao();
});

// Inicializa a lista ao abrir a página
atualizarListaDespesas();
atualizarDivisao();

