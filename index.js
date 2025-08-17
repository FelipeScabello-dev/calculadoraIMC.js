// ==========================================
// Cálculo de IMC com entrada de dados do usuário
// ==========================================

// Importando módulo readline para capturar dados via terminal
const readline = require("readline");

// Criando interface de leitura e escrita no console
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função responsável por calcular o IMC e retornar a classificação
function calcularIMC(peso, altura) {
  // Validação para evitar valores inválidos
  if (altura <= 0 || peso <= 0) {
    throw new Error("Peso e altura devem ser maiores que zero.");
  }

  // Fórmula do IMC: peso / (altura * altura)
  const imc = (peso / (altura * altura)).toFixed(2);

  // Definição da classificação com base no IMC calculado
  let classificacao = "";
  if (imc < 17) classificacao = "Muito abaixo do peso";
  else if (imc < 18.5) classificacao = "Abaixo do peso";
  else if (imc < 25) classificacao = "Peso normal";
  else if (imc < 30) classificacao = "Acima do peso";
  else if (imc < 35) classificacao = "Obesidade I";
  else if (imc < 40) classificacao = "Obesidade II";
  else classificacao = "Obesidade III (mórbida)";

  return { imc, classificacao };
}

// Pergunta ao usuário o peso e altura
rl.question("Digite seu peso (kg): ", (peso) => {
  rl.question("Digite sua altura (m): ", (altura) => {
    try {
      // Converte valores de string para número e calcula IMC
      const resultado = calcularIMC(parseFloat(peso), parseFloat(altura));

      // Exibe resultado no console
      console.log(`\n Seu IMC é: ${resultado.imc}`);
      console.log(` Classificação: ${resultado.classificacao}`);
    } catch (error) {
      console.error("Erro:", error.message);
    }
    rl.close(); // Fecha a interface após execução
  });
});
