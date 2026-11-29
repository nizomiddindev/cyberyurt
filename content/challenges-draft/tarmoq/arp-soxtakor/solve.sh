# Takrorlangan MAC manzilni topib, ogohlantirish dalilini hex dan ochish
cut -d ' ' -f 2 arp_jadval.txt | sort | uniq -d
grep '02:00:5e:aa:bb:cc' net_alerts.log | cut -d '=' -f 3 | xxd -r -p
