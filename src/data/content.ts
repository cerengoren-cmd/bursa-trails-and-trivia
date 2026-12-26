import type { ImageKey } from "./images";

export type InfoCard = {
  title: string;
  tag: string;
  image: ImageKey;
  text: string;
  facts?: string[];
};

export const tarihIntro = [
  {
    title: "Osmanlı'nın kuruluşunda Bursa",
    text: "Osman Gazi döneminde başlayan uzun kuşatmanın ardından Bursa, 1326'da Orhan Gazi tarafından fethedildi. Şehir, küçük bir beylikten devlete dönüşen Osmanlı için yönetimin, ticaretin ve ilmin merkezi oldu; ilk Osmanlı parası ve ilk külliyeler burada hayat buldu.",
  },
  {
    title: "İlk Osmanlı başkenti",
    text: "Fetihten sonra devletin merkezi Bursa'ya taşındı ve şehir, Osmanlı'nın ilk başkenti olarak anıldı. Başkent 14. yüzyılın ikinci yarısında Edirne'ye, 1453'te İstanbul'a taşınsa da Bursa önemini korudu; ilk altı Osmanlı padişahının türbesi bu şehirdedir.",
  },
  {
    title: "Dünya mirası bir şehir",
    text: "\"Bursa ve Cumalıkızık: Osmanlı İmparatorluğu'nun Doğuşu\" başlığıyla hanlar bölgesi, sultan külliyeleri ve Cumalıkızık köyü 2014 yılında UNESCO Dünya Mirası Listesi'ne alındı.",
  },
];

export const tarihPlaces: InfoCard[] = [
  {
    title: "Ulu Cami",
    tag: "1396 – 1399",
    image: "ulucami",
    text: "Yıldırım Bayezid tarafından yaptırılan Ulu Cami, yirmi kubbesiyle erken Osmanlı mimarisinin en büyük çok kubbeli camisidir. İçindeki şadırvan, ceviz ağacından kündekâri minber ve duvarlarını süsleyen hat levhaları yapıyı eşsiz kılar.",
    facts: ["20 kubbe", "İç mekânda şadırvan", "Kündekâri minber"],
  },
  {
    title: "Yeşil Türbe",
    tag: "1421",
    image: "yesilturbe",
    text: "Çelebi Sultan Mehmed'in türbesi olan yapı, Hacı İvaz Paşa tarafından inşa edildi. Sekizgen planı ve firuze renkli çinileriyle Bursa'nın simgesi sayılır; çinili mihrabı ve sandukası dönemin en özenli çini işçiliğini taşır.",
    facts: ["Sekizgen plan", "Firuze çiniler", "Yeşil Külliyesi'nin parçası"],
  },
  {
    title: "Koza Han",
    tag: "1490 – 1491",
    image: "kozahan",
    text: "Sultan II. Bayezid'in yaptırdığı iki katlı han, yüzyıllar boyunca ipek kozası ticaretinin merkezi oldu. Avlusunun ortasındaki sekizgen mescidi ve çınar gölgesindeki çay bahçeleriyle bugün de hanlar bölgesinin kalbidir.",
    facts: ["İpek ticareti", "Avluda mescit", "Hanlar Bölgesi"],
  },
  {
    title: "Tophane",
    tag: "Kuruluşun tanıkları",
    image: "tophane",
    text: "Şehre hâkim Tophane sırtlarında Osmanlı'nın kurucusu Osman Gazi ile Bursa'yı fetheden Orhan Gazi'nin türbeleri yer alır. Türbeler 1855 depreminden sonra 1863'te yeniden yapılmıştır. 1905'te inşa edilen altı katlı saat kulesi ise Bursa manzarasının en bilinen noktasıdır.",
    facts: ["Osman Gazi Türbesi", "Orhan Gazi Türbesi", "Saat kulesi (1905)"],
  },
  {
    title: "Cumalıkızık",
    tag: "Yaklaşık 700 yıllık köy",
    image: "cumalikizik",
    text: "Uludağ'ın kuzey eteklerinde kurulan Cumalıkızık, erken Osmanlı dönemi kırsal mimarisini bugüne taşıyan bir vakıf köyüdür. Arnavut kaldırımlı dar sokakları, moloz taş, ahşap ve kerpiçten yapılmış renkli evleriyle yaşayan bir açık hava müzesi gibidir.",
    facts: ["UNESCO Dünya Mirası (2014)", "Taş sokaklar", "Geleneksel köy kahvaltısı"],
  },
  {
    title: "Muradiye Külliyesi",
    tag: "1425 – 1426",
    image: "muradiye",
    text: "Sultan II. Murad'ın yaptırdığı külliye cami, medrese, hamam ve imaretten oluşur. Bahçesinde II. Murad'ın sade türbesiyle birlikte Cem Sultan ve Şehzade Mustafa gibi hanedan üyelerine ait on iki türbe bulunur.",
    facts: ["12 türbe", "II. Murad Türbesi", "Servili bahçe"],
  },
];

export const ataturkTimeline = [
  {
    date: "11 Eylül 1922",
    title: "Bursa'nın kurtuluşu",
    text: "Büyük Taarruz'un ardından Türk ordusu Bursa'ya girdi ve şehir iki yılı aşkın süren işgalden kurtuldu. 11 Eylül bugün de Bursa'nın kurtuluş günü olarak kutlanır.",
  },
  {
    date: "Ekim 1922",
    title: "İlk ziyaret ve öğretmenlere sesleniş",
    text: "Mustafa Kemal Paşa, kurtuluştan kısa süre sonra Bursa'ya geldi. Bu ziyaret sırasında öğretmenlerle buluştu ve asıl zaferin eğitim alanında kazanılacağını vurgulayan konuşmasını yaptı.",
  },
  {
    date: "1923",
    title: "Bursalıların armağanı: Köşk",
    text: "Çekirge yolundaki 19. yüzyıl sonuna ait köşk, Bursa Belediyesi tarafından satın alınarak Atatürk'e armağan edildi. Atatürk, Bursa ziyaretlerinde bu köşkte kaldı.",
  },
  {
    date: "Şubat 1933",
    title: "1933 ziyareti",
    text: "Ulu Cami'de yaşanan ezan olayının ardından Atatürk Bursa'ya geldi ve konuyla ilgili açıklaması Anadolu Ajansı aracılığıyla duyuruldu.",
  },
  {
    date: "2 Şubat 1938",
    title: "Merinos Fabrikası'nın açılışı",
    text: "Atatürk, Bursa'ya son gelişinde Sümerbank Merinos Yünlü Sanayi Fabrikası'nı açtı. Bu ziyaret, onun Bursa'ya vedası oldu.",
  },
];

export const ataturkTopics: InfoCard[] = [
  {
    title: "Atatürk'ün Bursa ile ilişkisi",
    tag: "Bir şehre duyulan ilgi",
    image: "cumhuriyet",
    text: "Atatürk, 1922 ile 1938 arasında Bursa'yı defalarca ziyaret etti. Şehrin kaplıcalarına, tarihî dokusuna ve üretim gücüne ilgi gösterdi; ziyaretlerinde halkla, öğretmenlerle ve üreticilerle bir araya geldi. Kendisine armağan edilen köşkü 1938'de Bursa Belediyesi'ne bağışladı.",
  },
  {
    title: "Cumhuriyet döneminde Bursa",
    tag: "Sanayi ve modernleşme",
    image: "ataturkoda",
    text: "Cumhuriyet'in ilk yıllarında Bursa, ipekçilik ve dokuma geleneğini modern fabrikalarla sürdürdü. 1935'te açılan Çelik Palas, kaplıca turizmine yeni bir soluk getirdi; 1938'de açılan Merinos Fabrikası şehrin sanayi kimliğini güçlendirdi. Türkiye'nin ilk organize sanayi bölgesi 1960'larda Bursa'da kuruldu ve şehir ilerleyen yıllarda otomotiv üretiminin merkezlerinden biri oldu.",
  },
  {
    title: "Bursa Atatürk Müzesi",
    tag: "Atatürk Köşkü",
    image: "ataturkmuze",
    text: "Çekirge Caddesi üzerindeki beyaz ahşap köşk, Atatürk'ün Bursa'da kaldığı evdir. 1973'te müze olarak ziyarete açılan yapıda Atatürk'ün kullandığı eşyalar ve dönemin mobilyaları sergilenir.",
  },
  {
    title: "Atatürk Anıtı ve \"Heykel\"",
    tag: "Cumhuriyet Alanı",
    image: "ataturkanit",
    text: "Şehir merkezindeki Cumhuriyet Alanı'nda bulunan atlı Atatürk Anıtı 1931'de açıldı. Bursalılar bu meydanı yıllardır kısaca \"Heykel\" diye anar; anıt, şehrin buluşma noktası ve törenlerin merkezi olmayı sürdürür.",
  },
];

export const bursaNutku = {
  title: "Bursa Nutku: tarihsel bağlam",
  paragraphs: [
    "\"Bursa Nutku\" adıyla bilinen metin, Atatürk'ün Şubat 1933'teki Bursa ziyareti sırasında söylediği öne sürülen ve gençliğin Cumhuriyet'e ve devrimlere sahip çıkması gerektiğini anlatan bir konuşmadır.",
    "Bu metin, ziyaretten yıllar sonra bir tanığın aktarımıyla yayımlanmıştır. Dönemin resmî kayıtlarında ve Atatürk'ün söylev ve demeçlerini toplayan resmî derlemelerde yer almadığı için, sözlerin birebir Atatürk'e ait olup olmadığı tarihçiler arasında tartışmalıdır.",
    "1933 ziyaretinin kendisi ve Atatürk'ün o günlerde Anadolu Ajansı'na verdiği açıklama ise belgelidir. Bu nedenle sitemizde metinden alıntı yapmıyor, yalnızca tarihsel bağlamını aktarıyoruz.",
  ],
};

export const kulturItems: InfoCard[] = [
  {
    title: "İskender kebap",
    tag: "Lezzet",
    image: "iskender",
    text: "19. yüzyılın ikinci yarısında Bursalı İskender Efendi'nin geliştirdiği bu lezzet, ince kesilmiş döner etinin pide üzerine dizilip domates sosu, kızdırılmış tereyağı ve yoğurtla sunulmasıyla hazırlanır.",
  },
  {
    title: "İnegöl köfte",
    tag: "Lezzet",
    image: "inegol",
    text: "İnegöl ilçesinin adını taşıyan köfte, 19. yüzyılın sonlarında Balkan göçmeni Mustafa Efendi tarafından tanıtıldı. Baharat kullanılmadan, yalnızca et, soğan ve tuzla hazırlanması en belirgin özelliğidir.",
  },
  {
    title: "Kestane şekeri",
    tag: "Tatlı",
    image: "kestane",
    text: "Uludağ eteklerinde yetişen iri kestaneler, şerbette ağır ağır pişirilerek Bursa'nın en bilinen tatlısına dönüşür. Sade, çikolata kaplı ya da püre hâlinde sunulur; şehirden götürülen armağanların başında gelir.",
  },
  {
    title: "Kemalpaşa tatlısı",
    tag: "Tatlı",
    image: "kemalpasa",
    text: "Adını Mustafakemalpaşa ilçesinden alır. Yöreye özgü tuzsuz taze peynirle yoğrulan küçük hamurlar fırınlanır, ardından şerbette kaynatılır. Çoğunlukla kaymak ya da tahinle servis edilir.",
  },
  {
    title: "Bursa ipeği",
    tag: "Miras",
    image: "ipek",
    text: "Bursa, tarihî İpek Yolu'nun en önemli duraklarından biriydi. Osmanlı döneminde saray kumaşları burada dokundu; Bursa kadifesi ve kemhası Avrupa saraylarına kadar ulaştı. İpek şal ve eşarplar bugün de şehrin simgesidir.",
  },
  {
    title: "Koza Han ve ipekçilik",
    tag: "Miras",
    image: "kozahan",
    text: "Köylerde yetiştirilen ipek böceği kozaları yüzyıllar boyunca Koza Han'da alınıp satıldı. Han bugün ipek dükkânlarına ev sahipliği yapar; koza pazarının kurulduğu günlerin hatırası avlusunda yaşatılır.",
  },
  {
    title: "Karagöz ve Hacivat",
    tag: "Gelenek",
    image: "karagoz",
    text: "Geleneksel gölge oyununun kahramanları Bursa ile özdeşleşmiştir. Rivayete göre ikili, Orhan Gazi döneminde Bursa'da bir cami inşaatında çalışan iki ustadır. Karagöz, 2009'da UNESCO Somut Olmayan Kültürel Miras Listesi'ne alınmıştır; Çekirge'deki Karagöz Müzesi bu geleneği yaşatır.",
  },
  {
    title: "Geleneksel el sanatları",
    tag: "Zanaat",
    image: "cini",
    text: "İznik çinisi, 15. ve 16. yüzyıllarda Osmanlı sanatının zirvesine ulaşmış, camileri ve sarayları süslemiştir. Bursa bıçakçılığı, havlu dokumacılığı ve ipek dokuma da ustadan çırağa aktarılarak bugüne gelen zanaatlardır.",
  },
];

export const dogaPlaces: InfoCard[] = [
  {
    title: "Uludağ",
    tag: "2.543 m",
    image: "uludag",
    text: "Marmara Bölgesi'nin en yüksek dağı olan Uludağ, antik çağda Mysia Olympos'u olarak bilinirdi. 1961'den beri millî parktır. Kışın Türkiye'nin en gözde kayak merkezlerinden biridir; yazın yaylaları, buzul gölleri ve yürüyüş rotalarıyla serin bir kaçış sunar. Şehirden teleferikle ulaşılabilir.",
    facts: ["Millî park", "Kayak merkezi", "Teleferik"],
  },
  {
    title: "Gölyazı",
    tag: "Uluabat Gölü",
    image: "golyazi",
    text: "Uluabat Gölü'ne uzanan küçük bir yarımada ve ada üzerine kurulu Gölyazı, antik Apollonia kentinin kalıntıları üzerinde yaşayan bir balıkçı köyüdür. Asırlık \"Ağlayan Çınar\", leylekleri ve gün batımında kayık turlarıyla tanınır.",
    facts: ["Antik Apollonia", "Leylekler", "Kayık turu"],
  },
  {
    title: "İznik Gölü",
    tag: "Marmara'nın en büyük gölü",
    image: "iznikgolu",
    text: "Marmara Bölgesi'nin en büyük gölü olan İznik Gölü, zeytinlikler ve surlarla çevrili tarihî İznik'in kıyısında uzanır. Kıyıya yakın bir noktada, 2014'te su altında fark edilen erken dönem bir bazilikanın kalıntıları bulunur.",
    facts: ["Gün batımı", "Zeytinlikler", "Su altındaki bazilika"],
  },
  {
    title: "Suuçtu Şelalesi",
    tag: "Mustafakemalpaşa",
    image: "suuctu",
    text: "Kayın ve gürgen ormanlarının içinde, yaklaşık 38 metre yükseklikten dökülen Suuçtu, Bursa'nın en görkemli şelalelerinden biridir. Çevresi piknik ve doğa yürüyüşü için düzenlenmiştir.",
    facts: ["Yaklaşık 38 m", "Orman içi yürüyüş", "Piknik alanı"],
  },
  {
    title: "Saitabat Şelalesi",
    tag: "Kestel",
    image: "saitabat",
    text: "Uludağ'ın eteklerinde, Kestel ilçesine bağlı Saitabat (Derekızık) köyünde yer alır. Kayalık bir vadiden kademeler hâlinde akan şelale, şehir merkezine yakınlığı sayesinde günübirlik gezilerin sevilen adresidir.",
    facts: ["Şehre yakın", "Serin vadi", "Köy kahvaltısı"],
  },
  {
    title: "Oylat Kaplıcaları",
    tag: "İnegöl",
    image: "oylat",
    text: "İnegöl yakınlarında, ormanlarla kaplı bir vadide bulunan Oylat, yaklaşık 40 °C sıcaklığındaki şifalı suyuyla bilinir. Yakınındaki Oylat Mağarası, sarkıt ve dikitleriyle bölgenin diğer doğal hazinesidir.",
    facts: ["Termal su", "Oylat Mağarası", "Orman havası"],
  },
  {
    title: "Mudanya sahili",
    tag: "Marmara Denizi",
    image: "mudanya",
    text: "Bursa'nın denize açılan kapısı Mudanya, sahil yolu, balık restoranları ve tarihî evleriyle tanınır. 11 Ekim 1922'de Mudanya Mütarekesi'nin imzalandığı bina bugün müzedir. Yakındaki Tirilye, taş evleri ve zeytinleriyle ayrı bir duraktır.",
    facts: ["Mütareke Evi", "Sahil yürüyüşü", "Tirilye"],
  },
];

export const bursasporSections = [
  {
    title: "Kuruluş",
    text: "Bursaspor, 1 Haziran 1963'te şehrin beş kulübünün (Acar İdman Yurdu, Akınspor, Çelikspor, İstiklal ve Pınarspor) güçlerini birleştirmesiyle kuruldu. Amaç, Bursa'yı ülke futbolunda tek ve güçlü bir takımla temsil etmekti.",
  },
  {
    title: "Tarihçe",
    text: "Kulüp, 1966-67 sezonunda ikinci ligi şampiyon tamamlayarak en üst lige yükseldi. 1974-75 sezonunda Avrupa Kupa Galipleri Kupası'nda çeyrek final oynadı. 1985-86 sezonunda Türkiye Kupası'nı, ardından Cumhurbaşkanlığı Kupası'nı müzesine götürdü. 2019'da Süper Lig'e veda eden takım, sonraki yıllarda alt liglerde zorlu bir dönem yaşadı; taraftarı ise takımını hiç yalnız bırakmadı.",
  },
  {
    title: "Yeşil ve beyaz",
    text: "Yeşil, Bursa'nın \"Yeşil Bursa\" olarak anılmasına, ovasına ve Uludağ'ın ormanlarına; beyaz ise Uludağ'ın zirvesindeki kara gönderme yapar. Kulübün lakabı \"Yeşil Timsahlar\"dır.",
  },
  {
    title: "Taraftar kültürü",
    text: "Bursaspor, Türkiye'nin en tutkulu taraftar topluluklarından birine sahiptir. \"Teksas\" adıyla bilinen tribün grubu, deplasman tutkusu ve tribün gösterileriyle tanınır. Takım alt liglerde mücadele ederken bile on binlerce taraftarın tribünleri doldurması, bu bağlılığın en açık göstergesidir.",
  },
  {
    title: "Bursa için anlamı",
    text: "Bursaspor, şehirde kuşaktan kuşağa aktarılan ortak bir kimliktir. Maç günleri yeşil-beyaz atkılar sokakları doldurur; timsah biçimindeki stadyum, şehrin modern simgelerinden biridir. Kulüp, Bursa'nın adını Avrupa'ya taşıyan en önemli spor markasıdır.",
  },
];

export const bursasporStats = [
  { value: "1963", label: "Kuruluş yılı" },
  { value: "2009-10", label: "Süper Lig şampiyonluğu" },
  { value: "1985-86", label: "Türkiye Kupası" },
  { value: "2010-11", label: "Şampiyonlar Ligi grupları" },
];
