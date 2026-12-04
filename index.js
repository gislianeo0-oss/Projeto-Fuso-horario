// Importa o TZDate para trabalhar com fusos horários
const { TZDate } = require("@date-fns/tz");

// Importa a função format para formatar a data
const { format } = require("date-fns");

// Criando uma data no horário de São Paulo
// Ano 2026, mês 11 (dezembro), dia 2, às 15h30
const dataBrasil = new TZDate(2026, 11, 3, 21, 30, "America/Sao_Paulo");

// Convertendo a mesma data para o horário de Nova York
const dataEUA = dataBrasil.withTimeZone("America/New_York");

// Exibindo a data formatada de São Paulo
console.log("São Paulo: ", format(dataBrasil, "dd/MM/yyyy HH:mm"));

// Exibindo a data formatada de Nova York
console.log("Nova York: ", format(dataEUA, "dd/MM/yyyy HH:mm"));
