# Block Fill: yayın öncesi yapılacaklar

## 1. Gerçek AdMob numaraları

Kodda şu an Google'ın **test** numaraları var. Bunlarla reklamlar "Test Ad" yazısıyla görünür ve para kazandırmaz.

### Numaraları alma (AdMob hesabında)
1. admob.google.com adresine Google hesabıyla gir. İlk girişte ülke, saat dilimi ve ödeme bilgileri istenir.
2. **Apps → Add app → Android**
   - "Is the app listed on a supported app store?" sorusuna şimdilik **No** de.
   - Uygulama adı: **Block Fill**
3. Bu uygulamada **Ad units → Add ad unit → Rewarded** seç. Adı "Rewarded" olabilir, ödül ayarları varsayılan kalabilir. Aynı birim hem "Earn Crystals" hem Endless'taki "Watch Ad to Continue" için kullanılır.
4. 2. ve 3. adımları **iOS** için tekrarla.

### Alınacak dört numara

| Numara | Biçim | Koyulacağı yer |
|---|---|---|
| Android uygulama numarası | `ca-app-pub-XXXX~XXXX` | `android/app/src/main/res/values/strings.xml`, `admob_app_id` |
| Android reklam birimi | `ca-app-pub-XXXX/XXXX` | `index.html`, `ADMOB_REWARD_AD_UNIT_ANDROID` |
| iOS uygulama numarası | `ca-app-pub-XXXX~XXXX` | `ios/App/App/Info.plist`, `GADApplicationIdentifier` |
| iOS reklam birimi | `ca-app-pub-XXXX/XXXX` | `index.html`, `ADMOB_REWARD_AD_UNIT_IOS` |

### Dikkat
- Bu numaralar gizli değildir; uygulamanın içinde herkes görebilir.
- Gerçek numaralar koyulduktan sonra **kendi reklamlarına tıklama**. Google bunu sahtekârlık sayıp hesabı kapatabilir. Geliştirme sırasında test reklamlarının kullanılmaya devam etmesi için bir ayar eklenmeli.
- Yeni hesaplarda reklamların gelmeye başlaması birkaç gün sürebilir.

## 2. Mağaza görselleri ve metni

Hazır, `resources/store-screenshots/` altında:
- `ios-6.7/`: iOS görselleri, 1290×2796
- `android/`: Android görselleri, 1080×1920
- `listing.md`: mağaza metni

**İlk sürüm yalnızca iPhone.** Xcode projesinde cihaz ailesi iPhone (`TARGETED_DEVICE_FAMILY = 1`), bu yüzden App Store Connect'te iPad ekran görüntüsü gerekmiyor. Uygulama iPad'de iPhone boyutunda yine açılabilir; Apple incelemede böyle deneyebilir.

Oyunda görünür bir değişiklik olursa görseller yeniden çekilmeli.

## 3. Geliştirici hesapları ve gizlilik politikası

- **Apple Developer:** yıllık 99 $. App Store'a yükleme ve TestFlight için gerekli.
- **Google Play Console:** bir kerelik 25 $.
- **Gizlilik politikası adresi:** `docs/privacy-policy.html` hazır; mağazalar herkese açık bir link istiyor (AdMob kullanıldığı için zorunlu). Adres `https://yasinemirhanilbas.github.io/block-fill/privacy-policy.html` olarak `index.html` içindeki `PRIVACY_POLICY_URL` sabitine yazıldı. Linkin çalışması için depoda GitHub Pages açılmalı: **Settings → Pages → Deploy from a branch → `master` / `/docs`**. Açılmadan Ayarlar'daki "Privacy Policy" satırı boş bir sayfaya gider.
- Mağaza formları: Apple "App Privacy" ve Google "Data safety" bölümlerinde AdMob'un topladığı veriler (reklam kimliği, kaba konum, kullanım verisi) belirtilmeli.

## 4. Android derlemesi

- **Debug derlemesi** artık her PR'da ve master'a her push'ta GitHub Actions'ta geçiyor (`.github/workflows/android-build.yml`). Bu Mac'te de derleniyor (JDK 21, `cd android && bash gradlew assembleDebug`).
- Henüz yapılmayanlar: **imzalı sürüm (release) derlemesi** ve **gerçek Android cihazda test**.
- Google Play için bir **imza anahtarı (upload keystore)** oluşturulmalı. Dosya ve şifresi güvenli bir yerde saklanmalı, repoya **eklenmemeli**. Kaybolursa güncelleme çıkılamaz.
- Sürüm numaraları: `android/app/build.gradle` içinde `versionCode 1`, `versionName "1.0"`; her yüklemede `versionCode` artmalı.

## 5. Gerçek telefonda test (iOS ve Android)

Şimdiye kadar testler bilgisayarda, fareyle ve otomatik yapıldı. Telefonda bakılacaklar:
- [ ] Pratik modu ve sürükle-bırak parmakla düzgün çalışıyor
- [ ] Sığar / sığmaz önizlemesi parmağın altında görünüyor
- [ ] Ses efektleri ve müzik hoparlörde dengeli; Off / Low / Medium / High kademeleri fark ediliyor
- [ ] iPhone sessiz düğmesi açıkken ne olduğu (Web Audio sessize alınır, bu beklenen davranış)
- [ ] Uygulama arka plana gidip gelince müzik durup yeniden başlıyor
- [ ] Ödüllü reklam açılınca müzik susuyor, kapanınca geri geliyor
- [ ] Endless'ta sıkışınca "Watch Ad to Continue" gerçek reklamla çalışıyor; reklam yarıda kapatılınca hak geri geliyor
- [ ] Küçük ekranda (iPhone SE boyu) ayarlar penceresi ve pratik ekranı sığıyor

## Kural
Oyun tamamen offline oynanır. Reklamlar isteğe bağlı ödüllü videodur: oyuncu isterse kristal kazanmak ya da Endless'ta sıkışınca oyuna devam etmek (oyun başına bir kez) için izler. Zorunlu reklam yoktur.
