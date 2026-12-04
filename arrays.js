const filaAtendimento = ["Mariana", "Felipe", "Larissa"];
filaAtendimento.push("Rodrigo");
const atendido = filaAtendimento.shift();
console.log("Atendido:", atendido);
console.log("Fila restante:", filaAtendimento);



const tarefas = ["Lavar louça", "EstudarJS"];
tarefas.unshift("Responder e-mails urgentes");
tarefas.pop();
console.log(tarefas.length);



const nomesConvidados = ["Lucas", "Beatriz", "João", "Neymar"];
console.log(nomesConvidados.includes("Lucas"));
console.log(nomesConvidados.includes("Beatriz"));



const emails = ["lucas@exemplo.com", "beatriz@exemplo.com", "joao@exemplo.com", "neymar@exemplo.com"];
emails.forEach((email) => {
  console.log(`Enviando comunicado para: ${email}`);
});



const salarios = [2200, 3100, 1850, 4500];
const salariosReajustados = salarios.map((salario) => salario * 1.10);
console.log(salariosReajustados);




const nomesMinusculo =["carlos","ana","pedro"]
const nomesMaiusculo = nomesMinusculo.map((nome) => nome.toUpperCase());
console.log(nomesMaiusculo);




const notas = [5.5, 8.0, 4.0, 9.5, 6.5, 7.0];
const notasAprovadas = notas.filter((nota) => nota >= 7.0);
console.log(notasAprovadas);




const cargos = ["estudante", "monitor", "coordenador", "professor"];
const cargoEncontrado = cargos.find((cargo) => cargo.length > 9);
console.log(cargoEncontrado);





const produtos = ["Monitor", "Teclado", "Mouse Gamer", "Headset"];
const indiceProduto = produtos.findIndex((produto) => produto === "Mouse Gamer");
console.log(indiceProduto);






const cliente = [49.90, 120.00, 15.50, 89.90];
const totalCarrinho = cliente.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
console.log(`Total a pagar: R$ ${totalCarrinho.toFixed(2)}`);






const pedidos = [30, 150, 45, 200, 80, 500];
const totalCashback = pedidos
  .filter((pedido) => pedido >= 100)
  .map((pedido) => pedido * 0.05)
  .reduce((acumulador, cashback) => acumulador + cashback, 0);
console.log(`Total acumulado do cashback: R$ ${totalCashback.toFixed(2)}`);

