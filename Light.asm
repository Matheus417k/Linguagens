section .data
    msg db 'Olá, Mundo!', 0xa  ; String com a mensagem e um newline
    len equ $ - msg          ; Comprimento da string

section .text
    global _start

_start:
    ; syscall write (1)
    mov rax, 1             ; Número da syscall: write
    mov rdi, 1             ; Descritor de arquivo 1: stdout
    mov rsi, msg           ; Ponteiro para a mensagem
    mov rdx, len           ; Comprimento da mensagem
    syscall                ; Executa a chamada do sistema

    ; syscall exit (60)
    mov rax, 60            ; Número da syscall: exit
    mov rdi, 0             ; Código de saída 0: sucesso
    syscall                ; Executa a chamada do sistema