# Ikki zaxirani sha256sum bilan tekshirish va o‘zgargan juftlikdan diff orqali tiklash
sha256sum eski_01.conf yangi_01.conf eski_02.conf yangi_02.conf eski_03.conf yangi_03.conf eski_04.conf yangi_04.conf eski_05.conf yangi_05.conf
diff eski_03.conf yangi_03.conf | grep '^>' | cut -d = -f 2 | tr -d '\n' | rev | base64 -d
