// Inclui a biblioteca do sistema para poder usar o Console
using System;

// Define a classe principal do programa
public class Program
{
    // O método Main é o ponto de entrada do programa
    public static void Main(string args)
    {
        // Declara variáveis inteiras e atribui valores a elas
        int a = 42;
        int b = 119;

        // Soma as variáveis e armazena o resultado em 'c'
        int c = a + b;

        // Imprime o resultado na tela do console
        Console.WriteLine(c);

        // Opcional: Mantém o console aberto até que uma tecla seja pressionada
        Console.ReadKey();
    }
}