print("Olá, Mundo!")
nome = input("Digite seu nome: ")
print(f"Olá, {nome}!")
def celsius_para_fahrenheit(temp_celsius):
  return (temp_celsius * 9/5) + 32

temp_celsius = float(input("Digite a temperatura em Celsius: "))
temp_fahrenheit = celsius_para_fahrenheit(temp_celsius)

print(f"{temp_celsius} graus Celsius equivalem a {temp_fahrenheit} graus Fahrenheit.")

numeros_pares = [i for i in range(10) if i % 2 == 0]
print(numeros_pares)