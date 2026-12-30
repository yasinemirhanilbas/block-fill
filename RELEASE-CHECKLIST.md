# OverBricks: mağazaya giden yol

Kalan adımlar, yapılacakları sırayla. Son güncelleme: 30 Aralık 2026.

**Hazır olanlar:** mağaza görselleri ve metni (en altta), AdMob için kod düzeni, `release:check` denetimi, imzalı Android sürümünün altyapısı, iOS Release derlemesi (imzasız olarak denendi).

## 1. Geliştirici hesapları

- [ ] **Apple Developer:** yıllık 99 $. TestFlight ve App Store için gerekli.
- [ ] **Google Play Console:** bir kerelik 25 $. Hesap türü (kişisel / kuruluş) 5. adımı etkiler.

## 2. AdMob

- [ ] admob.google.com'da hesabı aç.
- [ ] **Apps → Add app** ile iki uygulama ekle: Android ve iOS. "Is the app listed on a supported app store?" sorusuna şimdilik **No** de. Ad: **OverBricks**.
- [ ] Her uygulamada **Ad units → Add ad unit → Rewarded** ile bir birim oluştur. Aynı birim hem "Earn Crystals" hem "Watch Ad to Continue" için kullanılır.
- [ ] **Privacy & messaging** bölümünde GDPR mesajını yayınla. Yayınlanmazsa Avrupa'daki oyunculara izin formu çıkmaz.
- [ ] Dört numarayı yerlerine yaz:

| Numara | Biçim | Yeri |
|---|---|---|
| Android uygulama | `ca-app-pub-XXXX~XXXX` | `android/app/src/main/res/values/strings.xml`, `admob_app_id` |
| Android reklam birimi | `ca-app-pub-XXXX/XXXX` | `index.html`, `ADMOB_REWARD_AD_UNIT_ANDROID` |
| iOS uygulama | `ca-app-pub-XXXX~XXXX` | `ios/App/App/Info.plist`, `GADApplicationIdentifier` |
| iOS reklam birimi | `ca-app-pub-XXXX/XXXX` | `index.html`, `ADMOB_REWARD_AD_UNIT_IOS` |

- [ ] Sonra sırayla çalıştır; ikincisi "Ready for release" demeli:

```
npm run cap:sync
npm run release:check
```

**Dikkat**
- Numaralar gizli değildir, uygulamanın içinde herkes görebilir.
- Debug derlemeler numaralar değişse de test reklamı gösterir. TestFlight ve Google Play'den gelen sürümler **gerçek reklam** gösterir: kendi reklamına tıklama, Google hesabı kapatabilir. Kendi telefonlarını AdMob'da **Settings → Test devices** bölümüne ekle.
- Yeni hesapta reklamların gelmesi birkaç gün sürebilir.

## 3. Gizlilik politikası linki

- [ ] `overbricks` dalı `master`'a birleşsin.
- [ ] GitHub'da **Settings → Pages → Deploy from a branch → `master` / `/docs`** seç.
- [ ] Birkaç dakika sonra https://yasinemirhanilbas.github.io/block-fill/privacy-policy.html adresini tarayıcıda ve oyunda **Settings → Privacy Policy** satırından dene. Pages açılana kadar bu link çalışmaz; iki mağaza da çalışan link ister.

## 4. Android imza anahtarı ve paket

Anahtar **repo klasörünün dışında** durur ve git'e girmez.

- [ ] Terminal'de anahtarı oluştur. Komut senden bir şifre ister; ad ve kurum sorularını Enter ile geçebilirsin, sondaki onaya `yes` yaz:

```
mkdir -p ~/keys/overbricks
"$JAVA_HOME/bin/keytool" -genkeypair -v -storetype PKCS12 -keystore ~/keys/overbricks/overbricks-upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

- [ ] `overbricks-upload.jks` dosyasını ve şifreyi iki ayrı güvenli yere yedekle (ör. şifre yöneticisi ve harici disk). Kaybolursa Google'dan anahtar sıfırlama istemeden güncelleme yüklenemez.
- [ ] Ayar dosyasını oluştur ve doldur. `storeFile` tam yol olmalı (`/Users/...`, `~` çalışmaz); `storePassword` ve `keyPassword` aynı şifredir:

```
cp android/key.properties.example android/key.properties
open -e android/key.properties
```

- [ ] Paketi derle ve imzayı kontrol et (ikinci komut sertifika bilgisini yazmalı, "Not a signed jar file" dememeli):

```
npm run cap:sync && npm run release:check && (cd android && bash gradlew bundleRelease)
"$JAVA_HOME/bin/keytool" -printcert -jarfile android/app/build/outputs/bundle/release/app-release.aab
```

- [ ] Her yeni yüklemede `android/app/build.gradle` içindeki `versionCode` bir artmalı (şu an `1`).

## 5. Google Play kapalı testi

- [ ] Play Console'da uygulamayı oluştur, 7. adımdaki formları doldur, `app-release.aab` dosyasını **Closed testing** kanalına yükle.
- [ ] 13 Kasım 2023'ten sonra açılan **kişisel** hesaplarda yayın izni için en az **12 test kullanıcısı** teste katılmalı ve **14 gün kesintisiz** testte kalmalı. Ayrılıp dönenin süresi baştan başlar. ([Google'ın sayfası](https://support.google.com/googleplay/android-developer/answer/14151465))
- [ ] 14 gün dolunca Play Console'dan yayın izni (production access) iste.

## 6. iOS: TestFlight

- [ ] App Store Connect'te uygulamayı oluştur. Bundle ID: `com.blockfill.game`.
- [ ] `npm run cap:sync && npm run release:check`
- [ ] Xcode'da `ios/App/App.xcodeproj` dosyasını aç, **App → Signing & Capabilities → Team** bölümünde hesabını seç.
- [ ] Cihaz olarak **Any iOS Device** seç, **Product → Archive**, ardından **Distribute App** ile App Store Connect'e yükle.
- [ ] TestFlight'tan telefonuna kur ve 8. adımdaki listeyi dene.
- [ ] Her yeni yüklemede Xcode'daki **Build** numarası bir artmalı (şu an `1`).

İlk sürüm yalnızca iPhone içindir, iPad ekran görüntüsü gerekmez. Apple incelemede oyunu iPad'de iPhone boyutunda açabilir.

## 7. Mağaza formları

Oyunun kendisi hiçbir veriyi bize göndermez; aşağıdakilerin hepsi Google AdMob'dan gelir. Formların doğruluğundan geliştirici sorumludur ve Google sayfaları SDK'nın en son sürümünü anlatır: göndermeden önce linklerden bir kez daha kontrol et.

### App Store: App Privacy

"Do you collect data?" sorusuna **Yes**. Kaynak: [Google'ın iOS veri sayfası](https://developers.google.com/admob/ios/privacy/data-disclosure) ve kurulu SDK'nın (12.14.0) gizlilik bildirimi (`PrivacyInfo.xcprivacy`).

| Apple'daki veri türü | Kullanıcıya bağlı | Takip (tracking) |
|---|---|---|
| Coarse Location (IP adresinden) | Evet | Hayır |
| Device ID (reklam kimliği) | Evet | **Evet** |
| Product Interaction | Evet | Hayır |
| Advertising Data | Evet | Hayır |
| Performance Data | Evet (*) | Hayır |
| Crash Data | Hayır | Hayır |
| Other Diagnostic Data | Hayır | Hayır |

(*) Kurulu SDK'nın bildirimi "bağlı değil", Google'ın güncel sayfası "user-associated" diyor. Daha geniş olan beyan yazıldı.

Amaçlar: hepsi için **Third-Party Advertising**, **Developer's Advertising or Marketing** ve **Analytics**; yalnızca Crash Data için **Analytics**. Google'ın izin formu (UMP) ayrıca Coarse Location, Performance Data ve Product Interaction için **App Functionality** bildiriyor.

### Google Play: Data safety

Kaynak: [Google'ın Android veri sayfası](https://developers.google.com/admob/android/privacy/play-data-disclosure). Sayfaya göre bu veriler otomatik olarak hem **toplanır (collected)** hem **paylaşılır (shared)**; amaçlar reklam, analiz ve sahtekârlığı önleme; aktarım TLS ile **şifrelidir**.

| Google'ın saydığı veri | Formdaki karşılığı |
|---|---|
| IP adresi (yaklaşık konum tahmini) | Location → Approximate location |
| Uygulama açılışı, dokunma, video izleme | App activity → App interactions |
| Çökme kayıtları | App info and performance → Crash logs |
| Açılış süresi, takılma, enerji kullanımı | App info and performance → Diagnostics |
| Reklam kimliği, app set ID ve varsa cihazdaki oturum açılmış hesaplara bağlı kimlikler | Device or other IDs |

Sağ sütundaki eşleştirme bizim yorumumuzdur; Google sayfası formdaki kategori adlarını vermez.

- [ ] **Ads:** uygulama reklam içeriyor → Yes.
- [ ] **Advertising ID:** kullanılıyor → Yes (AdMob `AD_ID` iznini manifeste ekliyor), amaç reklam ve analiz.

## 8. Gerçek telefonda test (iOS ve Android)

Şimdiye kadarki testlerin çoğu bilgisayarda, fareyle ve otomatik yapıldı.

- [ ] Android'de gerçek cihaz: oyun kuruluyor, açılıyor, üç mod oynanıyor, geri tuşu doğru çalışıyor
- [ ] ALL CLEAR'da +3,000 sayması bittikten sonra da ekranda kalıyor
- [ ] Pratik modu ve sürükle-bırak parmakla düzgün çalışıyor
- [ ] Sığar / sığmaz önizlemesi parmağın altında görünüyor
- [ ] Ses efektleri ve müzik hoparlörde dengeli; Off / Low / Medium / High kademeleri fark ediliyor
- [ ] iPhone sessiz düğmesi açıkken ne olduğu (Web Audio sessize alınır, bu beklenen davranış)
- [ ] Uygulama arka plana gidip gelince müzik durup yeniden başlıyor
- [ ] Ödüllü reklam açılınca müzik susuyor, kapanınca geri geliyor
- [ ] Endless'ta sıkışınca "Watch Ad to Continue" gerçek reklamla çalışıyor; reklam yarıda kapatılınca hak geri geliyor
- [ ] Küçük ekranda (iPhone SE boyu) ayarlar penceresi ve pratik ekranı sığıyor

## Mağaza görselleri ve metni (hazır)

- **Google Play tanıtım görseli:** `resources/store-feature-graphic/google-play-1024x500.png`
- **iOS ekran görüntüleri:** `resources/store-screenshots/ios-6.7/`, 1290×2796
- **Android ekran görüntüleri:** `resources/store-screenshots/android/`, 1080×1920
- **Mağaza metni:** `resources/store-screenshots/listing.md`

Oyunda görünür bir değişiklik olursa görseller yeniden çekilmeli.

## Kural

Oyun tamamen offline oynanır. Reklamlar isteğe bağlı ödüllü videodur: oyuncu isterse kristal kazanmak ya da Endless'ta sıkışınca oyuna devam etmek (oyun başına bir kez) için izler. Zorunlu reklam yoktur.
