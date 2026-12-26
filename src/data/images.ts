// Gerçek fotoğraflar Wikimedia Commons'tan alınmıştır; lisans ve fotoğrafçı bilgileri /gorseller sayfasında listelenir.
export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  artist: string;
  license: string;
  source: string;
};

export const images = {
  hero: { src: "/images/bursa-hero.webp", alt: "Bursa Ulu Cami, şehir ve arkada Uludağ manzarası", width: 1920, height: 1415, artist: "Beñat Irasuegi", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:71_Bursa_la_Grande_Moschea_(Edited).jpg" },
  ulucami: { src: "/images/bursa-ulucami.webp", alt: "Bursa Ulu Cami'nin iç mekânı ve ahşap minberi", width: 1200, height: 1212, artist: "Mustafa DUMAN", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:ULU_CAM%C4%B0%C4%B0_MOSQUE_BURSA_TURKEY_-_panoramio.jpg" },
  yesilturbe: { src: "/images/bursa-yesilturbe.webp", alt: "Yeşil Türbe'nin çinilerle bezeli mihrabı", width: 1090, height: 1500, artist: "Bernard Gagnon", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Ye%C5%9Fil_T%C3%BCrbe_03.jpg" },
  kozahan: { src: "/images/bursa-kozahan.webp", alt: "Koza Han'ın revaklı avlusu", width: 1200, height: 900, artist: "Adbar", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Bursa_Koza_Han_(Silk_Bazaar).jpg" },
  tophane: { src: "/images/bursa-tophane.webp", alt: "Tophane'deki tarihi saat kulesi", width: 1125, height: 1500, artist: "Darwinek", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Clock_Tower,_Bursa.jpg" },
  cumalikizik: { src: "/images/bursa-cumalikizik.webp", alt: "Cumalıkızık'ın taş döşeli sokağı ve tarihi evleri", width: 1200, height: 800, artist: "Hamdigumus", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Cumal%C4%B1k%C4%B1z%C4%B1k_Evleri.jpg" },
  muradiye: { src: "/images/bursa-muradiye.webp", alt: "Muradiye Külliyesi'ndeki türbeler", width: 1200, height: 800, artist: "Bernard Gagnon", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Muradiye_Complex_01.jpg" },
  ataturkmuze: { src: "/images/bursa-ataturkmuze.webp", alt: "Bursa Atatürk Müzesi (Atatürk Köşkü)", width: 1200, height: 800, artist: "Canercangul", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bursa_Atat%C3%BCrk_M%C3%BCzesi_G%C3%B6r%C3%BCn%C3%BCm%C3%BC.jpg" },
  ataturkoda: { src: "/images/bursa-ataturkoda.webp", alt: "Atatürk Köşkü'nün yemek odası", width: 1200, height: 900, artist: "Ollios", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Bursa_Atat%C3%BCrk_M%C3%BCzesi2.JPG" },
  ataturkanit: { src: "/images/bursa-ataturkanit.webp", alt: "Bursa Cumhuriyet Alanı'ndaki Atatürk Anıtı", width: 844, height: 1500, artist: "HALUK COMERTEL", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:ATAT%C3%9CRK_ANITI_-_panoramio.jpg" },
  cumhuriyet: { src: "/images/bursa-cumhuriyet.webp", alt: "Cumhuriyet Caddesi'nde nostaljik tramvay", width: 1200, height: 734, artist: "HALUK COMERTEL", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Cumhuriyet_cd.Bursa_-_panoramio_(3).jpg" },
  iskender: { src: "/images/bursa-iskender.webp", alt: "Tabakta İskender kebap", width: 1200, height: 800, artist: "مانفی", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:%C4%B0skender_kebap_1.jpg" },
  inegol: { src: "/images/bursa-inegol.webp", alt: "Közlenmiş biber ve domatesle İnegöl köfte", width: 1200, height: 900, artist: "E4024", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:%C4%B0neg%C3%B6l_k%C3%B6fte.jpg" },
  kestane: { src: "/images/bursa-kestane.webp", alt: "Tabakta kestane şekeri", width: 1200, height: 900, artist: "E4024", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kestane_%C5%9Fekeri_ve_beze.jpg" },
  kemalpasa: { src: "/images/bursa-kemalpasa.webp", alt: "Kemalpaşa tatlısı", width: 1200, height: 900, artist: "E4024", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Kemalpa%C5%9Fa.jpg" },
  ipek: { src: "/images/bursa-ipek.webp", alt: "Koza Han avlusu ve mescidi", width: 1200, height: 900, artist: "Mustafa DUMAN", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:BURSA_KOZAHAN_-_panoramio_(4).jpg" },
  karagoz: { src: "/images/bursa-karagoz.webp", alt: "Karagöz ve Hacivat gölge oyunu tasvirleri", width: 1200, height: 1448, artist: "Francesco Bini", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Turchia,_marionette_karagoz,_xx_secolo,_karag%C3%B6z_e_hacivat_(protagonista_e_antagonista)_02.jpg" },
  cini: { src: "/images/bursa-cini.webp", alt: "İznik'te çini tabaklarla süslü bir atölye", width: 1200, height: 800, artist: "Serdar Aydın", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Tiles_in_Iznik.jpg" },
  uludag: { src: "/images/bursa-uludag.webp", alt: "Karla kaplı Uludağ'da telesiyej ve kayakçılar", width: 1200, height: 806, artist: "Arif miletli", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Uluda%C4%9Fda_kayak_keyfi.jpg" },
  golyazi: { src: "/images/bursa-golyazi.webp", alt: "Gölyazı ve Uluabat Gölü'nde yansımalar", width: 1200, height: 797, artist: "Arif miletli", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:G%C3%B6lyaz%C4%B1%27da_yans%C4%B1ma.jpg" },
  iznikgolu: { src: "/images/bursa-iznikgolu.webp", alt: "İznik Gölü ve İznik'in panoramik görünümü", width: 1200, height: 352, artist: "Arif miletli", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:%C4%B0znik%27e_panoramik_bir_bak%C4%B1%C5%9F.jpg" },
  suuctu: { src: "/images/bursa-suuctu.webp", alt: "Suuçtu Şelalesi", width: 1125, height: 1500, artist: "Şeyma Işık", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Suu%C3%A7tu_%C5%9Eelalesi.jpg" },
  saitabat: { src: "/images/bursa-saitabat.webp", alt: "Saitabat Şelalesi'nin aktığı kayalık vadi", width: 993, height: 1500, artist: "Zach1055", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Saitabat_%C5%9Eelalesi,_Saitabat,_Kestel,_Bursa_11-2026_02.jpg" },
  oylat: { src: "/images/bursa-oylat.webp", alt: "Oylat çevresindeki kayalık dağlar", width: 1200, height: 900, artist: "Madrox", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bursa,_Oylat_da%C4%9F%C4%B1.jpg" },
  mudanya: { src: "/images/bursa-mudanya.webp", alt: "Mudanya sahili ve Marmara Denizi", width: 1200, height: 458, artist: "Darwinek", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Mudanya_panorama.jpg" },
  stadyum: { src: "/images/bursa-stadyum.webp", alt: "Bursa Büyükşehir Belediye Stadyumu", width: 1200, height: 800, artist: "Sakhalinio", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Bursa_B%C3%BCy%C3%BCk%C5%9Fehir_Belediye_Stadium_20181026_(2).jpg" },
  bayrak: { src: "/images/bursa-bayrak.webp", alt: "Ağaca asılmış yeşil-beyaz Bursaspor bayrağı", width: 1125, height: 1500, artist: "Wikimedia Commons kullanıcısı", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:BursaSpor_Flag_2006.JPG" },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
