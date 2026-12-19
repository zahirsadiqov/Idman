# SPS

Azərbaycan dilində React və Vite ilə qurulmuş idman saytı. Kataloqda 24 kanal və yayım platforması, 6 idman növü və 8 video var.

## İşə salmaq

Node.js 24 ilə yoxlanılıb.

```sh
npm ci
npm run dev
```

Windows PowerShell skriptləri bloklayırsa, `npm` əvəzinə `npm.cmd` istifadə edə bilərsiniz. İnkişaf serveri üçün əsas ünvan [localhost:5173](http://localhost:5173)-dür.

| Əmr | Nə edir |
| --- | --- |
| `npm test` | Kataloqu, axtarışı və Bakı vaxtına görə gün sərhədlərini yoxlayır |
| `npm run build` | Brauzer fayllarını `dist/` qovluğunda yaradır |
| `npm run preview` | Yığılmış versiyanı oyun API-si ilə birlikdə lokal açır |

## Fayllar

| Yol | Təyinat |
| --- | --- |
| `src/App.jsx` | Səhifələri, axtarışı, pleyeri və seçilmişləri birləşdirir |
| `src/pages/` | Ana səhifə, kanal və video kataloqu, oyunlar |
| `src/components/` | Menyu, banner, idman kartları, kanal loqoları, dialoqlar və komponentlərə aid CSS |
| `src/styles/base.css` | Rənglər, şriftlər, düymələr və ümumi ekran qaydaları |
| `src/data/` | Kanallar, videolar, əsas bannerlərin sırası və idman növləri |
| `src/hooks/` | URL üzrə naviqasiya və brauzer yaddaşı |
| `src/utils/search.js` | Azərbaycan hərfləri ilə və sadələşdirilmiş yazılışla axtarış |
| `src/services/scoreboard.js` | Liqalar, oyunlar, qısa müddətli keş və Bakı vaxtı |
| `api/games.js` | Yeddi günlük təqvimdən seçilən gün üçün məlumat qaytaran Node.js funksiyası |
| `public/channels/`, `public/images/` | Loqolar, bannerlər və video şəkilləri |

## Kanal əlavə etmək

Loqonu `public/channels/` qovluğuna qoyun. `src/data/channels.js` faylındakı siyahıya yeni obyekt əlavə edin. Birinci altı kanal ana səhifədə görünür.

```js
{
  id: 'yeni-kanal',
  name: 'Yeni kanal',
  country: 'Azərbaycan',
  sports: ['football', 'basketball'],
  logo: 'yeni-kanal.webp',
  color: '#225cb0',
  url: 'https://example.com/',
}
```

`id` kanallar və videolar arasında unikal olmalıdır. İdman növlərinin açarlarını `src/data/sports.js` faylından götürün. İstəyə görə `guide` ilə proqram səhifəsini, `more` ilə əlavə yayımları, `youtube` ilə sayt daxilində göstərilə bilən rəsmi YouTube yayımının video ID-sini əlavə edin.

## Videolar və seçimlər

`src/data/videos.js` hər video üçün rəsmi YouTube ID-si saxlayır. Uyğun şəkil `public/images/videos/ID.webp` ünvanından oxunur. Saytda göstərilməsinə məhdudiyyət qoyulan videolarda `watch` sahəsi liqanın və ya klubun səhifəsini göstərir. Yayımın mövcudluğu regiondan, abunədən və yayımçının qərarından asılıdır.

Axtarış `Ctrl + K` və ya `⌘ + K` ilə açılır. Seçilmişlər və son 15 baxış yalnız həmin brauzerin yaddaşında qalır. Profil menyusundan tarixçəni təmizləmək olur.

## Oyunlar və yerləşdirmə

`vite.config.js` həm `dev`, həm də `preview` zamanı `/api/games?date=YYYYMMDD` sorğularını `api/games.js` funksiyasına ötürür. Oyunlar [ESPN](https://www.espn.com/) məlumatları əsasında Bakı vaxtı ilə göstərilir. Səhifə açıq olanda siyahı 90 saniyədən bir yenilənir. Məlumat mənbəyi işləmədikdə sayt yenidən yoxlamağı təklif edir. Kanal proqramları üçün birbaşa rəsmi keçidlər var.

Dərc edərkən `dist/` ilə yanaşı `/api/games` üçün Node.js funksiyasını və onun `src/services/scoreboard.js` asılılığını yerləşdirin. Təkcə statik fayllar yerləşdirildikdə brauzerin ESPN-ə birbaşa sorğusu CORS qaydalarına görə bloklana bilər.

[Şəkillərin mənbələri və ImageGen sorğuları](docs/images.md)
