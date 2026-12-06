# Block Fill: yayın öncesi yapılacaklar

## 1. Gerçek AdMob numaraları

Kodda şu an Google'ın **test** numaraları var. Bunlarla reklamlar "Test Ad" yazısıyla görünür ve para kazandırmaz.

### Numaraları alma (AdMob hesabında)
1. admob.google.com adresine Google hesabıyla gir. İlk girişte ülke, saat dilimi ve ödeme bilgileri istenir.
2. **Apps → Add app → Android**
   - "Is the app listed on a supported app store?" sorusuna şimdilik **No** de.
   - Uygulama adı: **Block Fill**
3. Bu uygulamada **Ad units → Add ad unit → Rewarded** seç. Adı "Earn Crystals" olabilir, ödül ayarları varsayılan kalabilir.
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

Oyunda görünür bir değişiklik olursa görseller yeniden çekilmeli.

## Kural
Oyun tamamen offline oynanır. Reklamlar yalnız kristal isteyen oyuncuya isteğe bağlı ödüllü videodur; zorunlu reklam yoktur.
