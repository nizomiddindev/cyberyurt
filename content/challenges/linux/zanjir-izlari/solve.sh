# boshlash.cfg dan boshlab KEYINGI= zanjirini kuzatib, 5 ta hex bo‘lakni ochish
cat boshlash.cfg | grep '^KEYINGI='
cat boshlash.cfg qism_k4.cfg qism_m9.cfg qism_b2.cfg qism_t7.cfg | grep '^BOLAK=' | cut -d '=' -f 2 | tr -d '\n' | xxd -r -p
