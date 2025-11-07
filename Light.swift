// Declara uma variável de texto
var meuNome = "Mundo"

// Imprime uma mensagem personalizada
print("Olá, \(meuNome)!")

// Exemplo de uma função que recebe um parâmetro e o imprime
func saudar(para nome: String) {
    print("Bem-vindo, \(nome)!")
}

saudar(para: "Maria") // Saída: Bem-vindo, Maria!

// Exemplo de um condicional 'if'
let idade = 18
if idade >= 18 {
    print("Você é maior de idade.") // Saída: Você é maior de idade.
}

// Exemplo de um loop 'for-in'
for i in 1...5 {
    print("Contagem: \(i)")
}
// Saída:
// Contagem: 1
// Contagem: 2
// Contagem: 3
// Contagem: 4
// Contagem: 5