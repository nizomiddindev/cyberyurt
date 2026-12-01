# tekshir.js dagi klaviatura va raqam jadvalini teskari qo‘llab asl kodni tiklash
grep '"expected"' malumot.json | cut -d '"' -f 4 | tr qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM9876543210 abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789
