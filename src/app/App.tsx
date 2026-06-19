import { useState, useEffect } from "react";
import { Lock, Star, CheckCircle2, Trophy, ChevronRight, Play, Unlock } from "lucide-react";

// ── Constants ─────────────────────────────────────────────────────────────
const QUESTIONS_PER_LEVEL = 9;
const POINTS_PER_QUESTION = 10;
const UNLOCK_THRESHOLD = 0.70; // 70%
const MAX_POINTS_PER_LEVEL = QUESTIONS_PER_LEVEL * POINTS_PER_QUESTION; // 90

// ── Types ─────────────────────────────────────────────────────────────────
interface Level {
  id: number;
  title: string;
  subtitle: string;
  year: string;
  earnedPoints: number;
}

interface World {
  id: number;
  era: string;
  title: string;
  years: string;
  color: string;
  glowColor: string;
  levels: Level[];
}

// ── Data ──────────────────────────────────────────────────────────────────
const WORLDS_DATA: World[] = [
  {
    id: 1,
    era: "Sezon 1",
    title: "Doğumdan Önce Gelen Müjde",
    years: "Doğumdan Önce — M. 570",
    color: "#e8c47a",
    glowColor: "rgba(232,196,122,0.30)",
    levels: [
      { id: 1,  title: "İbrahim'in Duası",             subtitle: "Kâbe'nin yükselişi ve «içlerinden bir peygamber gönder» duası",    year: "M.Ö.",    earnedPoints: 90 },
      { id: 2,  title: "Bir Yusuf Misali: Abdullah",   subtitle: "Baba Abdullah b. Abdülmuttalib'in hikâyesi ve kurban adağı",        year: "~M.545",  earnedPoints: 80 },
      { id: 3,  title: "Kanat Geren Fil: Fil Vakası",  subtitle: "Ebrehe'nin ordusu ve Kâbe'nin korunması",                           year: "M.570",   earnedPoints: 90 },
      { id: 4,  title: "Âmine'nin Müjdeli Bekleyişi",  subtitle: "Hamilelik, rüyalar ve doğum işaretleri",                            year: "M.570",   earnedPoints: 70 },
      { id: 5,  title: "Efendimizin Doğumu",           subtitle: "Rebiülevvel'de dünyaya gelişi",                                     year: "M.570",   earnedPoints: 0  },
    ],
  },
  {
    id: 2,
    era: "Sezon 2",
    title: "Çölde Büyüyen Yetim",
    years: "M. 570 – 582",
    color: "#d4924a",
    glowColor: "rgba(212,146,74,0.30)",
    levels: [
      { id: 6,  title: "Bu Ayrılık Sevgidendir",               subtitle: "Sütanne Hz. Halîme ve Benî Sa'd'da bereketli yıllar",        year: "M.570",  earnedPoints: 0 },
      { id: 7,  title: "Göğsün Yarılması (Şakk-ı Sadr)",       subtitle: "Halîme'nin kaygısı ve mübarek işaret rivayeti",              year: "M.573",  earnedPoints: 0 },
      { id: 8,  title: "Abdullah'ın Yetimi, Öksüz Kalıyor",    subtitle: "Annesi Hz. Âmine'nin Ebvâ'da vefatı",                       year: "M.576",  earnedPoints: 0 },
      { id: 9,  title: "Dedenin Şefkati ve Vedası",            subtitle: "Abdülmuttalib'in himayesi ve vefatı",                        year: "M.578",  earnedPoints: 0 },
      { id: 10, title: "Amca, Babanın Yarısıdır",              subtitle: "Ebû Tâlib'in himayesi ve çobanlık",                          year: "M.578",  earnedPoints: 0 },
      { id: 11, title: "Busrâ Yolu ve Rahip Bahîra",           subtitle: "İlk Şam yolculuğu ve peygamberlik işareti",                  year: "M.582",  earnedPoints: 0 },
    ],
  },
  {
    id: 3,
    era: "Sezon 3",
    title: "El-Emîn",
    years: "M. 582 – 610",
    color: "#c8a86e",
    glowColor: "rgba(200,168,110,0.28)",
    levels: [
      { id: 12, title: "Efendimizin Gençlik Yılları",                subtitle: "Ficâr Harbi ve Hılfu'l-Fudûl — adalet yemini",             year: "M.590",  earnedPoints: 0 },
      { id: 13, title: "Çobanlıktan Ticarete: el-Emîn",              subtitle: "Emanet ve dürüstlükle kazanılan «güvenilir» lakabı",       year: "M.590",  earnedPoints: 0 },
      { id: 14, title: "Hz. Hatice",                                 subtitle: "Ticaret kervanı, sadakat ve evlilik",                       year: "M.595",  earnedPoints: 0 },
      { id: 15, title: "Peygamberin Yuvasında İki Güzel İnsan",      subtitle: "Mutlu aile hayatı ve çocukları",                           year: "M.595",  earnedPoints: 0 },
      { id: 16, title: "Muhammedü'l-Emîn Geliyor!",                 subtitle: "Kâbe hakemliği ve Hacerü'l-Esved meselesi",                 year: "M.605",  earnedPoints: 0 },
      { id: 17, title: "Hira'nın Sessizliği",                        subtitle: "Tefekkür, yalnızlık ve vahiy öncesi arayış",               year: "M.609",  earnedPoints: 0 },
    ],
  },
  {
    id: 4,
    era: "Sezon 4",
    title: "İlk Vahiy ve Gizli Davet",
    years: "M. 610 – 613",
    color: "#a78bfa",
    glowColor: "rgba(167,139,250,0.28)",
    levels: [
      { id: 18, title: "Âlemler Sana Muhtaç: «Oku!»",           subtitle: "İlk vahiy ve Alak sûresinin inişi",                           year: "M.610",  earnedPoints: 0 },
      { id: 19, title: "Örtüye Bürünen Nebî",                   subtitle: "İlk korku, Hz. Hatice'nin teselli edişi, Varaka b. Nevfel",    year: "M.610",  earnedPoints: 0 },
      { id: 20, title: "«Kalk ve Uyar!»",                       subtitle: "Fetret-i vahiy ve Müddessir ile davetin emri",                 year: "M.610",  earnedPoints: 0 },
      { id: 21, title: "İlk Müslümanlar",                       subtitle: "Hatice, Ali, Zeyd ve ilk inananlar halkası",                   year: "M.610",  earnedPoints: 0 },
      { id: 22, title: "Bir İslam Davetçisi: Hz. Ebû Bekir",    subtitle: "İslam'a girişi ve davetteki rolü",                             year: "M.610",  earnedPoints: 0 },
      { id: 23, title: "Erkam'ın Gizli Evi",                    subtitle: "Gizli buluşma merkezi ve ilk eğitim",                          year: "M.613",  earnedPoints: 0 },
    ],
  },
  {
    id: 5,
    era: "Sezon 5",
    title: "Safâ'dan Yükselen Ses",
    years: "M. 613 – 615",
    color: "#c084fc",
    glowColor: "rgba(192,132,252,0.25)",
    levels: [
      { id: 24, title: "Önce En Yakın Akrabalarını Uyar",     subtitle: "Yakın akrabaya açık davet",                                     year: "M.613",  earnedPoints: 0 },
      { id: 25, title: "Safâ Tepesi'nden Sonsuzluğa",         subtitle: "Tüm Mekke'ye açık ilan",                                        year: "M.613",  earnedPoints: 0 },
      { id: 26, title: "Safâ Tepesi'nden Rahmet Yağıyor",     subtitle: "Davete gelen tepkiler ve ilk dirençler",                         year: "M.613",  earnedPoints: 0 },
      { id: 27, title: "Allah Nûrunu Tamamlayacaktır",        subtitle: "Kureyş'in teklifleri ve kararlı reddediş",                       year: "M.614",  earnedPoints: 0 },
      { id: 28, title: "Güneşi Sağ Elime, Ay'ı Sol Elime",   subtitle: "Amca üzerinden baskı ve sarsılmaz duruş",                        year: "M.615",  earnedPoints: 0 },
    ],
  },
  {
    id: 6,
    era: "Sezon 6",
    title: "Ateşten İmtihan",
    years: "M. 615 – 619",
    color: "#f87171",
    glowColor: "rgba(248,113,113,0.25)",
    levels: [
      { id: 29, title: "Deve İşkembesi ve Alaylar",                   subtitle: "Mekke'de eziyet ve hakaretlerin artışı",                  year: "M.615",  earnedPoints: 0 },
      { id: 30, title: "Kızgın Kumlarda «Ehad! Ehad!»",               subtitle: "Bilâl, Yâsir ailesi ve ilk şehid Sümeyye",               year: "M.615",  earnedPoints: 0 },
      { id: 31, title: "Hiç Kimse O'nun Kadar Çile Çekmedi",          subtitle: "Efendimize yapılan eziyetler (Ukbe, Ebû Leheb)",          year: "M.615",  earnedPoints: 0 },
      { id: 32, title: "Habeşistan Hicreti I",                        subtitle: "Deniz aşırı ilk sığınak",                                 year: "M.615",  earnedPoints: 0 },
      { id: 33, title: "Necâşî'nin Huzurunda (Habeşistan II)",        subtitle: "Cafer'in konuşması ve adil hükümdar",                     year: "M.616",  earnedPoints: 0 },
      { id: 34, title: "Hz. Hamza Müslüman Oluyor",                   subtitle: "Davete güç katan iman",                                   year: "M.616",  earnedPoints: 0 },
      { id: 35, title: "Hz. Ömer Müslüman Oluyor",                    subtitle: "Mekke'de dönüm noktası",                                  year: "M.616",  earnedPoints: 0 },
    ],
  },
  {
    id: 7,
    era: "Sezon 7",
    title: "Kuşatma ve Hüzün",
    years: "M. 617 – 621",
    color: "#fb923c",
    glowColor: "rgba(251,146,60,0.25)",
    levels: [
      { id: 36, title: "Yıkılmayan Duvarlar: Şi'b-i Ebî Tâlib",  subtitle: "Üç yıllık boykot ve açlık",                               year: "M.617",  earnedPoints: 0 },
      { id: 37, title: "Yırtılan Sahife",                          subtitle: "Boykotun sona erişi",                                     year: "M.619",  earnedPoints: 0 },
      { id: 38, title: "Hüzün Yılı",                               subtitle: "Ebû Tâlib ve Hz. Hatice'nin vefatı",                     year: "M.619",  earnedPoints: 0 },
      { id: 39, title: "Miraca Giden Yol Tâif'ten Geçer",          subtitle: "Tâif'te atılan taşlar, edilen dualar",                   year: "M.620",  earnedPoints: 0 },
    ],
  },
  {
    id: 8,
    era: "Sezon 8",
    title: "Göklere Yükseliş ve Hicret",
    years: "M. 621 – 622",
    color: "#60a5fa",
    glowColor: "rgba(96,165,250,0.25)",
    levels: [
      { id: 40, title: "İsrâ ve Mi'râc",                  subtitle: "Gece yolculuğu ve namazın farz kılınışı",                     year: "M.621",  earnedPoints: 0 },
      { id: 41, title: "Akabe Biatları",                  subtitle: "Medineli yiğitlerin verdiği söz",                              year: "M.621",  earnedPoints: 0 },
      { id: 42, title: "Yesrib'e Açılan Kapı: Mus'ab",   subtitle: "İslam'ın Medine'ye taşınması",                                 year: "M.621",  earnedPoints: 0 },
      { id: 43, title: "Sevr Mağarası ve Örümcek Ağı",   subtitle: "Suikast planı ve hicretin başlangıcı",                         year: "M.622",  earnedPoints: 0 },
      { id: 44, title: "Sürâka'nın Atı",                 subtitle: "Takip, çöken at ve Kubâ yolu",                                 year: "M.622",  earnedPoints: 0 },
      { id: 45, title: "Medine'ye Coşkulu Giriş",        subtitle: "Kasvâ'nın durduğu yer ve karşılama",                          year: "M.622",  earnedPoints: 0 },
    ],
  },
  {
    id: 9,
    era: "Sezon 9",
    title: "Yeni Medeniyet",
    years: "M. 622 – 624",
    color: "#4ade80",
    glowColor: "rgba(74,222,128,0.23)",
    levels: [
      { id: 46, title: "Mescid-i Nebevî",                subtitle: "Şehrin kalbinin inşası",                                       year: "M.622",  earnedPoints: 0 },
      { id: 47, title: "İslâm Kardeşliği (Muâhât)",      subtitle: "Muhacir–Ensar kardeşliği",                                     year: "M.622",  earnedPoints: 0 },
      { id: 48, title: "Ezan-ı Muhammedî",               subtitle: "Namaza çağrının doğuşu",                                       year: "M.623",  earnedPoints: 0 },
      { id: 49, title: "Medine İslam Devleti",           subtitle: "Medine Vesikası — ilk anayasa",                                year: "M.623",  earnedPoints: 0 },
      { id: 50, title: "Müminlerin Annesi Hz. Âişe",     subtitle: "Ev ve aile hayatı",                                            year: "M.623",  earnedPoints: 0 },
      { id: 51, title: "Kıblenin Dönüşü",               subtitle: "Kâbe'ye yönelme ve yeni düzen",                                year: "M.624",  earnedPoints: 0 },
    ],
  },
  {
    id: 10,
    era: "Sezon 10",
    title: "Kılıçların Gölgesinde",
    years: "M. 624 – 627",
    color: "#f43f5e",
    glowColor: "rgba(244,63,94,0.22)",
    levels: [
      { id: 52, title: "Allah Yolunda Cihad",            subtitle: "Cihadın izni ve gerçek anlamı",                                year: "M.624",  earnedPoints: 0 },
      { id: 53, title: "Bedir Gazvesi: 313 Yürek",       subtitle: "İlk büyük zafer",                                              year: "M.624",  earnedPoints: 0 },
      { id: 54, title: "Benî Kaynukâ",                   subtitle: "Medine içi ilk ahde vefasızlık",                               year: "M.624",  earnedPoints: 0 },
      { id: 55, title: "Uhud Gazvesi",                   subtitle: "Okçular tepesi sınavı ve Hz. Hamza'nın şehadeti",              year: "M.625",  earnedPoints: 0 },
      { id: 56, title: "Recî ve Bi'r-i Maûne",           subtitle: "Pusuya düşürülen muallim ve davetçiler",                       year: "M.625",  earnedPoints: 0 },
      { id: 57, title: "Benî Nadîr",                     subtitle: "İhanet ve sürgün",                                             year: "M.625",  earnedPoints: 0 },
      { id: 58, title: "Hendek Gazvesi",                 subtitle: "Kuşatma, Selmân-ı Fârisî ve hendek",                           year: "M.627",  earnedPoints: 0 },
      { id: 59, title: "Benî Kurayza",                   subtitle: "Kuşatma sonrası hesaplaşma",                                   year: "M.627",  earnedPoints: 0 },
    ],
  },
  {
    id: 11,
    era: "Sezon 11",
    title: "Diplomasi ve Fethin Yolu",
    years: "M. 628 – 629",
    color: "#38bdf8",
    glowColor: "rgba(56,189,248,0.22)",
    levels: [
      { id: 60, title: "Hudeybiye Antlaşması",           subtitle: "Görünüşte taviz, hakikatte zafer",                             year: "M.628",  earnedPoints: 0 },
      { id: 61, title: "Mühürlü Mektuplar",              subtitle: "Herakliyus, Kisrâ, Necâşî, Mukavkıs'a davet",                 year: "M.628",  earnedPoints: 0 },
      { id: 62, title: "Hayber'in Fethi",                subtitle: "Kuzeyin emniyeti ve Hz. Ali'nin kahramanlığı",                  year: "M.629",  earnedPoints: 0 },
      { id: 63, title: "Umretü'l-Kazâ",                  subtitle: "Mekke'ye barışçıl dönüş",                                     year: "M.629",  earnedPoints: 0 },
      { id: 64, title: "Mûte Savaşı",                   subtitle: "Üç sancaktarın şehadeti ve Hâlid'in komutayı alışı",           year: "M.629",  earnedPoints: 0 },
    ],
  },
  {
    id: 12,
    era: "Sezon 12",
    title: "Fetih",
    years: "M. 630",
    color: "#fbbf24",
    glowColor: "rgba(251,191,36,0.25)",
    levels: [
      { id: 65, title: "On Bin Ateş: Mekke'nin Fethi",  subtitle: "Şehre kan dökülmeden giriş",                                   year: "M.630",  earnedPoints: 0 },
      { id: 66, title: "Putların Düşüşü ve Büyük Af",   subtitle: "«Bugün size kınama yoktur!»",                                  year: "M.630",  earnedPoints: 0 },
      { id: 67, title: "Huneyn Gazvesi",                subtitle: "Çokluğun gurura yenildiği imtihan",                            year: "M.630",  earnedPoints: 0 },
      { id: 68, title: "Tâif Kuşatması",                subtitle: "Eski yaraya merhametle dönüş",                                 year: "M.630",  earnedPoints: 0 },
    ],
  },
  {
    id: 13,
    era: "Sezon 13",
    title: "Görev Tamamlandı",
    years: "M. 630 – 632",
    color: "#e2e8f0",
    glowColor: "rgba(226,232,240,0.18)",
    levels: [
      { id: 69, title: "Tebük Seferi",                        subtitle: "Zorluk ordusunun sınavı — son büyük sefer",               year: "M.630",  earnedPoints: 0 },
      { id: 70, title: "Elçiler Yılı (Senetü'l-Vüfûd)",       subtitle: "Kabilelerin bölük bölük İslam'a girişi",                  year: "M.631",  earnedPoints: 0 },
      { id: 71, title: "Vedâ Haccı ve Vedâ Hutbesi",          subtitle: "Evrensel insan hakları mesajı",                           year: "M.632",  earnedPoints: 0 },
      { id: 72, title: "Refîk-i A'lâ",                        subtitle: "Vefat ve geride bırakılan miras",                        year: "M.632",  earnedPoints: 0 },
    ],
  },
];

// ── Derived helpers ───────────────────────────────────────────────────────
function worldEarned(w: World) {
  return w.levels.reduce((s, l) => s + l.earnedPoints, 0);
}
function worldCapacity(w: World) {
  return w.levels.length * MAX_POINTS_PER_LEVEL;
}
function worldProgress(w: World) {
  return worldEarned(w) / worldCapacity(w);
}
function isWorldUnlocked(worlds: World[], idx: number) {
  if (idx === 0) return true;
  return worldProgress(worlds[idx - 1]) >= UNLOCK_THRESHOLD;
}
function levelStatus(world: World, levelIdx: number, worldUnlocked: boolean): "completed" | "active" | "locked" {
  if (!worldUnlocked) return "locked";
  const level = world.levels[levelIdx];
  if (level.earnedPoints > 0) return "completed";
  // first level with 0 points and all previous are completed = active
  const prevAllDone = world.levels.slice(0, levelIdx).every((l) => l.earnedPoints > 0);
  if (prevAllDone) return "active";
  return "locked";
}
function levelStars(earned: number, max: number) {
  const pct = earned / max;
  if (pct >= 0.9) return 3;
  if (pct >= 0.65) return 2;
  if (pct > 0) return 1;
  return 0;
}
function totalEarned(worlds: World[]) {
  return worlds.reduce((s, w) => s + worldEarned(w), 0);
}

// ── SVG Background elements ───────────────────────────────────────────────
const STARS_DATA = Array.from({ length: 90 }, (_, i) => ({
  x: (i * 137.508) % 100,
  y: (i * 73.312) % 60,
  r: i % 5 === 0 ? 2.2 : i % 3 === 0 ? 1.6 : 1.1,
  o: 0.35 + (i % 9) * 0.07,
  dur: 2.5 + (i % 6) * 0.5,
  delay: (i % 8) * 0.35,
}));

function DesertBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Photo */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1712277851184-fe23844036ab?w=1920&h=1080&fit=crop&auto=format)",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          filter: "saturate(0.5) brightness(0.22)",
        }}
      />
      {/* Sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, #040712 0%, #080f28 35%, #0d1840 60%, #110c02 100%)",
          opacity: 0.9,
        }}
      />
      {/* Stars */}
      {STARS_DATA.map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.r,
            height: s.r,
            background: "#fff",
            opacity: s.o,
            animation: `twinkle ${s.dur}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      {/* Crescent moon */}
      <svg className="absolute" style={{ top: 32, right: 56, width: 60, height: 60, opacity: 0.9 }} viewBox="0 0 60 60">
        <defs>
          <radialGradient id="mg" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#fff8e1" />
            <stop offset="100%" stopColor="#e8b86d" />
          </radialGradient>
        </defs>
        <circle cx="30" cy="30" r="26" fill="#e8b86d" opacity="0.07" />
        <circle cx="30" cy="30" r="18" fill="#e8b86d" opacity="0.06" />
        <path d="M 30 7 A 23 23 0 1 1 30 53 A 15 15 0 1 0 30 7 Z" fill="url(#mg)" />
      </svg>
      {/* Islamic geometric pattern overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.038]" style={{ pointerEvents: "none" }}>
        <defs>
          <pattern id="geo" x="0" y="0" width="56" height="56" patternUnits="userSpaceOnUse">
            <polygon
              points="28,3 32,20 47,12 36,24 53,28 36,32 47,44 32,36 28,53 24,36 9,44 20,32 3,28 20,24 9,12 24,20"
              fill="none" stroke="#e8b86d" strokeWidth="0.6"
            />
            <circle cx="28" cy="28" r="6.5" fill="none" stroke="#e8b86d" strokeWidth="0.45" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo)" />
      </svg>
      {/* Minaret silhouettes */}
      <svg className="absolute bottom-0" style={{ left: "4%", width: 70, height: 150, opacity: 0.28 }} viewBox="0 0 70 150">
        <polygon points="35,0 22,28 48,28" fill="#1a0f02" />
        <rect x="28" y="28" width="14" height="122" fill="#1a0f02" />
        <rect x="20" y="55" width="30" height="7" fill="#1a0f02" />
        <rect x="20" y="95" width="30" height="7" fill="#1a0f02" />
      </svg>
      <svg className="absolute bottom-0" style={{ right: "6%", width: 90, height: 190, opacity: 0.22 }} viewBox="0 0 90 190">
        <polygon points="45,0 28,38 62,38" fill="#1a0f02" />
        <rect x="32" y="38" width="26" height="152" fill="#1a0f02" />
        <ellipse cx="45" cy="40" rx="18" ry="9" fill="#1a0f02" />
        <rect x="22" y="85" width="46" height="8" fill="#1a0f02" />
        <rect x="22" y="130" width="46" height="8" fill="#1a0f02" />
      </svg>
      {/* Sand dunes */}
      <svg className="absolute bottom-0 left-0 w-full" style={{ height: 160 }} viewBox="0 0 1440 160" preserveAspectRatio="none">
        <path d="M0,100 C220,48 380,130 560,82 C740,34 880,118 1060,72 C1240,26 1360,108 1440,65 L1440,160 L0,160 Z" fill="#1a0f02" opacity="0.65" />
        <path d="M0,130 C200,95 360,148 520,118 C680,88 840,142 1000,112 C1160,82 1320,138 1440,105 L1440,160 L0,160 Z" fill="#110c01" opacity="0.8" />
      </svg>
    </div>
  );
}

// ── StarRow ───────────────────────────────────────────────────────────────
function StarRow({ count, max, color }: { count: number; max: number; color: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star key={i} className="w-3 h-3"
          fill={i < count ? color : "transparent"}
          stroke={i < count ? color : "#2d3a5a"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

// ── LevelNode ─────────────────────────────────────────────────────────────
function LevelNode({
  level, levelIdx, world, worldUnlocked, isLast,
}: {
  level: Level; levelIdx: number; world: World; worldUnlocked: boolean; isLast: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const status = levelStatus(world, levelIdx, worldUnlocked);
  const isCompleted = status === "completed";
  const isActive = status === "active";
  const isLocked = status === "locked";
  const stars = levelStars(level.earnedPoints, MAX_POINTS_PER_LEVEL);
  const { color, glowColor } = world;

  return (
    <div className="flex items-stretch gap-3">
      {/* Node + connector */}
      <div className="flex flex-col items-center" style={{ minWidth: 40 }}>
        <div
          className="relative flex items-center justify-center rounded-full border-2 transition-all duration-300"
          style={{
            width: 40, height: 40,
            borderColor: isLocked ? "#1a2240" : color,
            background: isCompleted ? color : isActive
              ? `radial-gradient(circle, ${glowColor} 0%, #080c24 70%)`
              : "#080c24",
            boxShadow: isActive ? `0 0 16px ${glowColor}, 0 0 32px ${glowColor}` : hovered && !isLocked ? `0 0 10px ${glowColor}` : "none",
            transform: hovered && !isLocked ? "scale(1.12)" : "scale(1)",
            cursor: isLocked ? "default" : "pointer",
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {isCompleted
            ? <CheckCircle2 className="w-4 h-4" style={{ color: "#06091a" }} />
            : isActive
            ? <Play className="w-3.5 h-3.5 ml-0.5" style={{ color }} />
            : <Lock className="w-3.5 h-3.5" style={{ color: "#2d3a5a" }} />}
          {isActive && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ background: color }} />
          )}
        </div>
        {!isLast && (
          <div className="w-px flex-1 mt-1"
            style={{
              background: isCompleted
                ? `linear-gradient(to bottom, ${color}bb, ${color}22)`
                : "#1a2240",
              minHeight: 28,
            }}
          />
        )}
      </div>

      {/* Card */}
      <div
        className="mb-4 flex-1 rounded-xl border transition-all duration-300 overflow-hidden"
        style={{
          borderColor: isActive ? color : isCompleted ? `${color}40` : "#0e1428",
          background: isActive
            ? `linear-gradient(135deg, #0d1433 55%, ${glowColor})`
            : isCompleted ? "rgba(10,16,44,0.95)" : "rgba(6,9,22,0.80)",
          boxShadow: isActive ? `0 0 0 1px ${color}30, 0 6px 28px ${glowColor}` : "none",
          opacity: isLocked ? 0.45 : 1,
          cursor: isLocked ? "default" : "pointer",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {isActive && (
          <div className="h-px" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
        )}
        <div className="p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span
                  className="text-xs font-bold px-1.5 py-0.5 rounded border"
                  style={{
                    color: isLocked ? "#2d3a5a" : color,
                    borderColor: isLocked ? "#1a2240" : `${color}40`,
                    background: isLocked ? "transparent" : `${glowColor}`,
                    fontFamily: "Nunito, sans-serif",
                    fontSize: "0.65rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  {level.year} CE
                </span>
                {isCompleted && <StarRow count={stars} max={3} color={color} />}
                {isCompleted && (
                  <span className="text-xs font-bold" style={{ color, fontFamily: "Nunito, sans-serif" }}>
                    {level.earnedPoints}/{MAX_POINTS_PER_LEVEL} puan
                  </span>
                )}
              </div>
              <p
                className="font-semibold leading-snug mb-0.5"
                style={{
                  fontFamily: "Cinzel, serif",
                  fontSize: "0.83rem",
                  color: isLocked ? "#2d3a5a" : "#f5eed8",
                  letterSpacing: "0.025em",
                }}
              >
                {level.title}
              </p>
              <p className="text-xs leading-relaxed"
                style={{ fontFamily: "Nunito, sans-serif", color: isLocked ? "#1e2a4a" : "#6b7490", fontSize: "0.75rem" }}>
                {level.subtitle}
              </p>
            </div>
            <div className="shrink-0 flex flex-col items-end gap-1.5">
              <span className="text-xs" style={{ color: isLocked ? "#1e2a4a" : "#3a4260", fontFamily: "Nunito, sans-serif" }}>
                {QUESTIONS_PER_LEVEL} soru
              </span>
              {isActive && (
                <button
                  className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all hover:brightness-110 active:scale-95"
                  style={{
                    background: `linear-gradient(135deg, ${color}, ${color}bb)`,
                    color: "#06091a",
                    fontFamily: "Nunito, sans-serif",
                    boxShadow: `0 3px 12px ${glowColor}`,
                  }}
                >
                  Oyna <ChevronRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── WorldSection ──────────────────────────────────────────────────────────
function WorldSection({ world, idx, allWorlds }: { world: World; idx: number; allWorlds: World[] }) {
  const unlocked = isWorldUnlocked(allWorlds, idx);
  const earned = worldEarned(world);
  const capacity = worldCapacity(world);
  const progress = worldProgress(world);
  const progressPct = Math.min(100, Math.round(progress * 100));
  const completedCount = world.levels.filter((_, i) => levelStatus(world, i, unlocked) === "completed").length;
  const thresholdPts = Math.ceil(capacity * UNLOCK_THRESHOLD);
  const reachedThreshold = earned >= thresholdPts;

  return (
    <div className="mb-10">
      {/* World header */}
      <div
        className="rounded-2xl border p-4 mb-5 relative overflow-hidden"
        style={{
          borderColor: unlocked ? `${world.color}40` : "#0e1428",
          background: unlocked
            ? `linear-gradient(135deg, rgba(10,16,44,0.97) 0%, ${world.glowColor} 100%)`
            : "rgba(5,8,20,0.85)",
        }}
      >
        {/* Decorative arc */}
        {unlocked && (
          <svg className="absolute top-0 right-0 opacity-[0.08]" style={{ width: 90, height: 90 }} viewBox="0 0 90 90">
            <circle cx="90" cy="0" r="55" fill="none" stroke={world.color} strokeWidth="1" />
            <circle cx="90" cy="0" r="70" fill="none" stroke={world.color} strokeWidth="0.5" />
          </svg>
        )}

        <div className="relative z-10">
          {/* Top row: era badge + unlock status */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ fontFamily: "Nunito, sans-serif", color: unlocked ? world.color : "#2d3a5a" }}
              >
                {world.era}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: unlocked ? `${world.color}18` : "#0e1428",
                  color: unlocked ? `${world.color}cc` : "#2d3a5a",
                  fontFamily: "Nunito, sans-serif",
                }}
              >
                {world.years}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {!unlocked && (
                <Lock className="w-3.5 h-3.5" style={{ color: "#2d3a5a" }} />
              )}
              {unlocked && reachedThreshold && idx < allWorlds.length - 1 && (
                <div className="flex items-center gap-1">
                  <Unlock className="w-3 h-3" style={{ color: world.color }} />
                  <span className="text-xs" style={{ color: world.color, fontFamily: "Nunito, sans-serif" }}>
                    Sonraki açıldı
                  </span>
                </div>
              )}
              {unlocked && (
                <span className="text-xs" style={{ color: "#6b7490", fontFamily: "Nunito, sans-serif" }}>
                  {completedCount}/{world.levels.length} bölüm
                </span>
              )}
            </div>
          </div>

          {/* Title */}
          <p
            style={{
              fontFamily: "Cinzel, serif",
              fontSize: "1.05rem",
              fontWeight: 600,
              color: unlocked ? "#f5eed8" : "#2d3a5a",
              letterSpacing: "0.04em",
              marginBottom: 10,
            }}
          >
            {world.title}
          </p>

          {/* Points progress bar */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold" style={{
                color: unlocked ? world.color : "#2d3a5a",
                fontFamily: "Nunito, sans-serif",
              }}>
                {earned}/{capacity} puan
              </span>
              <div className="flex items-center gap-2">
                {unlocked && !reachedThreshold && (
                  <span className="text-xs" style={{ color: "#6b7490", fontFamily: "Nunito, sans-serif" }}>
                    Sonraki için %70 → {thresholdPts} puan
                  </span>
                )}
                <span className="text-xs font-bold" style={{
                  color: reachedThreshold && unlocked ? world.color : "#3a4260",
                  fontFamily: "Nunito, sans-serif",
                }}>
                  %{progressPct}
                </span>
              </div>
            </div>

            {/* Bar track */}
            <div className="h-2 rounded-full relative" style={{ background: "#0e1428" }}>
              {/* 70% threshold marker */}
              <div
                className="absolute top-0 bottom-0 w-px"
                style={{ left: "70%", background: `${world.color}55`, zIndex: 2 }}
              />
              <div
                className="absolute -top-1 text-xs"
                style={{ left: "70%", transform: "translateX(-50%)", color: `${world.color}80`, fontSize: "0.6rem", fontFamily: "Nunito, sans-serif" }}
              >
                %70
              </div>
              {/* Fill */}
              <div
                className="h-2 rounded-full transition-all duration-700"
                style={{
                  width: unlocked ? `${progressPct}%` : "0%",
                  background: reachedThreshold
                    ? `linear-gradient(90deg, ${world.color}88, ${world.color})`
                    : `linear-gradient(90deg, ${world.color}55, ${world.color}88)`,
                  boxShadow: reachedThreshold ? `0 0 8px ${world.glowColor}` : "none",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Level list */}
      <div className="pl-1">
        {world.levels.map((level, i) => (
          <LevelNode
            key={level.id}
            level={level}
            levelIdx={i}
            world={world}
            worldUnlocked={unlocked}
            isLast={i === world.levels.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const allEarned = totalEarned(WORLDS_DATA);
  const allLevels = WORLDS_DATA.flatMap((w) => w.levels).length;
  const allCompleted = WORLDS_DATA.flatMap((w, wi) =>
    w.levels.map((_, li) => levelStatus(w, li, isWorldUnlocked(WORLDS_DATA, wi)))
  ).filter((s) => s === "completed").length;

  return (
    <div className="min-h-screen w-full relative" style={{ fontFamily: "Nunito, sans-serif", background: "#06091a" }}>
      <DesertBackground />

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0.15; transform: scale(0.6); }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #1a2240; border-radius: 4px; }
      `}</style>

      <div className="relative z-10 max-w-2xl mx-auto px-4 pb-20 pt-8">

        {/* ── Page header ─────────────────────────────────────── */}
        <div className="text-center mb-7">
          <p className="text-xs font-bold uppercase tracking-[0.35em] mb-2"
            style={{ color: "#e8b86d", fontFamily: "Cinzel, serif" }}>
            Siyer-i Nebî
          </p>
          <h1 style={{
            fontFamily: "Cinzel Decorative, serif",
            fontSize: "clamp(1.4rem, 5vw, 2rem)",
            color: "#f5eed8",
            letterSpacing: "0.06em",
            lineHeight: 1.25,
            textShadow: "0 0 40px rgba(232,184,109,0.28)",
          }}>
            Yol Haritası
          </h1>
        </div>

        {/* ── Stats card ──────────────────────────────────────── */}
        <div
          className="rounded-2xl border p-4 mb-8 backdrop-blur-sm"
          style={{
            background: "rgba(10,16,44,0.88)",
            borderColor: "rgba(232,184,109,0.18)",
            boxShadow: "0 0 60px rgba(232,184,109,0.05)",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5" style={{ color: "#e8b86d" }} />
              <span style={{ fontFamily: "Cinzel, serif", fontSize: "1.5rem", fontWeight: 700, color: "#e8b86d" }}>
                {allEarned}
              </span>
              <span className="text-sm" style={{ color: "#4a5268" }}>toplam puan</span>
            </div>
            <div className="text-right">
              <p className="font-bold" style={{ color: "#f5eed8", fontSize: "0.9rem" }}>
                {allCompleted}/{allLevels}
              </p>
              <p style={{ color: "#4a5268", fontSize: "0.7rem" }}>bölüm tamamlandı</p>
            </div>
          </div>

          {/* Overall bar */}
          <div className="h-1.5 rounded-full" style={{ background: "#0e1428" }}>
            <div
              className="h-1.5 rounded-full transition-all duration-700"
              style={{
                width: mounted ? `${(allCompleted / allLevels) * 100}%` : "0%",
                background: "linear-gradient(90deg, #e8c47a, #d4924a, #fbbf24)",
                boxShadow: "0 0 8px rgba(232,184,109,0.45)",
              }}
            />
          </div>

          {/* World dots */}
          <div className="flex justify-between mt-3">
            {WORLDS_DATA.map((w, i) => {
              const ul = isWorldUnlocked(WORLDS_DATA, i);
              return (
                <div key={w.id} className="flex flex-col items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-full transition-all duration-500"
                    style={{
                      background: ul ? w.color : "#1a2240",
                      boxShadow: ul ? `0 0 7px ${w.glowColor}` : "none",
                    }}
                  />
                  <span style={{ fontSize: "0.58rem", color: ul ? "#6b7490" : "#1a2240", textAlign: "center", maxWidth: 48, lineHeight: 1.2 }}>
                    {w.title.split(" ").slice(0, 2).join(" ")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Worlds ──────────────────────────────────────────── */}
        {WORLDS_DATA.map((world, idx) => (
          <WorldSection key={world.id} world={world} idx={idx} allWorlds={WORLDS_DATA} />
        ))}

        {/* ── Footer ──────────────────────────────────────────── */}
        <div className="rounded-2xl border p-5 text-center"
          style={{ borderColor: "#0e1428", background: "rgba(5,8,20,0.55)" }}>
          <p style={{ color: "#2d3a5a", fontSize: "0.8rem", fontFamily: "Cinzel, serif" }}>
            Tüm bölümleri tamamlayarak Siyer-i Nebî hafızlığına ulaş
          </p>
        </div>
      </div>
    </div>
  );
}
