const tr = {
  nav: {
    label: "Ana menü",
    home: "Anasayfa",
    services: "Hizmetler",
    doctors: "Doktorlarımız",
    tour: "Sanal Tur",
    contact: "İletişim",
    book: "Randevu Al",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    skip: "İçeriğe geç",
    switchLanguage: "Switch to English",
    logo: "VitaSmart ana sayfa",
  },
  home: {
    meta: {
      title: "VitaSmart | Akıllı Sağlık Kliniği",
      description:
        "VitaSmart Sağlık Kliniği'nde modern tıp, yapay zeka ve insan odaklı bakım bir arada. Tele-tıp, check-up ve AI ön değerlendirme için randevu alın.",
    },
    titleLines: ["Sağlığınız,", "Akıllıca Yönetilir"],
    lead: "VitaSmart Sağlık Kliniğinde modern tıp, yapay zeka ve insan odaklı bakım bir araya geliyor. Sağlığınız için en akıllı çözümler, uzman ellerde.",
    leadMobile: "Kişiye özel sağlık hizmetleri ile daha sağlıklı, daha güçlü bir yaşam için yanınızdayız.",
    tourButton: "Sanal Turu Keşfet",
    heroAlt: "Beyaz önlüklü, boynunda stetoskop olan gülümseyen doktor",
    servicesTitle: "Hizmetlerimiz",
    more: "Daha Fazla",
    doctorsTitle: "Uzman Doktorlarımız",
    doctorsLead: "Deneyimli ve güvenilir uzman kadromuz, sağlığınız için en iyi bakımı sunmak için burada.",
    statsTitle: "Rakamlarla VitaSmart",
    stats: [
      { icon: "heart-beat", value: "10.000+", label: "Mutlu Hasta" },
      { icon: "doctor", value: "15+", label: "Uzman Doktor" },
      { icon: "support", value: "7/24", label: "Destek" },
      { icon: "star", value: "4.9", label: "Memnuniyet" },
    ],
  },
  services: {
    meta: {
      title: "Hizmetlerimiz | VitaSmart",
      description:
        "Tele-tıp görüşmesi, kişiye özel check-up programları ve yapay zeka destekli ön değerlendirme: VitaSmart'ın teknoloji destekli sağlık hizmetleri.",
    },
    title: "Hizmetlerimiz",
    lead: "Kişiye özel, teknoloji destekli sağlık hizmetleriyle daha sağlıklı bir yaşam için yanınızdayız.",
    featuresTitle: "Neden VitaSmart?",
    features: [
      { icon: "shield", title: "Güvenli ve Özel", text: "Tüm verileriniz gizli ve güvenlidir." },
      { icon: "people", title: "Kişiye Özel Yaklaşım", text: "Sağlık hizmetlerini size özel planlıyoruz." },
      { icon: "certified", title: "Bilim ve Teknoloji Odaklı", text: "Güncel tıbbi yaklaşımlar ve ileri teknoloji." },
      { icon: "clock", title: "Zaman Tasarrufu", text: "Hızlı, kolay ve etkili sağlık çözümleri." },
    ],
    stepsTitle: "Nasıl işliyor?",
    includesTitle: "Neler sunuyoruz?",
    back: "Tüm hizmetler",
    items: {
      "tele-tip": {
        icon: "message",
        name: "Tele-Tıp",
        short: "Uzman doktorlarımızla video görüşme ile hızlı ve kolay sağlık hizmeti.",
        text: "Uzman doktorlarımızla video görüşme yaparak sağlık danışmanlığı alın. Evinizin konforunda, zaman kaybetmeden hızlı ve etkili destek.",
        button: "Tele-Tıp Randevusu Oluştur",
        meta: {
          title: "Tele-Tıp: Online Doktor Görüşmesi | VitaSmart",
          description:
            "Uzman doktorlarla evinizden video görüşme yapın. VitaSmart tele-tıp hizmetinin kapsamı, adımları ve randevu bilgileri.",
        },
        includes: [
          "Kontrol ve takip muayeneleri için görüntülü görüşme",
          "Tahlil ve görüntüleme sonuçlarının birlikte yorumlanması",
          "Tedavi planı ve ilaç kullanımı hakkında danışmanlık",
          "Gerekirse klinikte yüz yüze muayeneye yönlendirme",
        ],
        steps: [
          { title: "Randevu oluşturun", text: "İletişim formundan size uygun gün ve branşı bildirin." },
          { title: "Bağlantınızı alın", text: "Görüşme bağlantısı ve saati size e-posta ile iletilir." },
          { title: "Doktorunuzla görüşün", text: "Telefon veya bilgisayarınızdan güvenli görüşmeye katılın." },
        ],
      },
      "check-up": {
        icon: "heart-beat",
        name: "Check-Up",
        short: "Kişiye özel check-up programları ile sağlığınızı düzenli olarak takip edin.",
        text: "Kapsamlı check-up programlarımızla sağlığınızı düzenli olarak kontrol altına alın, erken teşhis imkanı yakalayın.",
        button: "Check-up Programlarını İncele",
        meta: {
          title: "Check-Up Programları | VitaSmart",
          description:
            "Yaşınıza ve risk faktörlerinize göre planlanan VitaSmart check-up programları: kapsam, hazırlık ve sonuç süreci.",
        },
        includes: [
          "Temel program: kan sayımı, kan şekeri, kolesterol ve dahiliye muayenesi",
          "Kalp programı: EKG, efor testi ve kardiyoloji muayenesi",
          "Kapsamlı program: görüntüleme tetkikleri ve çoklu branş değerlendirmesi",
          "Tüm programlarda sonuçların doktorla birlikte değerlendirilmesi",
        ],
        steps: [
          { title: "Programınızı seçin", text: "Yaşınıza ve sağlık geçmişinize göre size uygun programı belirleyelim." },
          { title: "Hazırlığınızı yapın", text: "Kan tahlili için genellikle 8-12 saatlik açlık gerekir; ayrıntılar randevuda paylaşılır." },
          { title: "Sonucunuzu değerlendirin", text: "Doktorunuz sonuçları sizinle konuşur ve takip planınızı hazırlar." },
        ],
      },
      "ai-on-degerlendirme": {
        icon: "ai-chip",
        name: "AI Ön Değerlendirme",
        short: "Yapay zeka destekli ön değerlendirme ile ilk adımı akıllıca atın.",
        text: "Yapay zeka destekli ön değerlendirme aracımızla semptomlarınızı analiz edin, doğru yönlendirme ve erken bilgi alın.",
        button: "Değerlendirmeyi Başlat",
        meta: {
          title: "AI Ön Değerlendirme | VitaSmart",
          description:
            "Şikayetinizi seçin, hangi uzmana başvurabileceğinizi öğrenin. VitaSmart ön değerlendirme aracı teşhis koymaz, doğru branşa yönlendirir.",
        },
        includes: [
          "Şikayetinize göre uygun branş önerisi",
          "Doktor görüşmesinden önce hazırlık yapma imkanı",
          "Birkaç saniyede, kayıt olmadan sonuç",
          "Teşhis yerine geçmeyen, şeffaf yönlendirme",
        ],
        steps: [
          { title: "Şikayetinizi seçin", text: "Yukarıdaki listeden size en yakın seçeneği işaretleyin." },
          { title: "Yönlendirmenizi görün", text: "Araç, başvurabileceğiniz branşı ve doktoru önerir." },
          { title: "Randevunuzu alın", text: "Kesin değerlendirme için doktorunuzla görüşün." },
        ],
      },
    },
  },
  assessment: {
    title: "Ön değerlendirme",
    question: "Sizi en çok rahatsız eden şikayet hangisi?",
    options: [
      { label: "Çarpıntı veya tansiyon sorunu", doctor: "carla-vito" },
      { label: "Halsizlik, ateş veya mide sorunu", doctor: "mike-sans" },
      { label: "Karında şişlik, fıtık veya ameliyat danışma", doctor: "li-shu" },
    ],
    submit: "Sonucu Gör",
    result: "Önerilen uzman",
    warning:
      "Bu araç örnek kurallarla çalışır ve teşhis koymaz. Göğüs ağrısı, nefes darlığı veya bilinç kaybı gibi acil durumlarda hemen 112'yi arayın.",
  },
  doctors: {
    meta: {
      title: "Doktorlarımız | VitaSmart",
      description:
        "VitaSmart'ın genel cerrahi, iç hastalıkları ve kardiyoloji uzmanlarını tanıyın, size uygun doktordan randevu alın.",
    },
    title: "Doktorlarımız",
    lead: "Deneyimli ve güvenilir uzman kadromuz, sağlığınız için en iyi bakımı sunmak için burada.",
    listTitle: "Uzman kadromuz",
    focus: "İlgi alanları",
    items: [
      {
        id: "li-shu",
        name: "Op. Dr. Li Shu",
        branch: "Genel Cerrahi Uzmanı",
        bio: "Ameliyat öncesinden iyileşme sürecine kadar hastalarını adım adım bilgilendirir.",
        focus: ["Fıtık cerrahisi", "Safra kesesi hastalıkları", "Laparoskopik cerrahi"],
      },
      {
        id: "mike-sans",
        name: "Uzm. Dr. Mike Sans",
        branch: "İç Hastalıkları Uzmanı",
        bio: "Kronik hastalıkların takibinde düzenli kontrol ve yaşam tarzı desteğini birleştirir.",
        focus: ["Diyabet takibi", "Tansiyon yönetimi", "Check-up değerlendirmesi"],
      },
      {
        id: "carla-vito",
        name: "Uzm. Dr. Carla Vito",
        branch: "Kardiyoloji Uzmanı",
        bio: "Kalp sağlığında erken teşhise ve koruyucu hekimliğe odaklanır.",
        focus: ["Ritim bozuklukları", "Efor testi ve EKG", "Kalp sağlığını koruma"],
      },
    ],
    photoAlt: "portresi",
  },
  tour: {
    meta: {
      title: "Sanal Tur | VitaSmart",
      description:
        "VitaSmart kliniğinin danışma, muayene, laboratuvar ve tele-tıp alanlarını gelmeden önce sanal turla keşfedin.",
    },
    title: "Sanal Tur",
    lead: "Kliniğimizi gelmeden önce tanıyın. Alanlar arasında oklarla veya aşağıdaki düğmelerle gezinin.",
    sliderLabel: "Klinik alanları",
    previous: "Önceki alan",
    next: "Sonraki alan",
    note: "Görseller temsili çizimlerdir.",
    rooms: [
      { id: "reception", name: "Danışma", text: "Karşılama ekibimiz kaydınızı alır ve sizi doğru birime yönlendirir.", alt: "Danışma bankosu, bekleme koltukları ve bitkilerin olduğu alanın çizimi" },
      { id: "exam", name: "Muayene Odası", text: "Doktorunuzla rahatça görüşebileceğiniz sakin ve aydınlık odalar.", alt: "Muayene yatağı, doktor masası ve pencere bulunan odanın çizimi" },
      { id: "lab", name: "Laboratuvar", text: "Tahlilleriniz klinik içinde çalışılır, sonuçlar doktorunuza dijital olarak ulaşır.", alt: "Mikroskop, tüpler ve dolapların olduğu laboratuvarın çizimi" },
      { id: "tele", name: "Tele-Tıp Stüdyosu", text: "Online görüşmeler bu sessiz ve özel stüdyoda yapılır.", alt: "Büyük ekranda görüntülü görüşme açık olan stüdyonun çizimi" },
    ],
  },
  contact: {
    meta: {
      title: "İletişim ve Randevu | VitaSmart",
      description:
        "VitaSmart'a ulaşın: Ataşehir, İstanbul adresi, telefon, e-posta, çalışma saatleri ve randevu formu.",
    },
    title: "İletişim",
    lead: "Sorularınız için bizimle iletişime geçin veya kolayca randevu oluşturun. Sağlığınız için buradayız.",
    infoTitle: "İletişim bilgileri",
    address: "Adres",
    addressLines: ["VitaSmart Sağlıklı Yaşam ve Tıp Merkezi", "Örnek Mah. Sağlık Sk. No: 10", "Ataşehir / İstanbul"],
    phone: "Telefon",
    email: "E-posta",
    hours: "Çalışma Saatleri",
    hoursRows: [
      ["Pazartesi - Cuma", "08:30 - 18:00"],
      ["Cumartesi", "09:00 - 14:00"],
    ],
    privacyLines: ["Kişisel verileriniz gizli ve güvenlidir.", "6698 sayılı KVKK kapsamında korunmaktadır."],
    form: {
      title: "Bizimle İletişime Geçin / Randevu Oluşturun",
      lead: "Formu doldurun, size en kısa sürede dönüş yapalım.",
      name: "Adınız Soyadınız",
      phone: "Telefon Numaranız",
      phonePlaceholder: "5XX XXX XX XX",
      email: "E-posta Adresiniz",
      emailPlaceholder: "ornek@mail.com",
      subject: "Konu",
      subjectPlaceholder: "Randevu / Genel Soru / Bilgi Talebi",
      subjects: ["Randevu", "Genel Soru", "Bilgi Talebi"],
      message: "Mesajınız (Opsiyonel)",
      messagePlaceholder: "Mesajınızı Yazınız...",
      submit: "Gönder",
      sending: "Gönderiliyor",
      note: "Bilgileriniz gizli tutulur ve yalnızca randevu talebiniz için kullanılır.",
      errors: {
        name: "Lütfen adınızı ve soyadınızı yazın.",
        phone: "Telefonu 5 ile başlayan 10 hane olarak yazın.",
        email: "Geçerli bir e-posta adresi yazın.",
        subject: "Lütfen bir konu seçin.",
      },
      successTitle: "Teşekkürler, formunuz tamamlandı.",
      successText: "Bu bir öğrenci projesidir; bilgileriniz hiçbir yere gönderilmedi ve kaydedilmedi.",
      again: "Yeni form doldur",
    },
  },
  guide: {
    meta: {
      title: "Hasta Rehberi | VitaSmart",
      description:
        "Randevu öncesi hazırlık, tahlil sonuçları, online görüşme ve iptal işlemleri hakkında sık sorulan soruların yanıtları.",
    },
    title: "Hasta Rehberi",
    lead: "Kliniğe gelmeden önce en çok merak edilen soruları yanıtladık.",
    items: [
      { q: "Randevuya gelirken yanımda ne getirmeliyim?", a: "Kimliğinizi, varsa önceki tahlil ve görüntüleme sonuçlarınızı ve kullandığınız ilaçların listesini getirin." },
      { q: "Check-up öncesi aç kalmalı mıyım?", a: "Kan tahlili içeren programlarda genellikle 8-12 saatlik açlık istenir. Su içebilirsiniz. Düzenli ilaç kullanıyorsanız önce doktorunuza danışın." },
      { q: "Tele-tıp görüşmesi için ne gerekiyor?", a: "Kameralı bir telefon veya bilgisayar, internet bağlantısı ve sessiz bir ortam yeterlidir." },
      { q: "Randevumu nasıl değiştirebilirim?", a: "0850 123 45 67 numaralı telefondan bize ulaşarak randevunuzu değiştirebilir veya iptal edebilirsiniz." },
      { q: "Acil durumda ne yapmalıyım?", a: "Acil durumlarda randevu beklemeyin, hemen 112 Acil Çağrı Merkezi'ni arayın." },
    ],
  },
  legal: {
    privacy: {
      meta: {
        title: "Gizlilik Politikası | VitaSmart",
        description: "VitaSmart web sitesinde kişisel verilerin nasıl ele alındığını açıklayan gizlilik politikası.",
      },
      title: "Gizlilik Politikası",
      sections: [
        { title: "Bu site hakkında", text: "VitaSmart, Web Tasarımının Temelleri dersi için hazırlanmış bir öğrenci projesidir. Gerçek bir sağlık kuruluşu değildir." },
        { title: "Form verileri", text: "İletişim formuna yazdığınız bilgiler yalnızca tarayıcınızda doğrulanır. Hiçbir sunucuya gönderilmez ve kaydedilmez." },
        { title: "Çerezler", text: "Site reklam veya takip çerezi kullanmaz." },
      ],
    },
    terms: {
      meta: {
        title: "Kullanım Şartları | VitaSmart",
        description: "VitaSmart web sitesinin kullanım şartları ve sağlık içerikleriyle ilgili sorumluluk açıklaması.",
      },
      title: "Kullanım Şartları",
      sections: [
        { title: "Eğitim amaçlı içerik", text: "Sitedeki klinik, doktor adları, istatistikler ve iletişim bilgileri örnektir ve eğitim amacıyla hazırlanmıştır." },
        { title: "Tıbbi sorumluluk", text: "Site içerikleri ve ön değerlendirme aracı tıbbi tavsiye veya teşhis yerine geçmez. Sağlık sorunlarınız için bir hekime başvurun." },
        { title: "Görseller", text: "Fotoğraflar Pexels üzerinden alınmıştır ve sitede tanıtılan kişilerle gerçek bir ilgisi yoktur." },
      ],
    },
  },
  notFound: {
    title: "Aradığınız sayfa bulunamadı",
    text: "Sayfa taşınmış veya adres yanlış yazılmış olabilir. Ana sayfadan devam edebilirsiniz.",
    home: "Ana Sayfaya Dön",
  },
  cta: { title: "Sağlığınız için ilk adımı bugün atın", text: "Size uygun gün ve doktor için randevunuzu birlikte planlayalım." },
  footer: {
    about: "Modern tıp, uzman kadromuz ve insan odaklı yaklaşımımızla sağlıklı yarınlar için yanınızdayız.",
    links: "HIZLI LİNKLER",
    contact: "İLETİŞİM",
    trust: "GÜVENİLİR SAĞLIK, AKILLI YAŞAM",
    trustText: "VitaSmart ile sağlıklı yarınlara akıllı adımlar atın.",
    badge: ["Güvenilir Sağlık Kurumu", "Yetkili ve Denetimli"],
    home: "Ana Sayfa",
    services: "Hizmetlerimiz",
    doctors: "Uzmanlarımız",
    guide: "Hasta Rehberi",
    book: "Randevu Oluştur",
    contactLink: "İletişim",
    address: ["Örnek Mah. Sağlık Sk. No: 10", "Ataşehir / İstanbul"],
    support: "7/24 Danışma Desteği",
    copyright: "© 2026 VitaSmart Sağlık Hizmetleri. Tüm hakları saklıdır.",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Şartları",
  },
};

export type Dictionary = typeof tr;
export default tr;
