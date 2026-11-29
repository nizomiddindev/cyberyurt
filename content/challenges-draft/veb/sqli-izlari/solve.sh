# Faqat 200 javob olgan SQLi so‘rovlaridan baytlarni tartiblab tiklash
grep ' 200 ' access.log | grep 'hex=' | cut -d '?' -f 2 | cut -d ' ' -f 1 | sort | cut -d '=' -f 3 | tr -d '\n' | xxd -r -p
