# Yashirin nuqtali fayllarni ko‘rib, ikki versiya farqini topish
ls -a
diff .sozlama.old .sozlama.new | grep '^> BACKUP_REV=' | cut -d = -f 2 | rev
