# spf=fail, dkim=fail va dmarc=fail chiqqan fishing xatini topib X-Trace-Hex ni ochish
grep -r 'dmarc=fail' .
grep '^X-Trace-Hex:' xat_4.eml | cut -d ' ' -f 2 | rev | xxd -r -p
