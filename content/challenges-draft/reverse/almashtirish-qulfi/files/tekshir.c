/* kalit_bin — tekshir() funksiyasining soddalashtirilgan C kodi */
#include <stdio.h>
#include <string.h>

static void transform(char *s) {
    for (int i = 0; s[i] != '\0'; i++) {
        char c = s[i];
        /* 1-qadam: katta va kichik harflarni almashtirish */
        if (c >= 'A' && c <= 'Z') c = (char)(c - 'A' + 'a');
        else if (c >= 'a' && c <= 'z') c = (char)(c - 'a' + 'A');

        /* 2-qadam: harflarni alifboda +5 ga surish */
        if (c >= 'A' && c <= 'Z') c = (char)('A' + (c - 'A' + 5) % 26);
        else if (c >= 'a' && c <= 'z') c = (char)('a' + (c - 'a' + 5) % 26);
        s[i] = c;
    }
}

/* So‘ngra natija .rodata bo‘limidagi KUTILGAN=... satri bilan solishtiriladi. */
