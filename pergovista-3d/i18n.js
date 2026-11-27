/* PergoVista 3D Studio — interface languages (Serbian by default).
 * The page markup and the studio labels are written in English; this file swaps
 * them for Kurdish (Sorani), Turkish or Arabic before the studio starts.
 * Each entry: "English text": [Kurdish, Turkish, Arabic, English (only where the source is not English)].
 * It must load as a plain script at the end of <body>, before the app module runs. */
(function () {
    'use strict';
    var lang = window.__lang || 'sr';
    var COL = { sr: 0, tr: 1, ar: 2, en: 3 }[lang];

    var D = {
        "Skip to content": ["Pređi na sadržaj","İçeriğe geç","تخطَّ إلى المحتوى"],
        "Language": ["Jezik","Dil","اللغة"],
        "Request a Quote": ["Zatražite ponudu","Teklif Al","اطلب عرض سعر"],
        "Request quote": ["Zatražite ponudu","Teklif al","اطلب عرض سعر"],
        "Preparing the 3D scene…": ["Priprema 3D scene…","3D sahne hazırlanıyor…","جارٍ تجهيز المشهد ثلاثي الأبعاد…"],
        "Real-time": ["Uživo","Gerçek zamanlı","مباشر"],
        "PergoVista 3D Studio": ["PergoVista 3D studio","PergoVista 3D Stüdyo","استوديو PergoVista 3D"],
        "Live configurator · RENNU® · Giyotinyum® · Zip": ["Konfigurator uživo · RENNU® · Giljotina · Zip","Canlı konfigüratör · RENNU® · Giyotinyum® · Zip","مُصمِّم مباشر · RENNU® · جيوتين · زيب"],
        "RENNU® · Giyotinyum® · Zip": ["RENNU® · Giljotina · Zip","RENNU® · Giyotinyum® · Zip","RENNU® · جيوتين · زيب"],
        "Kamera": ["Kamera","Kamera","الكاميرا","Camera"],
        "Corner": ["Ugao","Köşe","زاوية"],
        "Front": ["Spreda","Ön","الأمام"],
        "Top": ["Odozgo","Üst","الأعلى"],
        "Inside": ["Unutra","İç","الداخل"],
        "Detail": ["Detalj","Detay","تفاصيل"],
        "Left": ["Levo","Sol","اليسار"],
        "Right": ["Desno","Sağ","اليمين"],
        "Louvres": ["Lamele","Lameller","الشفرات"],
        "Battens": ["Letve","Çıtalar","العوارض"],
        "modules": ["moduli","modül","وحدات"],
        "modules:": ["moduli:","modül:","وحدات:"],
        "Motors:": ["Motori:","Motor:","المحركات:"],
        "System:": ["Sistem:","Sistem:","النظام:"],
        "Drag to rotate · scroll or pinch to zoom": ["Prevucite za rotaciju · skrolujte ili raširite prste za zum","Döndürmek için sürükleyin · yakınlaştırmak için kaydırın","اسحب للتدوير · مرّر أو قرّب بإصبعين للتكبير"],
        "Configurator": ["Konfigurator","Konfigüratör","المُصمِّم"],
        "Summary": ["Rezime i crtež","Özet","الملخص"],
        "Share": ["Podeli","Paylaş","مشاركة"],
        "Reset": ["Poništi","Sıfırla","إعادة ضبط"],
        "Step": ["Korak","Adım","الخطوة"],
        "System": ["Sistem","Sistem","النظام"],
        "Size": ["Dimenzije","Ölçü","المقاس"],
        "Colour": ["Boja","Renk","اللون"],
        "Sides": ["Strane","Yanlar","الجوانب"],
        "Light": ["Svetlo","Işık","الإضاءة"],
        "Scene": ["Okruženje","Sahne","المشهد"],
        "Bioclimatic Pergola": ["Bioklimatska pergola","Bioklimatik Pergola","برجولا بيوكليماتيك"],
        "Louvres rotate 0–115°; full rain protection when closed": ["Lamele se okreću 0–115°; potpuna zaštita od kiše kada su zatvorene","Lameller 0–115° döner; kapalıyken tam yağmur koruması","الشفرات تدور 0–115°؛ حماية كاملة من المطر عند الإغلاق"],
        "Rolling Roof": ["Klizni krov","Rolling Roof","سقف متحرك (رولينغ روف)"],
        "Panels stack with a scissor linkage, roof opens fully": ["Paneli se slažu makaznim mehanizmom, krov se potpuno otvara","Paneller makas mekanizmasıyla toplanır, tavan tamamen açılır","تتراصّ الألواح بآلية مقصّية ويُفتح السقف بالكامل"],
        "Fabric Pergola (Awning)": ["Pergola sa platnom (tenda)","Kumaşlı Pergola (Tente)","برجولا قماشية (تندة)"],
        "Motorised fabric roof: the fabric folds between LED cornice battens; fabric and batten colours chosen separately": ["Motorizovani krov od platna: platno se nabira između LED letvi; boje platna i letvi biraju se posebno","Motorlu kumaş tavan: kumaş LED'li korniş çıtaları arasında katlanır; kumaş ve çıta renkleri ayrı seçilir","سقف قماشي بمحرك: يُطوى القماش بين عوارض LED؛ يُختار لون القماش والعوارض كلٌّ على حدة"],
        "Winter Garden (Glass Roof)": ["Zimska bašta (stakleni krov)","Kış Bahçesi (Cam Tavan)","حديقة شتوية (سقف زجاجي)"],
        "Fixed glass roof, four-season winter garden": ["Fiksni stakleni krov, zimska bašta za sva četiri godišnja doba","Sabit cam tavan, dört mevsim kış bahçesi","سقف زجاجي ثابت، حديقة شتوية للفصول الأربعة"],
        "Mounting": ["Montaža","Montaj","التثبيت"],
        "Freestanding (4 posts)": ["Samostojeća (4 stuba)","Bağımsız (4 dikme)","قائم بذاته (4 أعمدة)"],
        "Freestanding, 4 posts per module": ["Samostojeća, 4 stuba po modulu","Bağımsız, modül başına 4 dikme","قائم بذاته، 4 أعمدة لكل وحدة"],
        "Wall-mounted": ["Zidna montaža","Duvara montaj","مثبت على الجدار"],
        "Rear edge fixed to the wall, front posts only": ["Zadnja ivica pričvršćena za zid, samo prednji stubovi","Arka kenar duvara sabitlenir, yalnızca ön dikmeler","الحافة الخلفية مثبتة بالجدار، أعمدة أمامية فقط"],
        "Quick sizes": ["Brze dimenzije","Hızlı ölçüler","مقاسات سريعة"],
        "Dimensions": ["Dimenzije","Ölçüler","الأبعاد"],
        "Width": ["Širina","Genişlik","العرض"],
        "Projection": ["Dubina","Açılım","البروز"],
        "Height": ["Visina","Yükseklik","الارتفاع"],
        "Width (mm)": ["Širina (mm)","Genişlik (mm)","العرض (مم)"],
        "Projection (mm)": ["Dubina (mm)","Açılım (mm)","البروز (مم)"],
        "Height (mm)": ["Visina (mm)","Yükseklik (mm)","الارتفاع (مم)"],
        "Drag or type the size in millimetres; values snap to 10 mm steps. 1 module = max. 4000 mm front; wider sizes add an intermediate rail and post automatically.": ["Prevucite ili upišite meru u milimetrima; vrednosti se zaokružuju na korak od 10 mm. 1 modul = najviše 4000 mm spreda; kod šireg sistema međušina i stub se dodaju automatski.","Sürükleyin veya ölçüyü milimetre olarak yazın; değerler 10 mm adımlara yuvarlanır. 1 modül = ön cephede en fazla 4000 mm; daha geniş ölçülerde ara ray ve dikme otomatik eklenir.","اسحب أو اكتب المقاس بالمليمتر؛ تُقرَّب القيم إلى خطوات 10 مم. الوحدة الواحدة = 4000 مم كحد أقصى للواجهة؛ في المقاسات الأعرض تُضاف سكة وعمود وسطي تلقائياً."],
        "Roof": ["Krov","Tavan","السقف"],
        "Louvre angle": ["Ugao lamela","Lamel açısı","زاوية الشفرات"],
        "Roof opening": ["Otvorenost krova","Tavan açıklığı","فتحة السقف"],
        "Open roof": ["Otvori krov","Tavanı aç","افتح السقف"],
        "Close roof": ["Zatvori krov","Tavanı kapat","أغلق السقف"],
        "Profile colour (RAL)": ["Boja profila (RAL)","Profil rengi (RAL)","لون البروفيل (RAL)"],
        "Frame colour": ["Boja rama","Çerçeve rengi","لون الإطار"],
        "All RAL colours and wood effect are applied as electrostatic powder coating (min. 60 µm).": ["Sve RAL boje i imitacija drveta nanose se elektrostatičkim plastificiranjem (min. 60 µm).","Tüm RAL renkleri ve ahşap desen elektrostatik toz boya ile uygulanır (min. 60 µm).","جميع ألوان RAL وتأثير الخشب تُطبَّق بطلاء بودرة إلكتروستاتيكي (60 ميكرون كحد أدنى)."],
        "Separate louvre colour": ["Posebna boja lamela","Ayrı lamel rengi","لون مستقل للشفرات"],
        "Separate batten colour": ["Posebna boja letvi","Ayrı çıta rengi","لون مستقل للعوارض"],
        "Louvre colour (RAL)": ["Boja lamela (RAL)","Lamel rengi (RAL)","لون الشفرات (RAL)"],
        "Batten colour (RAL)": ["Boja letvi (RAL)","Çıta rengi (RAL)","لون العوارض (RAL)"],
        "When on, frame and louvres are coated in different colours, e.g. a black frame with white or cream louvres.": ["Kada je uključeno, ram i lamele se plastificiraju u različitim bojama, npr. crni ram sa belim ili krem lamelama.","Açıkken çerçeve ve lameller farklı renklerde boyanır; örn. siyah çerçeve, beyaz veya krem lameller.","عند التفعيل يُطلى الإطار والشفرات بلونين مختلفين، مثل إطار أسود مع شفرات بيضاء أو كريمية."],
        "Fabric colour": ["Boja platna","Kumaş rengi","لون القماش"],
        "Blackout fabric: 300 g/m², fire retardant (FR), 2800 mm width; held in the cornice battens by keder.": ["Blackout platno: 300 g/m², vatrootporno (FR), širina 2800 mm; drži se u letvama pomoću kedera.","Blackout kumaş: 300 g/m², alev geciktirici (FR), 2800 mm en; korniş çıtalarında kederle tutulur.","قماش بلاك آوت: 300 غ/م²، مقاوم للحريق (FR)، عرض 2800 مم؛ يُثبَّت في العوارض بالكيدر."],
        "Ahşap": ["Drvo","Ahşap","خشبي","Wood"],
        "Ahşap doku": ["Imitacija drveta","Ahşap doku","ملمس خشبي","Wood effect"],
        "Krem": ["Krem","Krem","كريمي","Cream"],
        "Beyaz": ["Bela","Beyaz","أبيض","White"],
        "Bej": ["Bež","Bej","بيج","Beige"],
        "Gri": ["Siva","Gri","رمادي","Grey"],
        "Açık gri": ["Svetlosiva","Açık gri","رمادي فاتح","Light grey"],
        "Antrasit": ["Antracit","Antrasit","أنثراسيت","Anthracite"],
        "Grafit": ["Grafit","Grafit","غرافيت","Graphite"],
        "Gümüş": ["Srebrna","Gümüş","فضي","Silver"],
        "Siyah": ["Crna","Siyah","أسود","Black"],
        "Bordo": ["Bordo","Bordo","عنابي","Burgundy"],
        "Lacivert": ["Teget","Lacivert","كحلي","Navy"],
        "Yeşil": ["Zelena","Yeşil","أخضر","Green"],
        "Kahve": ["Braon","Kahve","بني","Brown"],
        "Side closures": ["Bočna zatvaranja","Yan kapamalar","الإغلاقات الجانبية"],
        "Plan view: tap an edge to cycle open → zip → Giyotinyum → wipeable → sliding glass → glass door; on wide structures each module is set separately.": ["Tlocrt: dodirnite ivicu za promenu otvoreno → zip → giljotina → za brisanje → klizno staklo → staklena vrata; kod širokih konstrukcija svaki modul se podešava posebno.","Plan görünümü: bir kenara dokunarak açık → zip → Giyotinyum → silinebilir → sürme cam → cam kapı arasında geçiş yapın; geniş yapılarda her modül ayrı ayarlanır.","مسقط أفقي: انقر على أي حافة للتبديل بين مفتوح ← زيب ← جيوتين ← قابل للمسح ← زجاج منزلق ← باب زجاجي؛ في الهياكل العريضة تُضبط كل وحدة على حدة."],
        "Open": ["Otvoreno","Açık","مفتوح"],
        "Zip screen": ["Zip roletna","Zip perde","ستارة زيب"],
        "Giyotinyum® Standard": ["Giljotina staklo (standard)","Giyotinyum® Standart","زجاج جيوتين (قياسي)"],
        "Giyotinyum® Wipeable": ["Giljotina staklo (za brisanje)","Giyotinyum® Silinebilir","زجاج جيوتين (قابل للمسح)"],
        "Sliding glass": ["Klizno staklo","Sürme cam","زجاج منزلق"],
        "Glass door": ["Staklena vrata","Cam kapı","باب زجاجي"],
        "All zip": ["Sve zip","Tümü zip","الكل زيب"],
        "All glass": ["Sve staklo","Tümü cam","الكل زجاج"],
        "All sliding glass": ["Sve klizno staklo","Tümü sürme cam","الكل زجاج منزلق"],
        "Remove all": ["Ukloni sve","Tümünü kaldır","إزالة الكل"],
        "Guillotine stacking": ["Slaganje giljotine","Giyotin toplanma yönü","اتجاه تجميع الجيوتين"],
        "Stacks at top (standard)": ["Slaže se gore (standard)","Üstte toplanır (standart)","يتجمع في الأعلى (قياسي)"],
        "Stacks at bottom (reverse)": ["Slaže se dole (obrnuto)","Altta toplanır (ters)","يتجمع في الأسفل (عكسي)"],
        "Closure opening": ["Otvorenost zatvaranja","Kapama açıklığı","فتحة الإغلاق"],
        "Cleaning position (pane tilts inward)": ["Položaj za čišćenje (staklo se naginje unutra)","Temizlik konumu (cam içe yatar)","وضع التنظيف (يميل اللوح للداخل)"],
        "Lights": ["Rasveta","Aydınlatma","الأضواء"],
        "Scenes": ["Scene","Sahneler","المشاهد"],
        "Dinner": ["Večera","Akşam yemeği","عشاء"],
        "Party (RGB)": ["Žurka (RGB)","Parti (RGB)","حفلة (RGB)"],
        "Daytime": ["Dan","Gündüz","نهار"],
        "Lights off": ["Isključeno svetlo","Işıklar kapalı","إطفاء الأضواء"],
        "Light zones": ["Zone rasvete","Işık bölgeleri","مناطق الإضاءة"],
        "Gutter LED attachment (perimeter / ambient)": ["LED u oluku (obodno / ambijentalno)","Oluk LED aparatı (çevre / ambiyans)","LED المزراب (محيطي)"],
        "Panel edge LED (ceiling)": ["LED na ivici panela (plafon)","Panel kenar LED (tavan)","LED حافة الألواح (السقف)"],
        "Post LED (3rd direction)": ["LED na stubovima","Dikme LED (3. yön)","LED الأعمدة"],
        "Giyotinyum top LED": ["Gornji LED giljotine","Giyotinyum üst LED","LED أعلى الجيوتين"],
        "Light mode": ["Režim svetla","Işık modu","وضع الإضاءة"],
        "Warm white": ["Toplo bela","Sıcak beyaz","أبيض دافئ"],
        "White": ["Bela","Beyaz","أبيض"],
        "Daylight": ["Dnevna svetlost","Gün ışığı","ضوء النهار"],
        "RGB cycle": ["RGB ciklus","RGB döngü","دورة RGB"],
        "Custom colour": ["Prilagođena boja","Özel renk","لون مخصص"],
        "Dimmer": ["Prigušivač","Dimmer","خافت الإضاءة"],
        "Catalogue: 12V Samsung silicone LED, single/double/triple-direction ambient lighting, RGB and dimmer control; hidden 24V dimmable top lamp on Giyotinyum.": ["Katalog: 12V Samsung silikonski LED, ambijentalno svetlo u jednom/dva/tri pravca, RGB i prigušivač; skrivena prigušiva 24V gornja lampa na giljotini.","Katalog: 12V Samsung silikon LED, tek/çift/üç yönlü ambiyans aydınlatma, RGB ve dimmer kontrolü; Giyotinyum'da gizli 24V dimlenebilir üst lamba.","الكتالوج: LED سيليكون سامسونج 12 فولت، إضاءة محيطية باتجاه/اتجاهين/ثلاثة، تحكم RGB وخافت؛ مصباح علوي مخفي 24 فولت على الجيوتين."],
        "Night": ["Noć","Gece","ليل"],
        "Rain": ["Kiša","Yağmur","مطر"],
        "Furniture": ["Nameštaj","Mobilya","أثاث"],
        "Surroundings": ["Okruženje","Çevre","المحيط"],
        "Dimension lines": ["Kotne linije","Ölçü çizgileri","خطوط الأبعاد"],
        "Technical view": ["Tehnički prikaz","Teknik görünüm","عرض تقني"],
        "Auto-rotate": ["Automatska rotacija","Otomatik döndür","تدوير تلقائي"],
        "Edge lines, hidden mechanism (piston, belt, chain, drainage) and part callouts": ["Ivice, skriveni mehanizam (klip, kaiš, lanac, odvod) i oznake delova","Kenar çizgileri, gizli mekanizma (piston, kayış, zincir, drenaj) ve parça etiketleri","خطوط الحواف، الآلية المخفية (مكبس، سير، سلسلة، تصريف) وتسميات الأجزاء"],
        "Sun and shadow simulation": ["Simulacija sunca i senke","Güneş ve gölge simülasyonu","محاكاة الشمس والظل"],
        "Time": ["Vreme","Saat","الوقت"],
        "Month": ["Mesec","Ay","الشهر"],
        "North direction": ["Pravac severa","Kuzey yönü","اتجاه الشمال"],
        "Location": ["Lokacija","Konum","الموقع"],
        "0° when the back of the structure faces north; rotate to see the real shadow. Sun elevation / azimuth:": ["0° kada je zadnja strana konstrukcije okrenuta ka severu; okrenite da vidite stvarnu senku. Visina / azimut sunca:","Yapının arkası kuzeye baktığında 0°; gerçek gölgeyi görmek için döndürün. Güneş yüksekliği / azimut:","0° عندما يكون ظهر الهيكل نحو الشمال؛ دوّر لرؤية الظل الحقيقي. ارتفاع / سمت الشمس:"],
        "below the horizon": ["ispod horizonta","ufkun altında","تحت الأفق"],
        "Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec": ["Jan,Feb,Mar,Apr,Maj,Jun,Jul,Avg,Sep,Okt,Nov,Dec","Oca,Şub,Mar,Nis,May,Haz,Tem,Ağu,Eyl,Eki,Kas,Ara","كانون الثاني,شباط,آذار,نيسان,أيار,حزيران,تموز,آب,أيلول,تشرين الأول,تشرين الثاني,كانون الأول"],
        "The model is representative; final dimensions and details are confirmed at the technical design stage.": ["Model je ilustrativan; konačne dimenzije i detalji potvrđuju se u fazi tehničkog projekta.","Model temsilidir; nihai ölçü ve detaylar teknik tasarım aşamasında kesinleşir.","النموذج توضيحي؛ تُعتمد الأبعاد والتفاصيل النهائية في مرحلة التصميم الفني."],
        "The 3D view was interrupted; please reload the page.": ["3D prikaz je prekinut; osvežite stranicu.","3D görünüm kesintiye uğradı; lütfen sayfayı yenileyin.","انقطع العرض ثلاثي الأبعاد؛ يرجى إعادة تحميل الصفحة."],
        "Back": ["Nazad","Geri","رجوع"],
        "Next": ["Dalje","İleri","التالي"],
        "Download image": ["Preuzmi sliku","Görseli indir","تنزيل الصورة"],
        "Built & developed by:": ["Dizajn i razvoj:","Tasarım ve geliştirme:","تصميم وتطوير:"],
        "Project summary and technical drawing": ["Rezime projekta i tehnički crtež","Proje özeti ve teknik çizim","ملخص المشروع والرسم الفني"],
        "Project name": ["Naziv projekta","Proje adı","اسم المشروع"],
        "e.g. Villa terrace": ["npr. terasa vile","örn. Villa terası","مثال: تراس الفيلا"],
        "Code:": ["Kod:","Kod:","الرمز:"],
        "· Dimensions in mm. Preliminary design drawing attached to the quotation; not a production drawing.": ["· Dimenzije u mm. Idejni crtež uz ponudu; nije proizvodni crtež.","· Ölçüler mm. Teklif eki ön tasarım çizimidir; üretim çizimi değildir.","· الأبعاد بالمليمتر. رسم تصميم أولي مرفق بعرض السعر؛ ليس رسماً للإنتاج."],
        "Dimensions in mm. Preliminary design drawing attached to the quotation; not a production drawing.": ["Dimenzije u mm. Idejni crtež uz ponudu; nije proizvodni crtež.","Ölçüler mm. Teklif eki ön tasarım çizimidir; üretim çizimi değildir.","الأبعاد بالمليمتر. رسم تصميم أولي مرفق بعرض السعر؛ ليس رسماً للإنتاج."],
        "Download technical drawing (PDF)": ["Preuzmi tehnički crtež (PDF)","Teknik çizimi indir (PDF)","تنزيل الرسم الفني (PDF)"],
        "Print": ["Štampaj","Yazdır","طباعة"],
        "Download drawing (PNG)": ["Preuzmi crtež (PNG)","Çizimi indir (PNG)","تنزيل الرسم (PNG)"],
        "Copy design link": ["Kopiraj link dizajna","Tasarım bağlantısını kopyala","نسخ رابط التصميم"],
        "Link copied": ["Link je kopiran","Bağlantı kopyalandı","تم نسخ الرابط"],
        "Yes": ["Da","Evet","نعم"],
        "Area": ["Površina","Alan","المساحة"],
        "Approx. weight": ["Približna težina","Yaklaşık ağırlık","الوزن التقريبي"],
        "same as frame": ["isto kao ram","çerçeve ile aynı","نفس لون الإطار"],
        "Motor": ["Motor","Motor","المحرك"],
        "Motor cover": ["Poklopac motora","Motor kapağı","غطاء المحرك"],
        "remote control": ["daljinski upravljač","uzaktan kumanda","تحكم عن بعد"],
        "Project": ["Projekat","Proje","المشروع"],
        "Date": ["Datum","Tarih","التاريخ"],
        "Code": ["Kod","Kod","الرمز"],
        "PLAN · TOP VIEW": ["TLOCRT · POGLED ODOZGO","PLAN · ÜST GÖRÜNÜŞ","مسقط · منظر علوي"],
        "FRONT VIEW": ["POGLED SPREDA","ÖN GÖRÜNÜŞ","منظر أمامي"],
        "LEFT VIEW": ["POGLED SLEVA","SOL GÖRÜNÜŞ","منظر أيسر"],
        "RIGHT VIEW": ["POGLED SDESNA","SAĞ GÖRÜNÜŞ","منظر أيمن"],
        "Rennu Column": ["Rennu stub","Rennu Dikme","عمود Rennu"],
        "hidden water drainage": ["skriveni odvod vode","gizli su tahliyesi","تصريف مياه مخفي"],
        "Rennu Rail": ["Rennu šina","Rennu Ray","سكة Rennu"],
        "Rennu Gutter + LED attachment": ["Rennu oluk + LED nosač","Rennu Oluk + LED aparatı","مزراب Rennu + ملحق LED"],
        "Rennu Panel": ["Rennu panel","Rennu Panel","لوح Rennu"],
        "edge-axis rotation, double skin, edge LED": ["rotacija po ivičnoj osi, dvostruki zid, LED na ivici","kenar eksenli dönüş, çift cidar, kenar LED","دوران على محور الحافة، جدار مزدوج، LED الحافة"],
        "Linear piston + T12 timing belt": ["Linearni klip + T12 zupčasti kaiš","Lineer piston + T12 triger kayışı","مكبس خطي + سير توقيت T12"],
        "95–115° panel angle": ["ugao panela 95–115°","95–115° panel açısı","زاوية اللوح 95–115°"],
        "Scissor linkage + 608 ZZ bearing wheels": ["Makazni mehanizam + točkovi sa 608 ZZ ležajevima","Makas mekanizması + 608 ZZ rulmanlı tekerlekler","آلية مقصّية + عجلات بمحامل 608 ZZ"],
        "panels stack on the motor side": ["paneli se slažu na strani motora","paneller motor tarafında toplanır","تتراصّ الألواح جهة المحرك"],
        "Zip screen cassette": ["Kaseta zip roletne","Zip perde kasası","علبة ستارة الزيب"],
        "zipped side guides + bottom bar": ["bočne vođice sa rajsferšlusom + donja šipka","fermuarlı yan kılavuzlar + alt çubuk","مجارٍ جانبية بسحّاب + قضيب سفلي"],
        "motorised": ["motorizovano","motorlu","بمحرك"],
        "inox chain": ["inoks lanac","inox zincir","سلسلة ستانلس"],
        "top motor box": ["gornja kutija motora","üst motor kutusu","علبة محرك علوية"],
        "hidden top LED": ["skriveni gornji LED","gizli üst LED","LED علوي مخفي"],
        "Sliding glass system": ["Sistem kliznog stakla","Sürme cam sistemi","نظام الزجاج المنزلق"],
        "multi-track": ["više šina","çok raylı","متعدد المسارات"],
        "panels stack to one side": ["paneli se slažu na jednu stranu","paneller tek tarafa toplanır","تتراصّ الألواح في جهة واحدة"],
        "Thick cornice batten (full LED)": ["Debela letva (puni LED)","Kalın korniş çıtası (tam LED)","عارضة كورنيش سميكة (LED كامل)"],
        "T10 timing belt": ["T10 zupčasti kaiš","T10 triger kayışı","سير توقيت T10"],
        "fabric keder": ["keder platna","kumaş kederi","كيدر القماش"],
        "Blackout fabric": ["Blackout platno","Blackout kumaş","قماش بلاك آوت"],
        "fire retardant": ["vatrootporno","alev geciktirici","مقاوم للحريق"],
        "Double-leaf glass door": ["Dvokrilna staklena vrata","Çift kanatlı cam kapı","باب زجاجي بمصراعين"],
        "fixed side lights": ["fiksna bočna stakla","sabit yan camlar","زجاج جانبي ثابت"],
        "opens outward": ["otvaraju se ka spolja","dışa açılır","يفتح للخارج"],
        "Cassette Awning (Box)": ["Kasetna tenda (box)","Kasetli Tente (Box)","مظلة كاسيت (بوكس)"],
        "Wall-mounted folding-arm awning in a closed cassette; straight, zigzag or wave valance": ["Zidna tenda sa zglobnim rukama u zatvorenoj kaseti; ravna, cik-cak ili talasasta volanska ivica","Duvara monte, mafsallı kollu, kapalı kasetli tente; düz, zikzak veya dalgalı saçak","مظلة بأذرع قابلة للطي تُثبَّت على الجدار داخل علبة مغلقة؛ شرّابة مستقيمة أو متعرجة أو مموجة"],
        "Window Awning": ["Tenda za prozor","Pencere Tentesi","مظلة النافذة"],
        "Cassette with two drop arms; lowers all the way down to cover the glazing": ["Kaseta sa dve spuštajuće ruke; spušta se do dna i pokriva staklo","İki düşer kollu kaset; camı tamamen örtecek şekilde aşağıya kadar iner","علبة بذراعين ساقطين؛ تنزل حتى الأسفل لتغطي الزجاج بالكامل"],
        "Suspended (tie rods)": ["Viseća (zatege)","Askılı (gergi çubuklu)","معلّقة (بقضبان شد)"],
        "No front posts; hung from the wall with stainless tie rods": ["Bez prednjih stubova; okačena o zid inoks zategama","Ön dikme yok; paslanmaz gergi çubuklarıyla duvara asılır","بدون أعمدة أمامية؛ تُعلَّق من الجدار بقضبان شد من الستانلس"],
        "Back height (slope)": ["Visina pozadi (nagib)","Arka yükseklik (eğim)","ارتفاع الخلف (الميل)"],
        "Back height (mm)": ["Visina pozadi (mm)","Arka yükseklik (mm)","ارتفاع الخلف (مم)"],
        "Back height": ["Visina pozadi","Arka yükseklik","ارتفاع الخلف"],
        "Fixed glass above the side closures (wedge)": ["Fiksno staklo iznad bočnih zatvaranja (klin)","Yan kapamaların üstünde sabit cam (üçgen)","زجاج ثابت فوق الإغلاقات الجانبية (مثلث)"],
        "Raise the back to give the roof a slope. With the option on, sides that have a closure get fixed glass between the closure and the sloped roof.": ["Podignite zadnju stranu da krov dobije nagib. Kada je uključeno, strane sa zatvaranjem dobijaju fiksno staklo između zatvaranja i kosog krova.","Çatıya eğim vermek için arkayı yükseltin. Seçenek açıkken, kapaması olan yanlarda kapama ile eğimli çatı arasına sabit cam gelir.","ارفع الخلف لإعطاء السقف ميلاً. عند تفعيل الخيار تحصل الجوانب المغلقة على زجاج ثابت بين الإغلاق والسقف المائل."],
        "Valance": ["Volan","Saçak","الشرّابة"],
        "Straight": ["Ravan","Düz","مستقيمة"],
        "Zigzag": ["Cik-cak","Zikzak","متعرجة"],
        "Wave": ["Talasast","Dalgalı","مموجة"],
        "No valance": ["Bez volana","Saçaksız","بدون شرّابة"],
        "Side closures and lighting do not apply to awnings.": ["Bočna zatvaranja i rasveta ne važe za tende.","Yan kapamalar ve aydınlatma tenteler için geçerli değildir.","الإغلاقات الجانبية والإضاءة لا تنطبق على المظلات."],
        "Tie rod": ["Zatega","Gergi çubuğu","قضيب شد"],
        "stainless steel": ["nerđajući čelik","paslanmaz çelik","ستانلس ستيل"],
        "wall anchor": ["zidni anker","duvar ankrajı","مثبّت جداري"],
        "Fixed wedge glazing": ["Fiksno trouglasto staklo","Sabit üçgen cam","زجاج ثابت مثلث"],
        "Wedge glazing": ["Trouglasto staklo","Üçgen cam","زجاج مثلث ثابت"],
        "8 mm tempered glass above the side closure": ["kaljeno staklo 8 mm iznad bočnog zatvaranja","yan kapamanın üstünde 8 mm temperli cam","زجاج مقسّى 8 مم فوق الإغلاق الجانبي"],
        "Cassette box": ["Kaseta","Kaset kutusu","علبة الكاسيت"],
        "full cassette": ["puna kaseta","tam kaset","كاسيت كامل"],
        "tubular motor": ["cevasti motor","tüp motor","محرك أنبوبي"],
        "Tubular motor": ["Cevasti motor","Tüp motor","محرك أنبوبي"],
        "Folding arms": ["Zglobne ruke","Mafsallı kollar","أذرع قابلة للطي"],
        "spring-loaded": ["sa oprugom","yaylı","بنابض"],
        "stainless cable": ["inoks sajla","paslanmaz halat","كابل ستانلس"],
        "Drop arms": ["Spuštajuće ruke","Düşer kollar","أذرع ساقطة"],
        "2 arms": ["2 ruke","2 kol","ذراعان"],
        "swing 0–170°": ["zakretanje 0–170°","0–170° hareket","حركة 0–170°"],
        "Acrylic fabric": ["Akrilno platno","Akrilik kumaş","قماش أكريليك"],
        "UV resistant": ["UV otporno","UV dayanımlı","مقاوم للأشعة فوق البنفسجية"],
        "Drop height": ["Visina spuštanja","Düşüş yüksekliği","ارتفاع الإسدال"],
        "Arms": ["Ruke","Kollar","الأذرع"],
        "SIDE VIEW": ["POGLED SA STRANE","YAN GÖRÜNÜŞ","منظر جانبي"],
        "Sections and legs": ["Segmenti i stubovi","Bölümler ve ayaklar","الأقسام والأرجل"],
        "Sections (rails)": ["Broj segmenata (šina)","Bölüm sayısı (ray)","عدد الأقسام (السكك)"],
        "Legs in the front row": ["Stubovi u prednjem redu","Ön sıradaki ayak sayısı","عدد الأرجل في الصف الأمامي"],
        "Automatic": ["Automatski","Otomatik","تلقائي"],
        "Total legs:": ["Ukupno stubova:","Toplam ayak:","مجموع الأرجل:"],
        "Legs": ["Stubovi","Ayaklar","الأرجل"],
        "Each section has its own rail and motor. Legs always stand under a rail; a wall-mounted pergola has the front row only, a freestanding one has a front and a back row.": ["Svaki segment ima svoju šinu i motor. Stubovi uvek stoje ispod šine; zidna pergola ima samo prednji red, a samostojeća prednji i zadnji red.","Her bölümün kendi rayı ve motoru vardır. Ayaklar her zaman bir rayın altında durur; duvara monte pergolada yalnızca ön sıra, bağımsız pergolada ön ve arka sıra bulunur.","لكل قسم سكته ومحركه. تقف الأرجل دائماً تحت سكة؛ البرجولا المثبتة على الجدار لها الصف الأمامي فقط، والقائمة بذاتها لها صف أمامي وخلفي."]
    };

    // Studio labels whose English text means something else elsewhere on the page.
    var BY_KEY = {
        side_back: ['Pozadi', 'Arka', 'الخلف'],
        off: ['Nema', 'Yok', 'لا يوجد']
    };

    function lookup(key) {
        var e = D[key];
        return e && e[COL] != null ? e[COL] : null;
    }

    function translate(text) {
        if (!text) return text;
        var core = text.replace(/\s+/g, ' ').trim();
        if (!core) return text;
        var out = lookup(core);
        if (out == null && core.indexOf(' · ') > -1) {
            var changed = false;
            out = core.split(' · ').map(function (part) {
                var t = lookup(part);
                if (t != null) { changed = true; return t; }
                return part;
            }).join(' · ');
            if (!changed) out = null;
        }
        if (out == null) return text;
        return text.match(/^\s*/)[0] + out + text.match(/\s*$/)[0];
    }

    function translatePage() {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: function (n) {
                var tag = n.parentNode && n.parentNode.nodeName;
                return tag === 'SCRIPT' || tag === 'STYLE' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
            }
        });
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (n) {
            var t = translate(n.nodeValue);
            if (t !== n.nodeValue) n.nodeValue = t;
        });
        ['aria-label', 'title', 'placeholder', 'alt'].forEach(function (attr) {
            document.querySelectorAll('[' + attr + ']').forEach(function (el) {
                var v = el.getAttribute(attr), t = translate(v);
                if (t !== v) el.setAttribute(attr, t);
            });
        });
    }

    function translateConfig() {
        document.querySelectorAll('[data-studio3d][data-config]').forEach(function (el) {
            try {
                var cfg = JSON.parse(el.getAttribute('data-config'));
                var labels = cfg.labels || {};
                Object.keys(labels).forEach(function (k) {
                    if (BY_KEY[k] && BY_KEY[k][COL] != null) labels[k] = BY_KEY[k][COL];
                    else if (typeof labels[k] === 'string') labels[k] = translate(labels[k]);
                });
                el.setAttribute('data-config', JSON.stringify(cfg));
            } catch (e) {}
        });
    }

    // Reload in the chosen language, keeping the current design. The quote link carries
    // the design's share URL (…?cfg=…) in its message, so it is taken from there.
    function switchTo(next) {
        try { localStorage.setItem('pergovista_lang', next); } catch (e) {}
        var cfg = null;
        try {
            var q = document.querySelector('[data-studio-quote]');
            var m = /[?&]cfg=([^\s&#]+)/.exec(new URL(q.href).searchParams.get('message') || '');
            if (m) cfg = m[1];
        } catch (e) {}
        location.href = location.pathname + '?lang=' + next + (cfg ? '&cfg=' + cfg : '');
    }

    function initSwitch() {
        document.querySelectorAll('[data-lang]').forEach(function (a) {
            var code = a.getAttribute('data-lang');
            if (code === lang) { a.classList.add('is-current'); a.setAttribute('aria-current', 'true'); }
            function go(e) { e.preventDefault(); if (code !== lang) switchTo(code); }
            a.addEventListener('click', go);
            a.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') go(e); });
        });
    }

    try { if (COL != null) { translateConfig(); translatePage(); } } catch (e) { console.warn('[i18n]', e); }
    initSwitch();
})();
