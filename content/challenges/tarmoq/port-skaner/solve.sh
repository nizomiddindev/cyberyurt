# Eng ko‘p SYN so‘rov yuborgan skanerni topib, 8443-port izohini teskari o‘qish
grep 'FLAG=SYN' firewall.log | cut -d ' ' -f 3 | sort | uniq -c | sort -n | tail -n 1
grep 'SRC=203.0.113.77' firewall.log | grep 'DPT=8443' | cut -d '=' -f 6 | rev
