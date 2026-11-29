# Bo‘laklarni olib, teskari tartiblash, hex dan o‘girish va '_' belgisini tiklash
cat qulf.asm
strings tekshiruvchi | grep '^CHUNK_' | sort | tac | cut -d = -f 2 | tr -d '\n' | xxd -r -p | tr '-' '_'
