const { TZDate } = require("@date-fns/tz");
// Criando uma data no horário de São Paulo
const { format } = require("date-fns");

const dataBrasil = new TZDate(2026, 11, 2, 15, 30, "America/Sao_Paulo");
// Criando uma data no horário de São Paulo

const dataEUA = dataBrasil.withTimeZone("America/New_York");

console.log("São Paulo: ", format(dataBrasil, "dd/MM/yyyy HH:mm"));
console.log("Nova York: ", format(dataEUA, "dd/MM/yyyy HH:mm"));
