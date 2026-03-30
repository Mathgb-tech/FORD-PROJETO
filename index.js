let distancia_Percorrida = parserValor(prompt("Qual a distância percorrida da sua casa até seu trabalho(em KM)?"));
let consumo_Medio = parseFloat(prompt("Qual o cunsumo médio do seu veículo (em KM/L)?"))
var consumo_NecessarioLitros = distancia_Percorrida / consumo_Medio
let quantidade_Postos_Pesquisados = parseInt(prompt("Em quantos postos você pesquisou?"))
let menor_ValorEncontrado = Infinity;
let soma_total_Valores = 0

for (let i = 0; i < quantidade_Postos_Pesquisados; i++) {
    var valores_Postos = parserValor(prompt(`Digite o valor encontrado (em R$) no posto ${i + 1}`))

    let Nan = validar(valores_Postos)

    if (Nan === false) {
        soma_total_Valores += valores_Postos;
        if (valores_Postos < menor_ValorEncontrado) {
            menor_ValorEncontrado = valores_Postos
        }
    } else if (Nan === true) {
        break;
    }
}

const media = soma_total_Valores / quantidade_Postos_Pesquisados
const gasto_Diario = 2 * (consumo_NecessarioLitros * menor_ValorEncontrado);



mostrarTexto(`O consumo necessário é ${consumo_NecessarioLitros} Litros`)
mostrarTexto(`O menor valor pesquisado é R$${menor_ValorEncontrado.toFixed(2)}`)
mostrarTexto(`A média dos valores dos postos pesquisados é : R$${media.toFixed(2)}`)
mostrarTexto(`O gasto diário é ${gasto_Diario.toFixed(2)}R$`);

function pularLinha() {
    return document.write("<br> <br>")
}

function mostrarTexto(texto) {
    document.write(texto)
    pularLinha()
}

function parserValor(numero) {
    return parseFloat(numero.replace(",", "."))
}

function validar(x) {
    return isNaN(x)
}