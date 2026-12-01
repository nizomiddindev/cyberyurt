# Forum -> Repo -> WHOIS zanjiri orqali domenni aniqlab, Note-Hex ni ochish
grep 'shaxmat_2026' forum_profillar.txt
grep 'qaldirgoch_88' repo_mualliflar.txt
grep 'qaldirgoch88@shaxmat-klub.example' whois_arxiv.txt
grep '^turon-shaxmat.example: Note-Hex=' whois_arxiv.txt | cut -d '=' -f 2 | xxd -r -p | rev
