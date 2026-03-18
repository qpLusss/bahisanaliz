# Kaptan Futbol Analiz - Tauri MVP

Bu proje, sade bir Tauri masaustu uygulamasi olarak hazirlandi.

## Bu surumde neler var?
- Gecmis skor sayfasi linki giris ekrani
- Rust tarafinda `analyze_match` komutu
- Linki backend tarafinda cekip HTML/text okuma akisi
- Sayfa metninden skor satiri ve H2H kaydi cikarmaya calisan parser
- 1X2, KG Var, 2.5 ust ve 3.5 ust olasilik kartlari
- Yorum ureten analiz motoru
- Sade ve anlasilir tek ekran arayuz

## Bu surum nasil calisir?
Uygulama canli maca baglanmaz.
Kullanici gecmis skorlarin bulundugu linki yapistirir.
Rust backend su adimlari uygular:
1. Linki ceker
2. Sayfanin title ve body/script metnini toplar
3. `Takim A 2-1 Takim B` benzeri skor satirlarini ayiklar
4. Ev sahibi ve deplasman takimlarini sayfa basligindan veya URL'den cikarir
5. Son form, H2H ve gol egilimlerinden market olasiliklari uretir

## Onemli sinir
Bu surum genel amacli bir parser kullanir.
Asagidaki durumlarda analiz basarisiz olabilir:
- Sayfa bot korumaliysa
- Skorlar sadece JavaScript ile sonradan yukleniyorsa
- Sayfa metninde takim ve skorlar okunabilir formatta degilse

## Desteklenen satir tipi ornegi
- `Galatasaray 2-1 Fenerbahce`
- `03-03-2026 Galatasaray 2-1 Fenerbahce`

## Calistirma
1. Node.js kur
2. Rust kur
3. Tauri sistem gereksinimlerini kur
4. Proje klasorunde bagimliliklari yukle:
   - `npm install`
5. Gelistirme modunda calistir:
   - `npm run tauri dev`

## Paketleme
- `npm run tauri build`

## Kritik dosyalar
- `index.html` -> arayuz iskeleti
- `src/styles.css` -> sade tema
- `src/main.js` -> Tauri ile frontend baglantisi
- `src-tauri/src/commands.rs` -> invoke edilen komutlar
- `src-tauri/src/engine.rs` -> link cekme, parse etme ve analiz motoru
- `src-tauri/src/models.rs` -> veri modelleri
- `src-tauri/tauri.conf.json` -> Tauri konfigi

## Sonraki mantikli gelistirme adimi
Hedef sitene ozel parser eklemek:
- CSS selector bazli cekme
- Tarih parse etme
- Ev/deplasman ayrimini daha net okuma
- Takim isimlerini alias tablosuyla esitlestirme
- Gerekirse ham metin yapistirma yedek modu ekleme
