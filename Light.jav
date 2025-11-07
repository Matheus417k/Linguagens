public class HelloWorld {
    public static void main(String args) {
        System.out.println("Olá, Mundo!");
    }
}

int idade = 25;
float peso = 65.5f;
char genero = 'M';

int idade = 18;
if (idade >= 18) {
    System.out.println("Você é maior de idade");
} else {
    System.out.println("Você é menor de idade");
}

for (int i = 0; i < 5; i++) {
    System.out.println(i);
}


public class Carro {
    String marca;
    int ano;

    // Construtor
    public Carro(String marca, int ano) {
        this.marca = marca;
        this.ano = ano;
    }
}