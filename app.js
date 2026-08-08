/* ============================================================
   BURJ KHALIFA RESTAURANT - APP LOGIC
   ============================================================ */

'use strict';

/* ============================================================
   MENU DATA
   ============================================================ */
const WHATSAPP_NUMBER = '994559406018';

const menuData = {
  mezeler: {
    label: 'Məzələr',
    items: [
      {
        id: 'm1',
        name: 'Acılı əzmə',
        desc: 'Rəngli bibər, pomidor, soğan, tomat, göyərti, zeytun yağı, limon suyu, baharatlı xəmir ilə hazırlanır',
        fullDesc: 'Rəngli bibər, pomidor, soğan, tomat, göyərti, zeytun yağı, limon suyu ilə hazırlanan bu ənənəvi Türk məzəsi – həm bir əlavə, həm də müstəqil bir qəlyanaltı kimi mükəmməldir. Kəskin ətirli, orta kəskin.',
        price: 6,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'm2',
        name: 'Haydari',
        desc: 'Süzmə, sarımsaq, nanə, kərə yağı, zeytun yağı, qurudulmuş nanə ilə hazırlanır',
        fullDesc: 'Süzmə, sarımsaq, nanə, kərə yağı, zeytun yağı qarışığından ibarət olan Haydari – yumşaq, kremalı bir məzədir. Taze çörəklə yemək üçün idealdır.',
        price: 6,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'm3',
        name: 'Humus',
        desc: 'Noxud, tahin, sarımsaq, zeytun yağı ilə hazırlanır',
        fullDesc: 'Klassik Yaxın Şərq məzəsi – bişirilmiş noxud, tahin, sarımsaq, zeytun yağı ilə hazırlanır. Pita çörəyi, səbzəvat ilə birlikdə verilir.',
        price: 6,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'm4',
        name: 'Pembe sultan',
        desc: 'Çuğundur, süzmə, sarımsaq ilə hazırlanır',
        fullDesc: 'Çuğundur, süzmə, sarımsaq ilə hazırlanan bu rəngli məzə – həm gözəl görünüşü, həm də lətif dadı ilə seçilir. Pəhriz dostu bir seçimdir.',
        price: 6,
        img: 'images/gallery1.jpg'
      }
    ]
  },
  soyuq: {
    label: 'Soyuq Qəlyanaltı',
    items: [
      {
        id: 's1',
        name: 'Pendir boşqabı',
        desc: 'Mavi pendir, çedar, parmezan, gouda, ağ pendir, qoz, zeytun, bal ilə hazırlanır',
        fullDesc: 'Mavi pendir, çedar, parmezan, gouda, ağ pendir, qoz, zeytun, bal ilə təqdim olunan seçkin pendir boşqabı. Şərab ilə mükəmməl cütlük.',
        price: 12,
        img: 'images/gallery1.jpg'
      },
      {
        id: 's2',
        name: 'Ət boşqabı',
        desc: 'Dana bastırma, hisə verilmiş mal əti, salami, prosciutto, mustard ilə hazırlanır',
        fullDesc: 'Dana bastırma, hisə verilmiş mal əti, salami, prosciutto, mustard, kornişon, zeytun ilə təqdim olunan premium ət boşqabı. İçkilərlə mükəmməl uyğun gəlir.',
        price: 16,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 's3',
        name: 'Salmon tartar',
        desc: 'Hisə verilmiş salmon, avakado, yaşıl soğan, kapər, limon sosu',
        fullDesc: 'Hisə verilmiş salmon, avakado, yaşıl soğan, kapər, xüsusi limon sosu ilə hazırlanır. Taze, yüngül və dəbdəbəli bir başlanğıc.',
        price: 10,
        img: 'images/gallery1.jpg'
      },
      {
        id: 's4',
        name: 'Brusketta ət',
        desc: 'Brusketta çörək, hisə verilmiş mal əti, arugula, parmezan, balzamik sousu',
        fullDesc: 'Brusketta çörək üzərində hisə verilmiş mal əti, arugula, parmezan, balzamik sosu ilə. Çeşnili, doyurucu bir qəlyanaltı.',
        price: 9,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 's5',
        name: 'Brusketta pendir',
        desc: 'Brusketta çörək, ricotta pendir, pomidor, reyhan, zeytun yağı',
        fullDesc: 'Brusketta çörək üzərində ricotta pendir, taze pomidor, reyhan, premium zeytun yağı ilə. İtalyan ənənəsinin ən gözəl ifadəsi.',
        price: 8,
        img: 'images/gallery1.jpg'
      },
      {
        id: 's6',
        name: 'Brusketta salmon',
        desc: 'Brusketta çörək, krem pendir, hisə salmon, kapər, soğan',
        fullDesc: 'Brusketta çörək üzərində krem pendir, hisə salmon, kapər, xırda soğan, dərəotu ilə. Dəniz ləzzətinin ən zərif forması.',
        price: 10,
        img: 'images/menu-hero.jpg'
      }
    ]
  },
  sorbalar: {
    label: 'Şorbalar',
    items: [
      {
        id: 'sh1',
        name: 'Pendir şorbası',
        desc: 'Mavi pendir, çedar, parmezan, gauda ilə kremalı şorba',
        fullDesc: 'Mavi pendir, çedar, parmezan, gauda pendiri ilə hazırlanan bu zəngin kremalı şorba – soyuq günlər üçün ideal ısınma içkisidir. Kruton ilə servis edilir.',
        price: 6,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'sh2',
        name: 'Tom Yam şorbası',
        desc: 'Krevetka, zəncəfil, sarımsaq, göbələk, acı çili, kokos südü',
        fullDesc: 'Taylandın məşhur Tom Yam şorbası – krevetka, zəncəfil, sarımsaq, göbələk, acı çili, kokos südü ilə hazırlanır. Ekzotik ləzzətini kəşf edin.',
        price: 10,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'sh3',
        name: 'Toyuq şorbası',
        desc: 'Kənd toyuğu, kartof, soğan, rəngli bibər, kərəviz, dərəotu',
        fullDesc: 'Kənd toyuğu, kartof, soğan, rəngli bibər, kərəviz, dərəotu ilə hazırlanan ev şorbası – ənənəvi dadı ilə həmişə sevilən bir seçim.',
        price: 6,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'sh4',
        name: 'Tomat şorbası',
        desc: 'Pomidor, soğan, yerkökü, parmezan, reyhan, krema',
        fullDesc: 'Taze pomidor, soğan, yerkökü ilə hazırlanan bu kremli şorba – parmezan rendəsi və reyhan ilə servis edilir. Yüngül və lətif dad.',
        price: 6,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'sh5',
        name: 'Balıq şorbası',
        desc: 'Taze balıq filesi, kartof, soğan, yerkökü, dərəotu, limon',
        fullDesc: 'Taze balıq filesi, kartof, soğan, yerkökü, dərəotu, limon ilə hazırlanan sağlıklı balıq şorbası. Dənizin ətri ilə dolu bir ləzzət.',
        price: 8,
        img: 'images/gallery1.jpg'
      }
    ]
  },
  salatlar: {
    label: 'Salatlar',
    items: [
      {
        id: 'sal1',
        name: 'Sezar salat',
        desc: 'Toyuq döşü, romen kəlcəm, parmezan, kruton, Sezar sousu',
        fullDesc: 'Klassik Sezar salatı – qızardılmış toyuq döşü, taze romen kəlcəmi, parmezan, xüsusi hazırlanmış kruton və ev Sezar sousu ilə. Zəngin, doyurucu.',
        price: 9,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'sal2',
        name: 'Yunan salatı',
        desc: 'Pomidor, xiyar, soğan, zeytun, feta pendir, zeytun yağı',
        fullDesc: 'Taze pomidor, xiyar, soğan, qara zeytun, feta pendir, premium zeytun yağı ilə hazırlanan klassik Yunan salatı. Yüngül, sağlıklı seçim.',
        price: 8,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'sal3',
        name: 'Ton balıqlı salat',
        desc: 'Ton balığı, avakado, pomidor, arugula, limon sosu',
        fullDesc: 'Ton balığı, avakado, pomidor, arugula, limon sosu ilə hazırlanan bu salat – protein zəngin, sağlıklı bir seçimdir.',
        price: 10,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'sal4',
        name: 'Olivye salatı',
        desc: 'Toyuq, kartof, yumurta, noxud, xiyar turşusu, mayonez',
        fullDesc: 'Sevilən klassik Olivye salatı – bişirilmiş toyuq, kartof, yumurta, noxud, xiyar turşusu, mayonez ilə. Nostalgik dadın ən gözəl halı.',
        price: 7,
        img: 'images/gallery1.jpg'
      }
    ]
  },
  isti: {
    label: 'İsti Yeməklər',
    items: [
      {
        id: 'i1',
        name: 'Qızardılmış toyuq',
        desc: 'Dağ ətirli marinadda saxlanılmış toyuq budları, köz kartof ilə',
        fullDesc: 'Dağ ətirli, sarımsaklı marinadda hazırlanmış xırtıldayan toyuq budları – köz kartof, taze göyərti və ev sosu ilə servis edilir.',
        price: 12,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'i2',
        name: 'Dana biftek',
        desc: 'Premium dana əti, göbələk sousu, köz kartof, taze göyərti',
        fullDesc: 'Premium dana əti, xüsusi göbələk sousu, köz kartof, taze göyərti ilə servis edilir. Orta bişirilmə olaraq tövsiyə edilir.',
        price: 22,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'i3',
        name: 'Lula-kebab',
        desc: 'Dana-qoyun əti qarışığı, soğan, ədviyyat, lavash ilə',
        fullDesc: 'Dana-qoyun əti qarışığından hazırlanan ənənəvi lula-kebab – köz üzərində bişirilir. Lavash, taze soğan, pomidor ilə servis edilir.',
        price: 14,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'i4',
        name: 'Toyuq qril',
        desc: 'Bütöv tovuq ayağı, baharatlı marinad, göyərti garniri',
        fullDesc: 'Xüsusi baharatlı marinadda saxlanılmış bütöv tovuq ayağı – qril üzərində bişirilir. Yaxşıca hazırlanmış, ləzzətli seçim.',
        price: 13,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'i5',
        name: 'Balıq qril',
        desc: 'Taze alabalıq balığı, göyərti, limon, kartof püre',
        fullDesc: 'Taze alabalıq balığı qril üzərində hazırlanır – taze göyərti, limon dilimleri, kremli kartof püre ilə servis edilir.',
        price: 16,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'i6',
        name: 'Krevetka qril',
        desc: 'Iri ölçülü krevetka, sarımsaq kərə yağı, limon, arugula',
        fullDesc: 'İri ölçülü krevetkalar sarımsaq kərə yağı ilə qril üzərində bişirilir. Limon, arugula salat ilə servis edilir. Dəniz ləzzəti üçün mükəmməl seçim.',
        price: 18,
        img: 'images/gallery1.jpg'
      }
    ]
  },
  qizartmalar: {
    label: 'Qızartmalar',
    items: [
      {
        id: 'q1',
        name: 'French fries',
        desc: 'Xırtıldayan kartof qızartması, duz, ketchup',
        fullDesc: 'Klassik xırtıldayan kartof qızartması – duz, ketchup ilə servis edilir. Hər yaşdan insanın sevimlisi.',
        price: 5,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'q2',
        name: 'Toyuq qanadları',
        desc: 'Xırtıldayan toyuq qanadları, ranch sosu, kərəviz',
        fullDesc: 'Xüsusi marinadda saxlanılıb xırtıldayan üsulda qızardılmış toyuq qanadları – ranch sosu, kərəviz çubuqları ilə servis edilir.',
        price: 9,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'q3',
        name: 'Kalamari halqa',
        desc: 'Qızardılmış kalamar halqaları, tartar sosu, limon',
        fullDesc: 'Nazik un xəmirində qızardılmış kalamar halqaları – tartar sosu, limon dilimləri ilə servis edilir. Dəniz yeməkləri sevərlər üçün.',
        price: 11,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'q4',
        name: 'Göbələk qızartma',
        desc: 'Pendir doldurulmuş şampinyon göbələyi, sarımsaq sousu',
        fullDesc: 'Pendir doldurulmuş şampinyon göbələyi xırtıldayan xəmirdə qızardılır – sarımsaq sosu ilə servis edilir. Vegetarianlar üçün mükəmməl seçim.',
        price: 8,
        img: 'images/gallery1.jpg'
      }
    ]
  },
  pizza: {
    label: 'Pizza',
    items: [
      {
        id: 'p1',
        name: 'Margarita',
        desc: 'Pomidor sousu, mozzarella, taze reyhan, zeytun yağı',
        fullDesc: 'Klassik Napoli pizzası – ev pomidor sousu, premium mozzarella, taze reyhan, zeytun yağı ilə. Sadəliyin möhtəşəmliyi.',
        price: 10,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'p2',
        name: 'Pepperoni',
        desc: 'Pomidor sousu, mozzarella, pepperoni, paprika',
        fullDesc: 'Ən sevdiyimiz pizza – pomidor sousu, mozzarella, yüksək keyfiyyətli pepperoni, rəngli paprika ilə. Dadlı, doyurucu.',
        price: 12,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'p3',
        name: 'BBQ toyuq pizza',
        desc: 'BBQ sousu, toyuq döşü, kırmızı soğan, mozzarella, göyərti',
        fullDesc: 'BBQ sousu üzərində qızardılmış toyuq döşü, qırmızı soğan, mozzarella, taze göyərti ilə. Şirin-kəsgin bir ləzzət zövqü.',
        price: 13,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'p4',
        name: '4 pendir pizza',
        desc: 'Mozzarella, çedar, gorgonzola, parmezan, zeytun yağı',
        fullDesc: 'Mozzarella, çedar, gorgonzola, parmezan – dörd pendir növünün harmoniyası. Pendir sevərlərin arzusu.',
        price: 14,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'p5',
        name: 'Göbələk pizza',
        desc: 'Krem sousu, çeşid göbələk, mozzarella, truffle yağı',
        fullDesc: 'Krem sousu, çeşid göbələk (şampinyon, portobello, şiitake), mozzarella, bir damla truffle yağı ilə. Zərif, aromatik.',
        price: 12,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'p6',
        name: 'Salmon pizza',
        desc: 'Krem pendir, hisə salmon, kapər, xırda soğan, reyhan',
        fullDesc: 'Krem pendir, hisə salmon, kapər, xırda soğan, taze reyhan ilə hazırlanan bu pizza – ənənəvi olmayan amma möhtəşəm bir seçimdir.',
        price: 15,
        img: 'images/gallery1.jpg'
      }
    ]
  },
  pasta: {
    label: 'Pasta',
    items: [
      {
        id: 'pa1',
        name: 'Karbonara',
        desc: 'Spagetti, donuz yanağı (quanciale), yumurta sarısı, parmezan',
        fullDesc: 'Klassik Roma pastası – spagetti, quanciale, yumurta sarısı, parmezan, qara istiot ilə. Kremalsız, amma heyrətamiz kremli tekstur.',
        price: 11,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'pa2',
        name: 'Boloneze',
        desc: 'Tagliatelle, mal əti, soğan, yerkökü, pomidor sousu, parmezan',
        fullDesc: 'Tagliatelle üzərində yavaş bişirilmiş mal əti Boloneze sousu – soğan, yerkökü, pomidor sousu, şərab ilə hazırlanır. Ənənəvi İtalyan dadı.',
        price: 12,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'pa3',
        name: 'Krevetka pasta',
        desc: 'Linguine, krevetka, sarımsaq, çili, zeytun yağı, limon, maydanoz',
        fullDesc: 'Linguine ilə iri krevetka – sarımsaq, çili, zeytun yağı, limon, taze maydanoz ilə. Yüngül, aromatik, dəniz ləzzəti ilə dolu.',
        price: 15,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'pa4',
        name: 'Penne arabyata',
        desc: 'Penne pasta, acı pomidor sousu, sarımsaq, maydanoz, parmezan',
        fullDesc: 'Penne pasta – kəskin acı pomidor sousu, sarımsaq, maydanoz, parmezan ilə. Güclü dadlar sevənlər üçün ideal seçim.',
        price: 10,
        img: 'images/gallery1.jpg'
      }
    ]
  },
  desert: {
    label: 'Desert',
    items: [
      {
        id: 'd1',
        name: 'Çokoladlı fondant',
        desc: 'İsti çokolad kek, vanilli dondurma, giləmeyvə sousu',
        fullDesc: 'İsti çokolad fondant – içindən axan qaynar çokolad ilə. Vanilli dondurma, taze giləmeyvə sousu ilə servis edilir. Dessert sevenlərin favoriti.',
        price: 9,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'd2',
        name: 'Tiramisu',
        desc: 'Klassik İtalyan tiramisu, espresso, mascarpone, kakao',
        fullDesc: 'Klassik İtalyan tiramisu – espresso ilə isladılmış savoiardi biskvit, mascarpone krem, kakao tozu ilə. Hafif, kremalı, yaddaqalan.',
        price: 8,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'd3',
        name: 'Panna cotta',
        desc: 'Kremli panna cotta, çiyəlek sousu, nane yapragı',
        fullDesc: 'Kremli panna cotta – xüsusi çiyəlek sosu, taze nane yaprağı ilə servis edilir. Yüngül, zərif İtalyan deserti.',
        price: 7,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'd4',
        name: 'Dondurma',
        desc: 'Üç kürə dondurma, meyvə sousu, şokoladlı qlazur',
        fullDesc: 'Üç kürə seçimli dondurma – vanil, şokolad, çiyəlek. Taze meyvə sousu, şokoladlı qlazur ilə servis edilir.',
        price: 6,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'd5',
        name: 'Baklava',
        desc: 'Gəncə usulu fıstıqlı baklava, bal ilə',
        fullDesc: 'Ənənəvi Gəncə usulu hazırlanmış fıstıqlı baklava – nazik qatlar, bol fıstıq doldurması, xüsusi bal şirəsi ilə. Azərbaycan şirniyyatının tacı.',
        price: 7,
        img: 'images/menu-hero.jpg'
      }
    ]
  },
  ickiler: {
    label: 'İçkilər',
    items: [
      {
        id: 'ic1',
        name: 'Çay dəsti',
        desc: 'Azərbaycan çayı, limon, şəkər, mürəbbə ilə servis edilir',
        fullDesc: 'Xüsusi hazırlanmış Azərbaycan çayı – armudu stəkanda servis edilir. Limon, şəkər, ev mürəbbəsi ilə birlikdə. Ənənəvi çay içmə mədəniyyəti.',
        price: 4,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'ic2',
        name: 'Türk qəhvəsi',
        desc: 'Klassik Türk qəhvəsi, lokum ilə birlikdə servis edilir',
        fullDesc: 'Klassik üsulda hazırlanmış Türk qəhvəsi – tülümdən süzülür. Türk lokumu ilə birlikdə servis edilir. Yavaş içmə ləzzəti.',
        price: 5,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'ic3',
        name: 'Limonad',
        desc: 'Taze sıxılmış limon, nanə, şəkər, mineral su ilə',
        fullDesc: 'Taze sıxılmış limon, nanə, şəkər, mineral su ilə hazırlanan ev limonadı. Yay içkisinin ən yaxşı versiyası.',
        price: 5,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'ic4',
        name: 'Meyvə şirəsi',
        desc: 'Taze sıxılmış portağal, alma, nar şirəsindən seçim',
        fullDesc: 'Taze sıxılmış portağal, alma, nar – günün şirəsi. Preservativ yoxdur, 100% natural. Sağlıklı seçim.',
        price: 6,
        img: 'images/menu-hero.jpg'
      },
      {
        id: 'ic5',
        name: 'Ayran',
        desc: 'Ev üsulu hazırlanmış soyuq ayran, nanə ilə',
        fullDesc: 'Ənənəvi üsulda hazırlanmış soyuq ayran – nanə ilə servis edilir. İsti günlər üçün ən yaxşı serinləşdirici.',
        price: 3,
        img: 'images/gallery1.jpg'
      },
      {
        id: 'ic6',
        name: 'Smoothie',
        desc: 'Mevsim meyvəsi, yoğurt, bal, qırmızı meyvə qarışığı',
        fullDesc: 'Mevsim meyvəsi, yoğurt, bal qarışığından hazırlanan smoothie. Sağlıklı, enerjivericisi, dadlı.',
        price: 7,
        img: 'images/menu-hero.jpg'
      }
    ]
  }
};

const vacancyData = [
  {
    id: 'v1',
    title: 'Aşpaz',
    type: 'Tam ştat',
    location: 'Bakı',
    shortDesc: 'Təcrübəli aşpaz axtarılır. Milli və dünya mətbəxi üzrə bilik tələb olunur.',
    fullDesc: 'Restoranımız üçün sənətkarlıq mətbəxi üzrə təcrübəli aşpaz axtarılır. İdeal namizəd xörək bişirmə sənətini dərindən bilməli, komanda ilə yaxşı işləməyi bacarmalıdır.',
    requirements: ['Minimum 2 il təcrübə', 'Milli və dünya mətbəxi bilgisi', 'Gigiyena sertifikatı', 'Komanda oyunçusu olmaq'],
    conditions: ['Rəqabətqabiliyyətli maaş', 'Pulsuz yemək', 'Karyera inkişafı', 'Sağlamlıq sığortası']
  },
  {
    id: 'v2',
    title: 'Ofisiant',
    type: 'Tam/Yarım ştat',
    location: 'Bakı',
    shortDesc: 'Mehriban, enerji dolu ofisiant axtarılır. Xidmət sahəsində təcrübə arzu olunur.',
    fullDesc: 'Müştərilərimizə ən yüksək keyfiyyətli xidmət göstərəcək ofisiant axtarılır. Gülərüz olmaq, diqqətli olmaq və çevik olmaq əsas şərtlərimizdir.',
    requirements: ['Xidmət sahəsində təcrübə arzu olunur', 'Azərbaycan, Rus dili bilgisi (Ingilis - üstünlük)', 'Komunikativ bacarıqlar', '18 yaş və yuxarı'],
    conditions: ['Saatbaşı ödəniş + bahşiş', 'Pulsuz yemək', 'Həftə 2 gün istirahət', 'Dostane kollektiv']
  },
  {
    id: 'v3',
    title: 'Barmen',
    type: 'Tam ştat',
    location: 'Bakı',
    shortDesc: 'Kokteyl hazırlamaq üzrə bilikli barmen axtarılır. Kreativ olun.',
    fullDesc: 'Barımız üçün kokteyl sənətinə yiyə çıxan, yaradıcı barmen axtarılır. Klassik içkiləri mükəmməl şəkildə hazırlayıb müştəriyə təqdim edəcək.',
    requirements: ['Barmenlik kursundan sertifikat', 'Klassik kokteyller bilgisi', 'Kreativlik', 'Minimum 1 il bar təcrübəsi'],
    conditions: ['Yüksək maaş + bahşiş', 'Premium iş mühiti', 'Karyera inkişafı', 'İş forması]']
  },
  {
    id: 'v4',
    title: 'Kassir',
    type: 'Tam ştat',
    location: 'Bakı',
    shortDesc: 'Mühasibat bilikləri olan kassir axtarılır.',
    fullDesc: 'Restoranımızda kassa xidməti üzrə çalışacaq diqqətli, düzgün kassir axtarılır. Mühasibat proqramları ilə işləmə bacarığı tələb olunur.',
    requirements: ['Orta texniki təhsil', 'Kassa işinin əsasları', 'Kompüter bilikləri', 'Diqqətli olmaq'],
    conditions: ['Stabil maaş', 'Rəsmi müqavilə', 'Pulsuz yemək', 'İş forması']
  },
  {
    id: 'v5',
    title: 'Təmizlik işçisi',
    type: 'Tam ştat',
    location: 'Bakı',
    shortDesc: 'Restoran daxilini təmiz saxlayacaq əməkdaş axtarılır.',
    fullDesc: 'Restoranımızın gigiyena standartlarını qoruyacaq, gündüz/axşam növbəsində çalışacaq təmizlik işçisi axtarılır.',
    requirements: ['18-55 yaş arası', 'Fiziki iş qabiliyyəti', 'Məsuliyyətli olmaq', 'Pünktalı olmaq'],
    conditions: ['Aylıq stabil maaş', 'Pulsuz yemək', 'İş forması', 'İş vaxtı çevikliyi']
  },
  {
    id: 'v6',
    title: 'SMM Mütəxəssis',
    type: 'Tam/Uzaqdan',
    location: 'Bakı / Uzaqdan',
    shortDesc: 'Sosial media hesablarımızı idarə edəcək yaradıcı mütəxəssis axtarılır.',
    fullDesc: 'Restoranımızın Instagram, Facebook və digər sosial media hesablarını idarə edəcək, kreativ kontentlər hazırlayacaq SMM mütəxəssisi axtarılır.',
    requirements: ['SMM sahəsində 1+ il təcrübə', 'Kontent yaratma bacarığı', 'Foto/video düzəltmə', 'Analitika bilgisi'],
    conditions: ['Rəqabətqabiliyyətli maaş', 'Uzaqdan iş imkanı', 'Karyera inkişafı', 'Yaradıcı mühit']
  }
];

const faqData = [
  { q: 'Rezervasiya necə etmək olar?', a: 'Saytımızdakı "Rezervasiya" bölməsi vasitəsilə forma dolduraraq WhatsApp üzərindən bizə göndərə bilərsiniz. Eyni zamanda +994 55 940 60 18 nömrəsi ilə birbaşa əlaqə saxlaya bilərsiniz.' },
  { q: 'Rezervasiya üçün ödəniş tələb olunurmu?', a: 'Standart masa rezervasiyaları üçün avansüst ödəniş tələb olunmur. Lakin 10 nəfərdən çox qruplar üçün əvvəlcədən müzakirə aparılmalıdır.' },
  { q: 'Restoranın ünvanı haradır?', a: 'Restoranımız Bakının mərkəzindədir. Dəqiq ünvan üçün əlaqə bölməsindəki xəritə linkindən istifadə edə bilərsiniz.' },
  { q: 'İş saatlarınız necədir?', a: 'Bazar ertəsi – Cümə: 10:00 – 23:00, Şənbə: 10:00 – 00:00, Bazar: 11:00 – 23:00. Xüsusi tədbirlər üçün iş saatları dəyişə bilər.' },
  { q: 'Vegetarian/vegan seçimlər varmı?', a: 'Bəli, menyu zəngin vegetarian seçimlər var. Haydari, Humus, Pembe Sultan, Margarita pizza, Göbələk pizza, Yunan salatı bunlardan bəziləridir.' },
  { q: 'Uşaqlar üçün menyu varmı?', a: 'Uşaqlar üçün xüsusi uşaq menyusumuz var. Ofisiantımızdan soruşabilərsiniz.' },
  { q: 'Toy, nişan kimi xüsusi tədbirlər keçirə bilərəmmi?', a: 'Bəli, xüsusi tədbirlər üçün tam hazırlığımız var. Bunun üçün əvvəlcədən bizimlə əlaqə saxlamanız vacibdir. +994 55 940 60 18 nömrəsini WhatsApp üzərindən əlaqə saxlayın.' },
  { q: 'Çatdırılma xidmətiniz varmı?', a: 'Hazırda çatdırılma xidmətimiz mövcud deyil. Lakin qabaqcadan sifariş verərək götürmək mümkündür.' },
  { q: 'Kart ilə ödəniş mümkündür?', a: 'Bəli, bank kartı (Visa, MasterCard), həmçinin nağd pul qəbul edilir.' },
  { q: 'Parklanma imkanı varmı?', a: 'Restorana yaxın məsafədə pulsuz parklanma sahəsi mövcuddur.' }
];

/* ============================================================
   STATE
   ============================================================ */
let cart = [];
let currentTab = 'mezeler';
let pageHistory = [];
let savedScrollPositions = {};

/* ============================================================
   PAGE NAVIGATION
   ============================================================ */
function showPage(pageId) {
  const currentPage = document.querySelector('.page.active');
  if (currentPage) {
    savedScrollPositions[currentPage.id] = window.scrollY;
    currentPage.classList.remove('active');
    currentPage.classList.add('hidden');
    pageHistory.push(currentPage.id);
  }

  const newPage = document.getElementById(pageId);
  if (newPage) {
    newPage.classList.remove('hidden');
    newPage.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Init pages
    if (pageId === 'menu-page') initMenu();
    if (pageId === 'vacancy-page') initVacancies();
    if (pageId === 'faq-page') initFAQ();
  }

  // Close mobile nav if open
  closeHamburger();
}

function showHome() {
  const currentPage = document.querySelector('.page.active');
  if (currentPage) {
    currentPage.classList.remove('active');
    currentPage.classList.add('hidden');
  }
  pageHistory = [];

  const home = document.getElementById('home-page');
  home.classList.remove('hidden');
  home.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'instant' });
  closeHamburger();
}

function goBack() {
  const prev = pageHistory.pop();
  const currentPage = document.querySelector('.page.active');
  if (currentPage) {
    currentPage.classList.remove('active');
    currentPage.classList.add('hidden');
  }

  const prevPage = document.getElementById(prev || 'home-page');
  prevPage.classList.remove('hidden');
  prevPage.classList.add('active');

  const savedY = savedScrollPositions[prevPage.id] || 0;
  requestAnimationFrame(() => {
    window.scrollTo({ top: savedY, behavior: 'instant' });
  });
}

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

function closeHamburger() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('active');
}

/* ============================================================
   MENU
   ============================================================ */
function initMenu() {
  switchTab(currentTab);
}

function switchTab(tabKey) {
  currentTab = tabKey;

  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach((btn, i) => {
    const keys = Object.keys(menuData);
    btn.classList.toggle('active', keys[i] === tabKey);
  });

  // Render items
  const data = menuData[tabKey];
  if (!data) return;

  const content = document.getElementById('menuContent');
  content.innerHTML = `
    <div class="menu-grid">
      ${data.items.map(item => `
        <article class="menu-card" onclick="openProduct('${item.id}', '${tabKey}')">
          <div class="menu-card-img-wrap">
            <img class="menu-card-img" src="${item.img}" alt="${escHtml(item.name)}" loading="lazy" />
          </div>
          <div class="menu-card-body">
            <div class="menu-card-name">${escHtml(item.name)}</div>
            <div class="menu-card-desc">${escHtml(item.desc)}</div>
            <div class="menu-card-footer">
              <span class="menu-card-price">${item.price} ₼</span>
              <button class="add-btn" onclick="event.stopPropagation(); addToCart('${item.id}', '${tabKey}')" aria-label="Səbətə əlavə et">+</button>
            </div>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function escHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function findItem(itemId, tabKey) {
  if (tabKey && menuData[tabKey]) {
    return menuData[tabKey].items.find(x => x.id === itemId);
  }
  for (const cat of Object.values(menuData)) {
    const found = cat.items.find(x => x.id === itemId);
    if (found) return found;
  }
  return null;
}

/* ============================================================
   PRODUCT MODAL
   ============================================================ */
let modalQty = 1;
let currentModalItem = null;

function openProduct(itemId, tabKey) {
  const item = findItem(itemId, tabKey);
  if (!item) return;
  currentModalItem = item;
  modalQty = 1;

  const modalContent = document.getElementById('modalContent');
  modalContent.innerHTML = `
    <img class="product-modal-img" src="${item.img}" alt="${escHtml(item.name)}" loading="lazy" />
    <div class="product-modal-body">
      <div class="product-modal-name">${escHtml(item.name)}</div>
      <div class="product-modal-desc">${escHtml(item.fullDesc || item.desc)}</div>
      <div class="product-modal-price" id="modalPrice">${item.price} ₼</div>
      <div class="product-modal-footer">
        <div class="qty-control">
          <button class="qty-btn" onclick="changeModalQty(-1)">−</button>
          <span class="qty-num" id="modalQtyNum">1</span>
          <button class="qty-btn" onclick="changeModalQty(1)">+</button>
        </div>
        <button class="btn-primary" onclick="addModalItemToCart()">Səbətə əlavə et</button>
      </div>
    </div>
  `;

  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function changeModalQty(delta) {
  if (!currentModalItem) return;
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById('modalQtyNum').textContent = modalQty;
  document.getElementById('modalPrice').textContent = (currentModalItem.price * modalQty) + ' ₼';
}

function addModalItemToCart() {
  if (!currentModalItem) return;
  for (let i = 0; i < modalQty; i++) {
    addToCartById(currentModalItem.id);
  }
  closeProductModal();
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModal(e) {
  if (e.target === document.getElementById('productModal')) closeProductModal();
}

/* ============================================================
   CART
   ============================================================ */
function addToCart(itemId, tabKey) {
  addToCartById(itemId);
}

function addToCartById(itemId) {
  const existing = cart.find(x => x.id === itemId);
  if (existing) {
    existing.qty++;
  } else {
    const item = findItem(itemId);
    if (item) {
      cart.push({ id: itemId, name: item.name, price: item.price, qty: 1 });
    }
  }
  updateCartUI();
  animateCartBtn();
}

function updateCartUI() {
  const total = cart.reduce((sum, x) => sum + x.price * x.qty, 0);
  const count = cart.reduce((sum, x) => sum + x.qty, 0);

  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = total + ' ₼';

  const cartItems = document.getElementById('cartItems');
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <p>Səbət boşdur</p>
      </div>`;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${escHtml(item.name)}</div>
        <div class="cart-item-price">${item.price * item.qty} ₼</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeCartQty('${item.id}', -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeCartQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join('');
}

function changeCartQty(itemId, delta) {
  const item = cart.find(x => x.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(x => x.id !== itemId);
  }
  updateCartUI();
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
  document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

function animateCartBtn() {
  const btn = document.getElementById('cartBtn');
  btn.style.transform = 'scale(1.2)';
  setTimeout(() => btn.style.transform = '', 200);
}

function sendCartToWhatsApp() {
  if (cart.length === 0) {
    alert('Səbət boşdur!');
    return;
  }
  const total = cart.reduce((sum, x) => sum + x.price * x.qty, 0);
  const lines = cart.map(x => `• ${x.name} x${x.qty} — ${x.price * x.qty} ₼`).join('\n');
  const msg = `🛒 *Yeni Sifariş – Burj Khalifa Restaurant*\n\n${lines}\n\n💰 *Cəmi: ${total} ₼*\n\nTəşəkkür edirik! 🙏`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

/* ============================================================
   RESERVATION
   ============================================================ */
function sendReservation(e) {
  e.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const phone = document.getElementById('resPhone').value.trim();
  const date = document.getElementById('resDate').value;
  const time = document.getElementById('resTime').value;
  const guests = document.getElementById('resGuests').value;
  const note = document.getElementById('resNote').value.trim();

  if (!name || !phone || !date || !time || !guests) {
    alert('Zəhmət olmasa bütün məcburi xanaları doldurun.');
    return;
  }

  const dateStr = new Date(date).toLocaleDateString('az-AZ', { day: '2-digit', month: 'long', year: 'numeric' });

  const msg =
    `📅 *Rezervasiya Sorğusu – Burj Khalifa Restaurant*\n\n` +
    `👤 *Ad Soyad:* ${name}\n` +
    `📞 *Telefon:* ${phone}\n` +
    `📆 *Tarix:* ${dateStr}\n` +
    `⏰ *Saat:* ${time}\n` +
    `👥 *Qonaq sayı:* ${guests}\n` +
    (note ? `📝 *Qeyd:* ${note}\n` : '') +
    `\nTəşəkkür edirik! 🙏`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

/* ============================================================
   GALLERY
   ============================================================ */
function openGalleryModal(el) {
  const img = el.querySelector('img');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   VACANCIES
   ============================================================ */
function initVacancies() {
  const grid = document.getElementById('vacancyGrid');
  grid.innerHTML = vacancyData.map(v => `
    <article class="vacancy-card" onclick="openVacancy('${v.id}')">
      <div class="vacancy-badge">${escHtml(v.type)}</div>
      <div class="vacancy-title">${escHtml(v.title)}</div>
      <div class="vacancy-short">${escHtml(v.shortDesc)}</div>
      <div class="vacancy-meta">
        <span class="vacancy-tag">📍 ${escHtml(v.location)}</span>
        <span class="vacancy-tag">👔 ${escHtml(v.type)}</span>
      </div>
    </article>
  `).join('');
}

function openVacancy(id) {
  const v = vacancyData.find(x => x.id === id);
  if (!v) return;

  const content = document.getElementById('vacancyModalContent');
  content.innerHTML = `
    <div class="vacancy-modal-header">
      <div class="vacancy-badge">${escHtml(v.type)}</div>
      <div class="vacancy-modal-title">${escHtml(v.title)}</div>
      <div class="vacancy-meta">
        <span class="vacancy-tag">📍 ${escHtml(v.location)}</span>
      </div>
    </div>
    <div class="vacancy-modal-body">
      <div class="vacancy-modal-section">
        <h4>Vəzifə haqqında</h4>
        <p style="color:var(--text-light);font-size:0.9rem;line-height:1.7">${escHtml(v.fullDesc)}</p>
      </div>
      <div class="vacancy-modal-section">
        <h4>Tələblər</h4>
        <ul>${v.requirements.map(r => `<li>${escHtml(r)}</li>`).join('')}</ul>
      </div>
      <div class="vacancy-modal-section">
        <h4>Şərtlər</h4>
        <ul>${v.conditions.map(c => `<li>${escHtml(c)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="vacancy-modal-footer">
      <button class="btn-primary full-width" onclick="applyVacancy('${escHtml(v.title)}')">
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        WhatsApp ilə Müraciət Et
      </button>
    </div>
  `;

  document.getElementById('vacancyModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function applyVacancy(title) {
  const msg = `💼 *Vakansiya Müraciəti – Burj Khalifa Restaurant*\n\n📌 *Vəzifə:* ${title}\n\nSalam! Bu vəzifəyə müraciət etmək istəyirəm. Mənimlə əlaqə saxlayın. 🙏`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

function closeVacancyModal(e) {
  if (e.target === document.getElementById('vacancyModal')) closeVacancyModalDirect();
}

function closeVacancyModalDirect() {
  document.getElementById('vacancyModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   FAQ
   ============================================================ */
function initFAQ() {
  const list = document.getElementById('faqList');
  list.innerHTML = faqData.map((item, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-question" onclick="toggleFAQ(${i})">
        <span>${escHtml(item.q)}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">${escHtml(item.a)}</div>
    </div>
  `).join('');
}

function toggleFAQ(index) {
  const item = document.getElementById(`faq-${index}`);
  item.classList.toggle('open');
}

/* ============================================================
   KEYBOARD & TOUCH
   ============================================================ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProductModal();
    closeVacancyModalDirect();
    closeLightbox();
    if (document.getElementById('cartSidebar').classList.contains('open')) {
      toggleCart();
    }
  }
});

/* ============================================================
   SET MIN DATE FOR RESERVATION
   ============================================================ */
(function() {
  const dateInput = document.getElementById('resDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
})();

/* ============================================================
   INIT CART UI
   ============================================================ */
updateCartUI();
