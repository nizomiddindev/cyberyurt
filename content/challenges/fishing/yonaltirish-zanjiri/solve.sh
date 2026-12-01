# SMS dagi /r/k82 havolasidan cid=ph79 ni topib, 4 bosqichli Location bo‘laklarini ochish
cat boshlangich_sms.txt
grep '^Location:' zanjir_log.http | grep 'cid=ph79' | cut -d '?' -f 2 | sort | cut -d '=' -f 4 | tr -d '\n' | sed -e 's#%2B#+#g' -e 's#%2F#/#g' -e 's#%3D#=#g' | base64 -d | tr A-Za-z ZYXWVUTSRQPONMLKJIHGFEDCBAzyxwvutsrqponmlkjihgfedcba
