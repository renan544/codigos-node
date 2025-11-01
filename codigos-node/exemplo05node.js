//importar o modulo 'fs' file system

const fs =require(`fs`)

console.log("iniciando mosso script. . .")


const mensagem = "log do dia: o usuario acessou o sistema"+Date()

fs.writeFileSync(`log.txt`, mensagem)
try {
fs.writeFileSync(`log.txt` , mensagem)
console.log(`Arquivo "log.txt"escrito com sucesso!Modo sincrono`)
} catch (error) {
console.error(`ops! ocorreu um erro ao escrever o arquivo:`,erro)
}


console.log("...script finalizado!...")