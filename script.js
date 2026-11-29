
// Função auxiliar para solicitar números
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

// 1. CALCULADORA DE DESCONTOS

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

// 2. CALCULADORA DE PARCELAS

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

// 3. SIMULADOR DE INVESTIMENTOS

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

// 4. DIVISOR DE DESPESAS COM ARRAY E OBJETOS

function calcularValorPorPessoa(total, pessoas) {
    return total / pessoas;
}

function divisorDespesas() {
    // Array que armazenará os objetos de despesas
    const despesas = [];

    let resposta = "s";

    // Cadastro das despesas
    while (resposta === "s") {
        const descricaoEntrada = prompt("Digite a descrição da despesa:");

        if (descricaoEntrada === null) {
            alert("Operação cancelada.");
            return;
        }

        const descricao = descricaoEntrada.trim();

        if (descricao === "") {
            alert("A descrição não pode ficar vazia.");
            continue;
        }

        const valor = solicitarNumero("Digite o valor dessa despesa:");

        if (valor === null) {
            alert("Operação cancelada.");
            return;
        }

        if (!Number.isFinite(valor) || valor <= 0) {
            alert("Informe um valor válido e maior que zero.");
            continue;
        }

        // Cada despesa é armazenada como um objeto no array
        despesas.push({
            descricao: descricao,
            valor: valor
        });

        // Pergunta se o usuário deseja cadastrar outra despesa
        do {
            const entradaResposta = prompt(
                "Deseja cadastrar outra despesa?\n" +
                "Digite S para sim ou N para não."
            );

            if (entradaResposta === null) {
                alert("Operação cancelada.");
                return;
            }

            resposta = entradaResposta.trim().toLowerCase();

            if (resposta !== "s" && resposta !== "n") {
                alert("Digite apenas S para sim ou N para não.");
            }

        } while (resposta !== "s" && resposta !== "n");
    }

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi cadastrada.");
        return;
    }

    // Percorre o array para somar os valores
    let total = 0;

    for (const despesa of despesas) {
        total = total + despesa.valor;
    }

    // Solicita a quantidade de pessoas
    let pessoas;

    do {
        pessoas = solicitarNumero("Quantas pessoas vão dividir as despesas?");

        if (pessoas === null) {
            alert("Operação cancelada.");
            return;
        }

        if (!Number.isFinite(pessoas) ||
            !Number.isInteger(pessoas) || pessoas <= 0) {
            alert("Informe uma quantidade inteira de pessoas maior que zero.");
        }

    } while (!Number.isFinite(pessoas) ||
             !Number.isInteger(pessoas) || pessoas <= 0);

    const valorPessoa = calcularValorPorPessoa(total, pessoas);

    // Monta a lista detalhada das despesas
    let detalhamento = "";

    for (const despesa of despesas) {
        detalhamento +=
            "- " + despesa.descricao +
            ": R$ " + despesa.valor.toFixed(2) + "\n";
    }

    // Apresenta todos os resultados
    alert(
        "DIVISOR DE DESPESAS\n\n" +
        "DESPESAS CADASTRADAS:\n" +
        detalhamento +
        "\nTotal das despesas: R$ " + total.toFixed(2) +
        "\nQuantidade de pessoas: " + pessoas +
        "\nValor por pessoa: R$ " + valorPessoa.toFixed(2)
    );
}

// MENU PRINCIPAL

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
