; qulf — tekshir() funksiyasining disassembly ko‘rinishi (soddalashtirilgan)
; Dastur kiritilgan parolni o‘zgartiradi va .rodata dagi KUTILGAN satri bilan solishtiradi.

tekshir:
    push    rbp
    mov     rbp, rsp
    mov     rdi, [rbp-0x18]       ; rdi = kiritilgan parol
    call    rot13                 ; 1-qadam: har bir lotin harfini alifboda 13 ta suradi
    mov     rdi, rax
    call    teskari               ; 2-qadam: satrni oxiridan boshiga aylantiradi
    mov     rdi, rax
    lea     rsi, [rel KUTILGAN]   ; .rodata: KUTILGAN=...
    call    strcmp                ; teng bo‘lsa 0 qaytaradi
    test    eax, eax
    jne     .xato
    lea     rdi, [rel ochildi]    ; "Qulf ochildi!"
    call    puts
    jmp     .tugadi
.xato:
    lea     rdi, [rel xato]       ; "Noto‘g‘ri kalit"
    call    puts
.tugadi:
    leave
    ret
