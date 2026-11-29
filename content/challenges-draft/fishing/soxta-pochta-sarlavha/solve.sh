# Xat sarlavhalarida Return-Path va SPF xatosini tekshirib, X-Mailer-ID kodini ochish
grep '^Return-Path:' mukofot.eml
grep '^Authentication-Results:' mukofot.eml
grep '^X-Mailer-ID:' mukofot.eml | cut -d ' ' -f 2 | xxd -r -p
