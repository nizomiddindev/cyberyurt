# /tmp/ papkasidan ishlaydigan shubhali cron vazifasini topib, payloadni ochish
grep '/tmp/' crontab.txt
grep 'JOB=cron-742 ' cron_ijro.log | head -n 1 | cut -d '=' -f 3- | base64 -d
