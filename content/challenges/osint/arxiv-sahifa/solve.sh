# Ikki arxiv nusxasini diff bilan solishtirib, o‘chirilgan Base64 meta-tegni ochish
diff sahifa_2026_10.html sahifa_2026_11.html | grep 'draft-backup' | cut -d '"' -f 4 | base64 -d
