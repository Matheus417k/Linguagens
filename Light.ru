# Declaração de variáveis
nome = "Henrico"
idade = 26

# Impressão usando interpolação de string
puts "Meu nome é #{nome} e tenho #{idade} anos."

def deliver(from: "A", to: nil, via: "mail")
"Enviando de #{from} para #{to} através de #{via}."
end

# Chamadas do método
puts deliver(to: "B")
# Saída: Enviando de A para B através de mail.
puts deliver(via: "Pony Express", from: "B", to: "A")
# Saída: Enviando de B para A através de Pony Express.

# Método odd? verifica se um número é ímpar
numero = 7
puts numero.odd?
# Saída: true

numero = 8
puts numero.odd?
# Saída: false
