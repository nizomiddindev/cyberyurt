# X-Trace-Chunk sarlavhalarini tartiblab, hex qiymatni tiklash
grep '^X-Trace-Chunk:' api_trace.http | cut -d ' ' -f 2 | sort | cut -d : -f 2 | tr -d '\n' | xxd -r -p
