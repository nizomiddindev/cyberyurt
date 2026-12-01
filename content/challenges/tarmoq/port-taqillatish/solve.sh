# 2222-portga SYN, ACK olgan IP ni topib, uning 4 portli ketma-ketligini tiklash
grep '2222' trafik_tshark.txt | grep 'SYN, ACK'
grep '198.51.100.37 ->' trafik_tshark.txt | grep '\[SYN\]'
cat port_7104.txt port_3409.txt port_8821.txt port_5260.txt | grep '^HEX=' | cut -d '=' -f 2 | tr -d '\n' | xxd -r -p
