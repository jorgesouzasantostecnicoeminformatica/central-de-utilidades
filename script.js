
// Função auxiliar para solicitar números ao usuário
function solicitarNumero(mensagem) {
    const entrada = prompt(mensagem);

    if (entrada === null) {
        return null;
    }

    const texto = entrada.trim().replace(",", ".");

    if (texto === "") {
        return NaN;
    }

    return Number(texto);
}

// 1. Função que calcula o desconto
function calcularDesconto(preco, percentual) {
    const valorEconomizado = preco * percentual / 100;
    const precoFinal = preco - valorEconomizado;

    return {
        valorEconomizado,
        precoFinal
    };
}

function calculadoraDescontos() {
    const preco = solicitarNumero("Digite o preço original do produto:");

    if (preco === null) return;

    const desconto = solicitarNumero("Digite o percentual de desconto:");

    if (desconto === null) return;

    if (!Number.isFinite(preco) || !Number.isFinite(desconto) ||
        preco <= 0 || desconto < 0 || desconto > 100) {
        alert("Informe valores válidos. O desconto deve estar entre 0 e 100%.");
        return;
    }

    const resultado = calcularDesconto(preco, desconto);

    alert(
        "CALCULADORA DE DESCONTOS\n\n" +
        "Preço original: R$ " + preco.toFixed(2) +
        "\nDesconto: " + desconto + "%" +
        "\nValor economizado: R$ " + resultado.valorEconomizado.toFixed(2) +
        "\nPreço final: R$ " + resultado.precoFinal.toFixed(2)
    );
}

// 2. Função que calcula o valor de cada parcela
function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function calculadoraParcelas() {
    const valor = solicitarNumero("Digite o valor total da compra:");

    if (valor === null) return;

    const parcelas = solicitarNumero("Digite a quantidade de parcelas:");

    if (parcelas === null) return;

    if (!Number.isFinite(valor) || !Number.isFinite(parcelas) ||
        valor <= 0 || !Number.isInteger(parcelas) || parcelas <= 0) {
        alert("Informe valores válidos para a compra e as parcelas.");
        return;
    }

    const valorParcela = calcularValorParcela(valor, parcelas);

    alert(
        "CALCULADORA DE PARCELAS\n\n" +
        "Valor total: R$ " + valor.toFixed(2) +
        "\nQuantidade de parcelas: " + parcelas +
        "\nValor de cada parcela: R$ " + valorParcela.toFixed(2)
    );
}

// 3. Função que simula o investimento
function simularInvestimento(inicial, aporte, taxa, meses) {
    let saldo = inicial;
    let totalInvestido = inicial;

    for (let i = 1; i <= meses; i++) {
        saldo = saldo + (saldo * taxa / 100);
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

function simuladorInvestimentos() {
    const inicial = solicitarNumero("Digite o valor inicial do investimento:");

    if (inicial === null) return;

    const aporte = solicitarNumero("Digite o valor do aporte mensal:");

    if (aporte === null) return;

    const taxa = solicitarNumero("Digite a taxa de rendimento mensal (%):");

    if (taxa === null) return;

    const meses = solicitarNumero("Digite o período do investimento em meses:");

    if (meses === null) return;

    if (!Number.isFinite(inicial) || !Number.isFinite(aporte) ||
        !Number.isFinite(taxa) || !Number.isFinite(meses) ||
        inicial < 0 || aporte < 0 || taxa < 0 ||
        !Number.isInteger(meses) || meses <= 0 ||
        (inicial === 0 && aporte === 0)) {
        alert("Informe valores válidos para realizar a simulação.");
        return;
    }

    const resultado = simularInvestimento(inicial, aporte, taxa, meses);

    alert(
        "SIMULADOR DE INVESTIMENTOS\n\n" +
        "Saldo final: R$ " + resultado.saldo.toFixed(2) +
        "\nTotal investido: R$ " + resultado.totalInvestido.toFixed(2) +
        "\nRendimento obtido: R$ " + resultado.rendimento.toFixed(2)
    );
}

// 4. Função que calcula quanto cada pessoa deverá pagar
function calcularValorPorPessoa(total, pessoas) {
    return total / pessoas;
}

function divisorDespesas() {
    let total = 0;
    let despesa;
    let quantidadeDespesas = 0;

    do {
        despesa = solicitarNumero(
            "Digite o valor de uma despesa.\n" +
            "Digite 0 para encerrar."
        );

        if (despesa === null) {
            alert("Operação cancelada.");
            return;
        }

        if (!Number.isFinite(despesa) || despesa < 0) {
            alert("Valor inválido! Digite uma despesa positiva ou zero.");
            despesa = -1;
        } else if (despesa > 0) {
            total = total + despesa;
            quantidadeDespesas++;
        }

    } while (despesa !== 0);

    if (total <= 0 || quantidadeDespesas === 0) {
        alert("Nenhuma despesa foi informada.");
        return;
    }

    const pessoas = solicitarNumero("Quantas pessoas vão dividir as despesas?");

    if (pessoas === null) return;

    if (!Number.isFinite(pessoas) ||
        !Number.isInteger(pessoas) || pessoas <= 0) {
        alert("Informe uma quantidade válida de pessoas.");
        return;
    }

    const valorPessoa = calcularValorPorPessoa(total, pessoas);

    alert(
        "DIVISOR DE DESPESAS\n\n" +
        "Total das despesas: R$ " + total.toFixed(2) +
        "\nQuantidade de pessoas: " + pessoas +
        "\nValor por pessoa: R$ " + valorPessoa.toFixed(2)
    );
}

// Menu principal da Central de Utilidades
function iniciarCentral() {
    let opcao;

    do {
        opcao = prompt(
            "CENTRAL DE UTILIDADES\n\n" +
            "1 - Calculadora de Descontos\n" +
            "2 - Calculadora de Parcelas\n" +
            "3 - Simulador de Investimentos\n" +
            "4 - Divisor de Despesas\n" +
            "0 - Sair\n\n" +
            "Escolha uma opção:"
        );

        if (opcao === null) {
            break;
        }

        opcao = opcao.trim();

        switch (opcao) {
            case "1":
                calculadoraDescontos();
                break;

            case "2":
                calculadoraParcelas();
                break;

            case "3":
                simuladorInvestimentos();
                break;

            case "4":
                divisorDespesas();
                break;

            case "0":
                alert("Obrigado por utilizar a Central de Utilidades!");
                break;

            default:
                alert("Opção inválida! Escolha uma opção de 0 a 4.");
        }

    } while (opcao !== "0");
}
