; tekshiruvchi — bo‘lakli tekshiruv funksiyasi (soddalashtirilgan)
tekshir:
    push    rbp
    mov     rbp, rsp
    call    almashtir_belgi      ; 1-qadam: '_' belgisini '-' ga almashtiradi
    call    bolakla_4            ; 2-qadam: 24 baytli satrni 4 ta 6 baytli bo‘lakka bo‘ladi
    call    bolaklarni_teskari   ; 3-qadam: bo‘laklar tartibini ag‘daradi (oxirgisi CHUNK_0 bo‘ladi)
    call    solishtir_hex        ; 4-qadam: har bo‘lakni hex qilib .rodata dagi CHUNK_0..CHUNK_3 bilan tekshiradi
    leave
    ret
