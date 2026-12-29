# VitaSmart: Akıllı Klinik Web Sitesi

VitaSmart, Web Tasarımının Temelleri dersi final projesidir. Grafik Animasyon 1 dersinde Photoshop ile hazırlanan web ve mobil arayüz tasarımının çalışan, responsive ve iki dilli (Türkçe / İngilizce) siteye dönüştürülmüş halidir.

> Bu bir öğrenci projesidir. Klinik, doktorlar ve iletişim bilgileri örnektir; iletişim formu veri göndermez.

**Canlı site:** https://vitasmart-gamma.vercel.app

## Teknolojiler

- [Next.js 16](https://nextjs.org) (App Router, statik üretim) ve React 19
- TypeScript
- Tailwind CSS 4
- Three.js (sanal turdaki 3D muayene odası)
- Plus Jakarta Sans ve Inter (`next/font`)

## Sayfalar

| Sayfa | Türkçe | İngilizce |
| --- | --- | --- |
| Ana sayfa | `/tr` | `/en` |
| Hizmetler | `/tr/hizmetler` | `/en/hizmetler` |
| Hizmet detayları | `/tr/hizmetler/tele-tip`, `check-up`, `ai-on-degerlendirme` | `/en/hizmetler/...` |
| Doktorlar | `/tr/doktorlar` | `/en/doktorlar` |
| Sanal tur | `/tr/sanal-tur` | `/en/sanal-tur` |
| İletişim | `/tr/iletisim` | `/en/iletisim` |
| Hasta rehberi | `/tr/hasta-rehberi` | `/en/hasta-rehberi` |
| 404 | bilinmeyen tüm adresler | bilinmeyen tüm adresler |

## Kurulum

Node.js 20.9 veya üzeri gerekir.

```bash
npm install
npm run dev
```

Site http://localhost:3000 adresinde açılır. Üretim sürümü için:

```bash
npm run build
npm start
```

Vercel dışında yayınlarken canlı adresi `NEXT_PUBLIC_SITE_URL` ortam değişkeniyle verin. Sitemap, canonical ve Open Graph adresleri bu değeri kullanır.

## Proje yapısı

```
app/globals.css        Stil rehberi: renk, font, boşluk ve köşe değerleri
app/[lang]/            Sayfalar (tr ve en)
components/            Header, footer, kart, düğme, form, slider
lib/dictionaries/      Türkçe ve İngilizce metinler
lib/site.ts            Adresler ve sayfa metadata yardımcıları
public/                WebP görseller, ikonlar, Open Graph görselleri
```

## Kaynaklar

- Fotoğraflar: [Pexels](https://www.pexels.com)
- Yapay zekâ aracı: Claude Code, [impeccable](https://impeccable.style) skill'i ile
