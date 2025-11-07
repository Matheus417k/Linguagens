<?php

// Este é um comentário em PHP

// Declaração de variáveis
$nome = "Mundo";
$numero1 = 10;
$numero2 = 5;

// Imprimindo uma saudação simples
echo "Olá, " . $nome . "!\n";

// Usando uma estrutura de controle (if/else)
if ($numero1 > $numero2) {
    echo $numero1 . " é maior que " . $numero2 . "\n";
} else {
    echo $numero2 . " é maior que " . $numero1 . "\n";
}

// Exemplo de função
function somar($a, $b) {
    return $a + $b;
}

$resultado = somar(20, 22);
echo "A soma de 20 e 22 é: " . $resultado . "\n";

?>