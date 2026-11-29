# Zaxira fayllarining SHA-256 xeshlarini manifest bilan solishtirish
sha256sum zaxira_1.dat zaxira_2.dat zaxira_3.dat zaxira_4.dat zaxira_5.dat zaxira_6.dat | tee joriy.sha256
diff manifest.sha256 joriy.sha256 | grep '^>'
grep 'PAYLOAD=' zaxira_4.dat | cut -d '=' -f 4 | xxd -r -p
