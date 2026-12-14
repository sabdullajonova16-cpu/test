const questions = [
  {
    "q": "1. \"Axborot tizimlari va raqamli texnologiyalar\" fani asosan nimani o‘rganadi?",
    "options": [
      "Audio fayllarni avtomatik tozalash, ovoz balandligini tenglashtirish va qayta ishlash.",
      "Brauzer va server o‘rtasida ma’lumot almashish qoidalarini belgilaydi; HTTPS shifrlashni ham ta’minlaydi.",
      "To‘g‘ri/noto‘g‘ri javoblar ball bilan baholanadi va natija hisoblanadi.",
      "Axborotni yig‘ish, saqlash, qayta ishlash, uzatish va undan foydalanishni o‘rganadi."
    ],
    "answer": 3
  },
  {
    "q": "2. Darslikka ko‘ra, raqamli texnologiyalar qanday ta'riflanadi?",
    "options": [
      "Kod yozmasdan oddiy veb-sayt yaratish.",
      "Axborotni raqamli shaklda yaratish, qayta ishlash, saqlash va uzatish texnologiyalari.",
      "Image-to-video yoki text-to-video kabi AI video yaratish funksiyalari.",
      "Assignment (Topshiriq)."
    ],
    "answer": 1
  },
  {
    "q": "3. AKT abbreviaturasi nimani bildiradi?",
    "options": [
      "Taqdimot mazmuni va dizaynini tez tayyorlash, vaqtni tejash.",
      "Prezi faqat oddiy ketma-ket slaydlardan iborat va zoom funksiyasi yo‘q, degan fikr noto‘g‘ri.",
      "Axborot-kommunikatsiya texnologiyalari.",
      "Wordwall’da mavjud bo‘lmagan shablon; variantlarsiz aniq nomni tanlab bo‘lmaydi."
    ],
    "answer": 2
  },
  {
    "q": "4. Axborot bilan ishlash bosqichlarining birinchisi qaysi?",
    "options": [
      "Stop-motion animatsiya.",
      "Muayyan fan yoki mavzu uchun mo‘ljallangan elektron materiallar va topshiriqlar majmuasi.",
      "Axborotni yig‘ish.",
      "Reja, matn, sarlavha va slaydlar mazmunini tayyorlashga yordam beradi."
    ],
    "answer": 2
  },
  {
    "q": "5. \"Umr bo‘yi ta'lim\" tamoyili ingliz tilida qanday ataladi?",
    "options": [
      "Slayd dizayni yoki elektron jadval formulalarini yaratish Auphonic funksiyasi emas.",
      "Lifelong Learning.",
      "SI o‘qituvchini to‘liq almashtiradi va inson nazoratiga ehtiyoj qolmaydi, degan fikr.",
      "AI asosidagi tasvir yaratish va tahrirlash modeli."
    ],
    "answer": 1
  },
  {
    "q": "6. Darslikda raqamli kompetentsiyaning nechta asosiy yo‘nalishi sanab o‘tilgan (texnik ko‘nikmalar, axborot savodxonligi, raqamli etika, raqamli xavfsizlik)?",
    "options": [
      "O‘qituvchi va o‘quvchilar uchun topshiriq berish, material ulashish, muloqot va baholash.",
      "Kompyuter resurslari va qurilmalarini boshqarish, dasturlar ishlashini ta’minlash.",
      "Interaktiv ta’lim materiallari, testlar, viktorinalar va mashqlar yaratish.",
      "4 ta: texnik ko‘nikmalar, axborot savodxonligi, raqamli etika va raqamli xavfsizlik."
    ],
    "answer": 3
  },
  {
    "q": "7. ChatGPT vositasini qaysi kompaniya ishlab chiqargan?",
    "options": [
      "Sun’iy neyronning dastlabki matematik modelini taklif qilishgan.",
      "Katta hajmdagi ma’lumotlarni umumlashtirish, guruhlash va tahlil qilish uchun.",
      "Khan Academy’ning AI asosidagi shaxsiylashtirilgan ta’lim yordamchisi.",
      "OpenAI."
    ],
    "answer": 3
  },
  {
    "q": "8. Microsoft Copilot asosan qaysi dasturlarga integratsiyalashgan holda ishlaydi?",
    "options": [
      "O‘z qiyofasi va ovozidan foydalanish uchun avatar/voice clone yaratish jarayonidan o‘tadi va kerakli rozilikni beradi.",
      "Katta ma’lumotlar, kuchli GPUlar va chuqur neyron tarmoqlar rivojlanishi bilan.",
      "MyTestEditor.",
      "Microsoft Word, Excel, PowerPoint, Outlook va Teams."
    ],
    "answer": 3
  },
  {
    "q": "9. Mobil ta'lim (m-learning) tendensiyasiga qaysi vositalar misol qilib ko‘rsatilgan?",
    "options": [
      "O‘qituvchi va o‘quvchilar uchun topshiriq berish, material ulashish, muloqot va baholash.",
      "Google Workspace tarkibiga kirmaydigan xizmat; aniq variantlar berilmagan.",
      "Smartfonlar, planshetlar va mobil ta’lim ilovalari.",
      "Masshtablanganda sifatini yo‘qotmaydigan vektor grafik format."
    ],
    "answer": 2
  },
  {
    "q": "10. Korpusga asoslangan yondashuv nimaga tayanadi?",
    "options": [
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi.",
      "Fayl hajmini kamaytirish uchun audio ma’lumotni ixchamlashtirish.",
      "Katta hajmdagi elektron matnlar korpusi va real til ma’lumotlariga.",
      "Raqamli doska/pinboardda g‘oya, matn, rasm, havola va fayllarni ulashish."
    ],
    "answer": 2
  },
  {
    "q": "11. Masofaviy ta'lim platformalari (LMS) guruhiga qaysi vositalar misol bo‘ladi?",
    "options": [
      "Slaydli taqdimotlar yaratish va ulashish.",
      "Ular bir xil kompaniya tomonidan yaratilgan yoki bir xil dastur, degan fikr noto‘g‘ri.",
      "Moodle, Blackboard, Canvas va Google Classroom.",
      "Microsoft Word, Google Docs va LibreOffice Writer."
    ],
    "answer": 2
  },
  {
    "q": "12. Elektron kutubxona va resurslar guruhiga qaysi manbalar misol qilib keltirilgan?",
    "options": [
      "Noto‘g‘ri javobdan keyin izoh yoki qayta urinishga yo‘naltiruvchi tarmoqlanish.",
      "Elektron kutubxonalar, Google Scholar va boshqa raqamli axborot manbalari.",
      "Anagram.",
      "Uzun videolardan qisqa, ijtimoiy tarmoqqa mos lavhalar ajratish."
    ],
    "answer": 1
  },
  {
    "q": "13. Darslikda elektron hujjat aylanishi funksiyasi bilan bog‘liq holda qaysi tizim tilga olingan?",
    "options": [
      "Bir sayt buzilsa, shu parol ishlatilgan boshqa hisoblar ham xavf ostida qoladi.",
      "Uchrashuvda qatnashish yoki yozuv/transkript va xulosa olishni avtomatlashtirishi mumkin.",
      "Anthropic kompaniyasining sun’iy intellektli chatbotidir.",
      "Elektron hujjat aylanishi tizimi (EDMS)."
    ],
    "answer": 3
  },
  {
    "q": "14. Fanning asosiy vazifalari qatorida qaysi tushunchalar singdirish ko‘zda tutilgan?",
    "options": [
      "Modulni tanlash → savol va javoblarni kiritish → sozlash → mashqni yaratish/saqlash → HTML sifatida eksport qilish.",
      "Raqamli savodxonlik, axborot bilan ishlash, texnik ko‘nikmalar, raqamli etika va xavfsizlik.",
      "Sonlar yig‘indisini hisoblaydi.",
      "Kontentga qarab dizayn va slayd joylashuvini avtomatik tartibga solishi."
    ],
    "answer": 1
  },
  {
    "q": "16. Darslikdagi axborot bilan ishlash bosqichlarining to‘g‘ri ketma-ketligi qaysi?",
    "options": [
      "Notijorat ta’lim tashkiloti.",
      "Yig‘ish → saqlash → qayta ishlash → uzatish → foydalanish.",
      "Audio fayllarni avtomatik tozalash, ovoz balandligini tenglashtirish va qayta ishlash.",
      "Shoshiltirish, qo‘rqitish, sovrin va’da qilish yoki shubhali havola yuborish."
    ],
    "answer": 1
  },
  {
    "q": "17. Raqamli kompetentsiya texnik ko‘nikmalardan farqli o‘laroq, yana nimani o‘z ichiga oladi?",
    "options": [
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish.",
      "Tanqidiy fikrlash, axborotni baholash, raqamli etika va xavfsizlikni.",
      "Katta ma’lumotlar, kuchli GPUlar va chuqur neyron tarmoqlar rivojlanishi bilan.",
      "Harakatlanuvchi grafik elementlar va animatsion dizayn."
    ],
    "answer": 1
  },
  {
    "q": "18. Quyidagilardan qaysi biri SI natijalaridan mas'uliyatli foydalanish tamoyiliga TO‘G‘RI KELMAYDI?",
    "options": [
      "Tayyor videoni kerakli format, sifat va o‘lchamda fayl qilib chiqarish.",
      "Bir nechta javob tanlanadigan (multiple selection) savol turida.",
      "SI natijalarini tekshirmasdan to‘liq haqiqat sifatida qabul qilish.",
      "Ochiq kodli va erkin tarqatiladigan operatsion tizim."
    ],
    "answer": 2
  },
  {
    "q": "19. Moslashtirilgan ta'lim (adaptive learning) darslikda qanday ta'riflangan?",
    "options": [
      "Kompyuterning ma’lumotlardan o‘rganib, tajriba asosida natija chiqarish qobiliyati.",
      "Mavzu yoki matndan test savollari va javob variantlarini tez yaratish.",
      "Ta’lim mazmuni va tezligini o‘quvchining bilim darajasi hamda ehtiyojlariga moslashtirish. Axborot tizimlari va raqamli texnologiyalar 2",
      "Shaxsiylashtirilgan tavsiyalar, avtomatik baholash va chatbot yordami."
    ],
    "answer": 2
  },
  {
    "q": "20. Dasturiy ta'minot (Software) tushunchasi qanday ta'riflanadi?",
    "options": [
      "Kompyuterda bajariladigan dasturlar va buyruqlar majmuasi.",
      "Murakkab formatlash, jadval, rasm va sahifa dizayni kabi imkoniyatlar; aniq variant savol variantlariga bog‘liq.",
      "Onlayn so‘rovnoma, test va ma’lumot yig‘ish shakllarini yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 11",
      "Savollar va javoblarning to‘g‘riligi, aniqligi hamda mosligini tekshirish."
    ],
    "answer": 0
  },
  {
    "q": "21. Tizimli dasturiy ta'minot (System Software) qanday ta'riflanadi?",
    "options": [
      "Text-to-video; masalan, Runway.",
      "Kompyuter qurilmalarini boshqaradigan va amaliy dasturlar ishlashini ta’minlaydigan dasturlar.",
      "Homework rejimida o‘quvchilar belgilangan muddat ichida mustaqil va o‘z vaqtida bajaradi; Live bir vaqtda o‘tkaziladi.",
      "Fayl hajmini kamaytirish uchun audio ma’lumotni ixchamlashtirish."
    ],
    "answer": 1
  },
  {
    "q": "22. Operatsion tizim (OT/OS) qanday ta'riflanadi?",
    "options": [
      "Kompyuterda bajariladigan dasturlar va buyruqlar majmuasi.",
      "Axborotni yig‘ish.",
      "Apple mobil qurilmalari uchun ishlab chiqilgan operatsion tizim.",
      "Kompyuter resurslarini boshqaruvchi va foydalanuvchi bilan kompyuter o‘rtasidagi aloqani ta’minlovchi dastur."
    ],
    "answer": 3
  },
  {
    "q": "23. Windows operatsion tizimini qaysi kompaniya ishlab chiqargan?",
    "options": [
      "Microsoft.",
      "Bu vositalarning barchasi bir xil vazifani bajaradi, degan fikr noto‘g‘ri; ularning vazifalari farq qiladi.",
      "Ma’lumotlarni alifbo, sana yoki son bo‘yicha tartiblash.",
      "Oynalar, belgilar, menyular va tugmalar orqali boshqarish interfeysi."
    ],
    "answer": 0
  },
  {
    "q": "24. Mobil OT qanday qurilmalarni boshqarish uchun mo‘ljallangan?",
    "options": [
      "Hisob xavfsizligini sezilarli kuchaytiradi; parol oshkor bo‘lsa ham ikkinchi himoya qatlami qoladi.",
      "Slaydli taqdimot yaratish va hamkorlikda tahrirlash.",
      "Kontentga qarab dizayn va slayd joylashuvini avtomatik tartibga solishi.",
      "Smartfon, planshet va boshqa mobil qurilmalarni boshqarish uchun."
    ],
    "answer": 3
  },
  {
    "q": "25. iOS operatsion tizimi haqida qaysi fikr to‘g‘ri?",
    "options": [
      "Matnni kattalashtirish, ekran o‘quvchi, klaviatura orqali boshqarish va rang kontrastini ta’minlash.",
      "Tayyor shablonlar yordamida video, animatsiya, logo va grafik materiallar yaratish.",
      "Reja, matn, sarlavha va slaydlar mazmunini tayyorlashga yordam beradi.",
      "Apple mobil qurilmalari uchun ishlab chiqilgan operatsion tizim."
    ],
    "answer": 3
  },
  {
    "q": "26. Multimediyali taqdimot qanday ta'riflanadi?",
    "options": [
      "Axborotni raqamli shaklda yaratish, qayta ishlash, saqlash va uzatish texnologiyalari.",
      "Matn, rasm, audio, video va animatsiyalar birlashtirilgan taqdimot.",
      "Stop-motion animatsiya.",
      "Interaktiv ta’lim mashqlarini yaratish va ulashish platformasi."
    ],
    "answer": 1
  },
  {
    "q": "27. Darslikka ko‘ra, Android global mobil OT bozorining taxminan qancha qismini egallaydi?",
    "options": [
      "O‘qituvchi va o‘quvchilar uchun topshiriq berish, material ulashish, muloqot va baholash.",
      "Moslashtirish, juftliklarni topish mashqlari.",
      "A1 va B1 kataklaridagi qiymatlarni qo‘shadi.",
      "Taxminan 70% (darslikdagi ko‘rsatkich bo‘yicha)."
    ],
    "answer": 3
  },
  {
    "q": "28. Microsoft Word dasturi asosan qaysi turdagi vazifalarni bajarish uchun mo‘ljallangan?",
    "options": [
      "Matnli hujjatlarni yaratish, tahrirlash va formatlash.",
      "Sinfni boshqarish, o‘quvchilarni qo‘shish va ularning natijalarini kuzatish.",
      "Nutqni avtomatik ravishda yozma matnga aylantiradi.",
      "Kompyuterga asoslangan elektron ta’lim (Computer-Based Training)."
    ],
    "answer": 0
  },
  {
    "q": "29. Quyidagilardan qaysi biri amaliy dasturiy ta'minotga misol bo‘ladi?",
    "options": [
      "Microsoft Word, Excel va PowerPoint kabi amaliy dasturlar.",
      "Mazmuni, javoblari, tili va texnik ishlashini tekshirish.",
      "ML — mashinaviy o‘rganishning keng sohasi; DL — ko‘p qatlamli neyron tarmoqlariga asoslangan turi.",
      "Multimedia konteyner formati; video, audio va subtitrlarni saqlaydi."
    ],
    "answer": 0
  },
  {
    "q": "30. Xizmat ko‘rsatuvchi (utilita) dasturlarning asosiy vazifasi nimadan iborat?",
    "options": [
      "15 GB bepul bulutli xotira (Google hisobida, Drive, Gmail va Photos bilan umumiy).",
      "JQuiz, JCloze, JCross, JMatch, JMix va Masherdan boshqa modul.",
      "Havola orqali o‘quvchilar, hamkasblar va boshqa foydalanuvchilar bilan.",
      "Tizimni tekshirish, tozalash, himoyalash va optimallashtirish."
    ],
    "answer": 3
  },
  {
    "q": "31. Slidesgo (AI Presentation Maker) vositasi nima uchun ishlatiladi?",
    "options": [
      "Sun’iy intellekt yordamida taqdimot yaratish.",
      "Gmail, Docs, Sheets, Slides, Drive va boshqa Google Workspace xizmatlari.",
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi.",
      "Taqdimot mazmuni va dizaynini tez tayyorlash, vaqtni tejash."
    ],
    "answer": 0
  },
  {
    "q": "32. Claude (claude.ai) qanday turdagi vosita hisoblanadi?",
    "options": [
      "Uch o‘lchamli (3D) modellashtirish, animatsiya va renderlash dasturi.",
      "Header (sarlavha) qismi.",
      "Self-attention mexanizmi orqali matndagi so‘zlar o‘rtasidagi bog‘liqlikni aniqlashi.",
      "Anthropic kompaniyasining sun’iy intellektli chatbotidir."
    ],
    "answer": 3
  },
  {
    "q": "33. Gamma.app'da taqdimotni tez yaratishning qaysi uchta usuli keltirilgan?",
    "options": [
      "Google Workspace for Education ekotizimining.",
      "Matndan, hujjatdan yoki tayyor reja/konturdan taqdimot yaratish.",
      "Muhokama faolligi, mavzular va talabalar ishtirokini tahlil qilishga.",
      "IBM Deep Blue shaxmat dasturi jahon chempioni Garri Kasparovni mag‘lub etdi."
    ],
    "answer": 1
  },
  {
    "q": "34. Taqdimot yaratish evolyutsiyasida 6-avlod (Agentik AI) qanday tasvirlangan?",
    "options": [
      "Vazifalarni mustaqil rejalashtirib, bajaradigan va taqdimot yaratishda yordam beradigan agentik SI.",
      "Video yaratish, tahrirlash va jamoaviy video kommunikatsiya.",
      "Nuqta, chiziq, egri chiziq, geometrik shakl va konturlar.",
      "Multimedia va interaktiv elementlar, audio-video hamda animatsiyalarni o‘z ichiga olishi."
    ],
    "answer": 0
  },
  {
    "q": "35. Zamonaviy ofis dasturlari to‘plamiga kiruvchi dasturlar qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "options": [
      "Ular bir xil kompaniya tomonidan yaratilgan yoki bir xil dastur, degan fikr noto‘g‘ri.",
      "Onlayn so‘rovnoma, test va ma’lumot yig‘ish shakllarini yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 11",
      "Microsoft Word, Excel va PowerPoint.",
      "Sonlarning o‘rtacha arifmetik qiymatini hisoblaydi."
    ],
    "answer": 2
  },
  {
    "q": "36. Operatsion tizimning grafik foydalanuvchi interfeysi (GUI) nimani anglatadi?",
    "options": [
      "Oynalar, belgilar, menyular va tugmalar orqali boshqarish interfeysi.",
      "Audio yozuvni kesish, birlashtirish, tozalash, ovoz balandligini sozlash va effekt qo‘llash.",
      "SI o‘qituvchini to‘liq almashtiradi va inson nazoratiga ehtiyoj qolmaydi, degan fikr.",
      "Hujjatning bir xil ko‘rinishini ta’minlaydi va formatlashni tezlashtiradi."
    ],
    "answer": 0
  },
  {
    "q": "37. Microsoft Copilot taqdimot tayyorlash jarayonida foydalanuvchiga qanday yordam beradi?",
    "options": [
      "Self-attention mexanizmi orqali matndagi so‘zlar o‘rtasidagi bog‘liqlikni aniqlashi.",
      "Matn asosida slaydlar yaratish, mazmunni tartiblash va dizayn taklif qilish.",
      "JQuiz, JCloze, JCross, JMatch, JMix va Masherdan boshqa modul.",
      "Matnli hujjatlarni yaratish, tahrirlash va formatlash."
    ],
    "answer": 1
  },
  {
    "q": "38. \"Matn muharriri\" tushunchasiga eng to‘g‘ri ta'rif qaysi?",
    "options": [
      "MyTestStudent.",
      "Matndan avtomatik test savollari va viktorinalar yaratish.",
      "SI yordamida virtual boshlovchi yoki avatar ishtirokidagi video yaratish. Axborot tizimlari va raqamli texnologiyalar 6",
      "Matnni kiritish, tahrirlash va saqlash uchun mo‘ljallangan dastur."
    ],
    "answer": 3
  },
  {
    "q": "39. Matn protsessorlariga qanday dasturlar misol bo‘ladi? Axborot tizimlari va raqamli texnologiyalar 3",
    "options": [
      "ChatGPT, Google Gemini, Claude va Llama.",
      "Microsoft Word, Google Docs va LibreOffice Writer.",
      "Google Workspace tarkibiga kiradi.",
      "Matn yoki mavzudan avtomatik mashq va savollar yaratib, tayyorlash vaqtini qisqartiradi."
    ],
    "answer": 1
  },
  {
    "q": "40. Giperhavola (hyperlink) tushunchasining ta'rifi qaysi?",
    "options": [
      "Boshqa sahifa, hujjat yoki resursga olib boruvchi elektron havola.",
      "Smartfon, planshet va boshqa mobil qurilmalarni boshqarish uchun.",
      "MyTest — kompyuterga o‘rnatiladigan test tizimi; LearningApps — onlayn interaktiv mashqlar platformasi.",
      "Turli qurilma va brauzerlarda to‘g‘ri ishlashi, tez yuklanishi va xavfsiz bo‘lishi."
    ],
    "answer": 0
  },
  {
    "q": "41. Elektron jadval (spreadsheet) tushunchasining ta'rifi qaysi?",
    "options": [
      "Masshtablanganda sifatini yo‘qotmaydigan vektor grafik format.",
      "Oddiy test, trening, imtihon va tarmoq orqali test o‘tkazish rejimlari.",
      "Ma’lumotlarni satr va ustunlarda saqlash, hisoblash va tahlil qilishga mo‘ljallangan elektron hujjat.",
      "Turli qurilma va brauzerlarda to‘g‘ri ishlashi, tez yuklanishi va xavfsiz bo‘lishi."
    ],
    "answer": 2
  },
  {
    "q": "42. Elektron jadvalda =A1+B1 formulasi nimani bildiradi?",
    "options": [
      "A1 va B1 kataklaridagi qiymatlarni qo‘shadi.",
      "Prezi faqat oddiy ketma-ket slaydlardan iborat va zoom funksiyasi yo‘q, degan fikr noto‘g‘ri.",
      "O‘yinlashtirilgan testlar, jonli musobaqa va tezkor fikr-mulohaza.",
      "Fotosuratlar va murakkab rang o‘tishlariga ega tasvirlar uchun."
    ],
    "answer": 0
  },
  {
    "q": "43. SUM funksiyasi nima uchun ishlatiladi?",
    "options": [
      "Google kompaniyasining generativ SI modeli va yordamchisi.",
      "Sonlar yig‘indisini hisoblaydi.",
      "Bulutda ishlash, real vaqt rejimida hamkorlik va avtomatik saqlash.",
      "Veb-sahifaning tuzilishi va mazmunini belgilaydi."
    ],
    "answer": 1
  },
  {
    "q": "44. Diagramma nima maqsadda ishlatiladi?",
    "options": [
      "Ma’lumotlarni grafik shaklda ko‘rsatish va taqqoslash uchun.",
      "Turli daraja va mavzuga mos mashqlarni tez va moslashuvchan yaratish.",
      "Donald Hebb.",
      "Katta vizual maydon bo‘ylab yaqinlashtirish va uzoqlashtirish (zoom) orqali hikoya qilish."
    ],
    "answer": 0
  },
  {
    "q": "45. Matn yaratish jarayonining to‘g‘ri bosqichlar ketma-ketligi qaysi?",
    "options": [
      "Rejalashtirish → yozish → tahrirlash → formatlash → tekshirish → saqlash.",
      "Katta hajmdagi elektron matnlar korpusi va real til ma’lumotlariga.",
      "Murakkab formatlash, jadval, rasm va sahifa dizayni kabi imkoniyatlar; aniq variant savol variantlariga bog‘liq.",
      "Bu vositalarning barchasi bir xil vazifani bajaradi, degan fikr noto‘g‘ri; ularning vazifalari farq qiladi."
    ],
    "answer": 0
  },
  {
    "q": "46. Find and Replace (Qidirish va almashtirish) funksiyasining asosiy foydasi nimada?",
    "options": [
      "Homework rejimida o‘quvchilar belgilangan muddat ichida mustaqil va o‘z vaqtida bajaradi; Live bir vaqtda o‘tkaziladi.",
      "Tarmoq orqali testlarni tarqatish, topshirish va natijalarni yig‘ish.",
      "Kerakli so‘z yoki iborani topib, boshqasi bilan almashtirish.",
      "O‘quvchi topshiriqni o‘z vaqtida va mustaqil bajaradi; o‘qituvchi natijani kuzatadi."
    ],
    "answer": 2
  },
  {
    "q": "47. Styles (uslublar)dan foydalanishning afzalliklaridan biri nima?",
    "options": [
      "Text-to-video; masalan, Runway.",
      "Fayl hajmini kamaytirish uchun audio ma’lumotni ixchamlashtirish.",
      "Hujjatning bir xil ko‘rinishini ta’minlaydi va formatlashni tezlashtiradi.",
      "Internet xavfsizligi va raqamli fuqarolikni o‘yin orqali o‘rgatuvchi interaktiv platforma."
    ],
    "answer": 2
  },
  {
    "q": "48. Elektron jadvalda absolyut murojaat (masalan, $A$1) qanday xususiyatga ega?",
    "options": [
      "Nutqni matnga avtomatik aylantirish (transkripsiya).",
      "LearningApps faqat oflayn ishlaydi va interaktiv mashqlarni ulashib bo‘lmaydi, degan fikr noto‘g‘ri.",
      "Internet orqali veb-sayt va veb-ilovalarni yaratish hamda ishlatish texnologiyalari.",
      "Formula ko‘chirilganda katak manzili o‘zgarmaydi."
    ],
    "answer": 3
  },
  {
    "q": "49. AVERAGE funksiyasi nimani hisoblaydi?",
    "options": [
      "Taqdimotni tezroq, samaraliroq va sifatliroq yaratish.",
      "Frames Per Second — bir soniyada ko‘rsatiladigan kadrlar soni.",
      "Anthropic kompaniyasining sun’iy intellektli chatbotidir.",
      "Sonlarning o‘rtacha arifmetik qiymatini hisoblaydi."
    ],
    "answer": 3
  },
  {
    "q": "50. Pivot Table (yig‘ma jadval) qanday maqsadda ishlatiladi?",
    "options": [
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "Inson aqliga xos vazifalarni bajarishga qodir kompyuter tizimlari va texnologiyalari.",
      "Ular bir xil kompaniya tomonidan yaratilgan yoki bir xil dastur, degan fikr noto‘g‘ri.",
      "Katta hajmdagi ma’lumotlarni umumlashtirish, guruhlash va tahlil qilish uchun."
    ],
    "answer": 3
  },
  {
    "q": "51. Google Docs ichidagi AI (Gemini) qanday imkoniyatlarni taqdim etadi?",
    "options": [
      "Brauzer va server o‘rtasida ma’lumot almashish qoidalarini belgilaydi; HTTPS shifrlashni ham ta’minlaydi.",
      "Matnni tabiiy ovozga aylantirish, ya’ni ovozli sharh yaratish.",
      "Matn yozish, tahrirlash, xulosa chiqarish, tarjima qilish va mazmunni yaxshilash.",
      "Taymer, soat, tasodifiy ism tanlash, trafik chirog‘i, shovqin o‘lchagich va ko‘rsatmalar."
    ],
    "answer": 2
  },
  {
    "q": "52. Darslikdagi taqqoslashga ko‘ra, quyidagi imkoniyatlardan qaysi biri oddiy matn muharririda odatda MAVJUD EMAS?",
    "options": [
      "Gmail, Docs, Sheets, Slides, Drive va boshqa Google Workspace xizmatlari.",
      "Nutqni matnga avtomatik aylantirish (transkripsiya).",
      "Murakkab formatlash, jadval, rasm va sahifa dizayni kabi imkoniyatlar; aniq variant savol variantlariga bog‘liq.",
      "Kompyuterga asoslangan elektron ta’lim (Computer-Based Training)."
    ],
    "answer": 2
  },
  {
    "q": "53. AI yordamida matn tahrirlashning cheklovlariga oid fikrlardan qaysi biri TO‘G‘RI EMAS?",
    "options": [
      "Ma’lumotlarni satr va ustunlarda saqlash, hisoblash va tahlil qilishga mo‘ljallangan elektron hujjat.",
      "Yig‘ish → saqlash → qayta ishlash → uzatish → foydalanish.",
      "Slaydli taqdimotlar yaratish.",
      "SI har doim xatosiz ishlaydi va natijalarni tekshirish shart emas, degan fikr noto‘g‘ri."
    ],
    "answer": 3
  },
  {
    "q": "54. Matn muharririda belgilangan yoki raqamlangan ro‘yxatdan foydalanish nima beradi?",
    "options": [
      "Lighthill hisoboti.",
      "Ma’lumotlarni tartibli va tushunarli ro‘yxat shaklida ko‘rsatadi.",
      "Ta’lim uchun ijtimoiy tarmoq va LMSga o‘xshash platforma sifatida tanilgan.",
      "ChatGPT, Google Gemini, Claude va Llama."
    ],
    "answer": 1
  },
  {
    "q": "55. Elektron jadvalda ma'lumotlarni saralash (Sort) amali nima uchun bajariladi?",
    "options": [
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "IBM Deep Blue shaxmat dasturi jahon chempioni Garri Kasparovni mag‘lub etdi.",
      "Mualliflik huquqi, aloqa, manzil, qo‘shimcha havolalar va pastki navigatsiya.",
      "Ma’lumotlarni alifbo, sana yoki son bo‘yicha tartiblash."
    ],
    "answer": 3
  },
  {
    "q": "56. Sun'iy intellekt (SI) tushunchasiga eng to‘g‘ri ta'rifni tanlang.",
    "options": [
      "Tabiiy tilni qayta ishlash, mashinaviy tarjima va matn yaratishda.",
      "Mavzu yoki matnni kiritib, AI taklif qilgan savollarni tahrirlash orqali.",
      "Inson aqliga xos vazifalarni bajarishga qodir kompyuter tizimlari va texnologiyalari.",
      "Mazmunning aniqligi, mualliflik huquqi, shaffoflik va yoshga moslikni tekshirish."
    ],
    "answer": 2
  },
  {
    "q": "57. Machine Learning (mashinaviy o‘rganish) tushunchasi nimani anglatadi?",
    "options": [
      "Assignment (Topshiriq).",
      "Kompyuterning ma’lumotlardan o‘rganib, tajriba asosida natija chiqarish qobiliyati.",
      "Ikkalasi ham jamoaviy hamkorlik, g‘oyalarni yig‘ish va vizual tarzda ulashishga xizmat qiladi.",
      "Mavzu yoki matnni kiritib, AI taklif qilgan savollarni tahrirlash orqali."
    ],
    "answer": 1
  },
  {
    "q": "58. Tabiiy tilni qayta ishlash (NLP) sun'iy intellektning qaysi sohasi hisoblanadi?",
    "options": [
      "Ovoz tebranishlarini raqamli ko‘rinishda ifodalovchi ma’lumot.",
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi.",
      "Google Workspace for Education ekotizimining.",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi."
    ],
    "answer": 3
  },
  {
    "q": "59. \"Artificial Intelligence\" (sun'iy intellekt) atamasi ilmiy yo‘nalish nomi sifatida qaysi yilda keng tanilgan?",
    "options": [
      "Kompyuterda test yaratish, o‘tkazish va natijalarni baholash.",
      "Katta ma’lumotlar, kuchli GPUlar va chuqur neyron tarmoqlar rivojlanishi bilan.",
      "1956-yil.",
      "Lighthill hisoboti."
    ],
    "answer": 2
  },
  {
    "q": "60. 1950-yilda \"Computing Machinery and Intelligence\" maqolasini yozib, mashinaning intellektual xatti-harakatini baholash masalasini ko‘targan olim kim?",
    "options": [
      "Nutqni matnga avtomatik aylantirish (transkripsiya).",
      "Alan Turing. Axborot tizimlari va raqamli texnologiyalar 4",
      "Multimedia va interaktiv elementlar, audio-video hamda animatsiyalarni o‘z ichiga olishi.",
      "Tayyor shablonlar yordamida video, animatsiya, logo va grafik materiallar yaratish."
    ],
    "answer": 1
  },
  {
    "q": "61. 1949-yilda \"The Organization of Behavior\" kitobida \"birgalikda faollashgan neyronlar o‘rtasidagi bog‘lanish mustahkamlanadi\" degan g‘oyani ilgari surgan olim kim?",
    "options": [
      "Donald Hebb.",
      "Bolalar va o‘smirlarga.",
      "Matn yaratish, tahlil qilish, xulosa chiqarish va ish jarayonlarini tezlashtirishga yordam beradi.",
      "Google Workspace asosan bulutli va brauzerda hamkorlikka yo‘naltirilgan."
    ],
    "answer": 0
  },
  {
    "q": "62. Britaniyada 1973-yilda e'lon qilingan va SI loyihalariga mablag‘ ajratishning keskin qisqarishiga olib kelgan mashhur tanqidiy hisobot qaysi?",
    "options": [
      "Mobil qurilmalar, internet oqimi va raqamli media xizmatlarida.",
      "Katak manzilini formulani ko‘chirishda o‘zgarmas saqlash (absolyut murojaat).",
      "Audio fayllarni avtomatik tozalash, ovoz balandligini tenglashtirish va qayta ishlash.",
      "Lighthill hisoboti."
    ],
    "answer": 3
  },
  {
    "q": "64. Chuqur o‘rganish (Deep Learning) qanday xususiyati bilan mashinaviy o‘rganishning boshqa usullaridan ajralib turadi?",
    "options": [
      "Ta’lim olishga xizmat qiluvchi elektron shakldagi raqamli material.",
      "Ko‘p qatlamli sun’iy neyron tarmoqlaridan foydalanishi.",
      "AI yaratgan savollarni tekshirmasdan darhol baholashga qo‘yish to‘g‘ri emas.",
      "Tasvir yoki videoning eni va bo‘yi nisbati."
    ],
    "answer": 1
  },
  {
    "q": "65. Dartmouth seminarining (1956) tashabbuskorlari orasida qaysi olim bor?",
    "options": [
      "Turli qurilma va brauzerlarda to‘g‘ri ishlashi, tez yuklanishi va xavfsiz bo‘lishi.",
      "Noto‘g‘ri javobdan keyin izoh yoki qayta urinishga yo‘naltiruvchi tarmoqlanish.",
      "John McCarthy.",
      "Tayyor javobni berish o‘rniga savollar berib, o‘quvchini fikrlashga yo‘naltiruvchi murabbiy uslubida."
    ],
    "answer": 2
  },
  {
    "q": "66. Sun'iy intellekt tarixida \"AI qishi\" (AI winter) atamasi nimani anglatadi?",
    "options": [
      "Animatsiyani qo‘llab-quvvatlaydigan, odatda 256 ranggacha saqlaydigan format.",
      "O‘qituvchilar va ta’lim sohasi mutaxassislari.",
      "Sun’iy intellektga qiziqish va moliyalashtirish kamaygan davr.",
      "Bilimni mustahkamlash va tushunchalar o‘rtasidagi bog‘lanishni o‘rganish."
    ],
    "answer": 2
  },
  {
    "q": "67. 1997-yilda IBM kompaniyasining Deep Blue dasturi qanday tarixiy yutuqqa erishdi?",
    "options": [
      "Raqamli qurilma va internetdan xavfsiz, mas’uliyatli va sog‘lom foydalanish odatlari.",
      "Tarmoq orqali MyTestServerga yuboriladi va o‘qituvchi natijalarni ko‘radi.",
      "IBM Deep Blue shaxmat dasturi jahon chempioni Garri Kasparovni mag‘lub etdi.",
      "Kompyuterga asoslangan elektron ta’lim (Computer-Based Training)."
    ],
    "answer": 2
  },
  {
    "q": "68. 2010-yillardagi Deep Learning (chuqur o‘rganish) inqilobi nima bilan bog‘liq edi?",
    "options": [
      "Hujjatning bir xil ko‘rinishini ta’minlaydi va formatlashni tezlashtiradi.",
      "Til o‘rgatish uchun interaktiv mashqlar va testlar yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 7",
      "Katta ma’lumotlar, kuchli GPUlar va chuqur neyron tarmoqlar rivojlanishi bilan.",
      "Matndan, hujjatdan yoki tayyor reja/konturdan taqdimot yaratish."
    ],
    "answer": 2
  },
  {
    "q": "69. 2017-yilda \"Attention Is All You Need\" maqolasi orqali qaysi arxitektura ilmiy jamoatchilikka taqdim etildi?",
    "options": [
      "Transformer arxitekturasi.",
      "Bolalar va o‘smirlarga.",
      "Axborotni yig‘ish, saqlash, qayta ishlash, uzatish va undan foydalanishni o‘rganadi.",
      "O‘quvchi topshiriqni o‘z vaqtida va mustaqil bajaradi; o‘qituvchi natijani kuzatadi."
    ],
    "answer": 0
  },
  {
    "q": "70. 2020-yillardagi katta til modellari va generativ SI davri tarjima sohasida qaysi imkoniyatlarni kengaytirdi?",
    "options": [
      "15 GB bepul bulutli xotira (Google hisobida, Drive, Gmail va Photos bilan umumiy).",
      "Avtomatik tarjima, matn yaratish, tahrirlash va kontekstni tushunish imkoniyatlarini.",
      "O‘quv maqsadi va auditoriya ehtiyojlarini aniqlash.",
      "Matn, rasm, audio, video va animatsiyalar birlashtirilgan taqdimot."
    ],
    "answer": 1
  },
  {
    "q": "71. Mashinaviy o‘rganish (ML) va chuqur o‘rganish (DL) o‘rtasidagi asosiy farq nimada?",
    "options": [
      "Transkripsiyani tinglab, imlo, ism, termin va xatolarini qo‘lda tekshirish.",
      "Grammatika, lug‘at, talaffuz, tarjima, yozish va suhbatlashish ko‘nikmalarini rivojlantirishga.",
      "Onlayn so‘rovnoma, test va ma’lumot yig‘ish shakllarini yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 11",
      "ML — mashinaviy o‘rganishning keng sohasi; DL — ko‘p qatlamli neyron tarmoqlariga asoslangan turi."
    ],
    "answer": 3
  },
  {
    "q": "73. Sun'iy intellekt tarixidagi quyidagi voqealarning to‘g‘ri xronologik ketma-ketligini aniqlang.",
    "options": [
      "Raqamli doska/pinboardda g‘oya, matn, rasm, havola va fayllarni ulashish.",
      "Kompyuter yordamida tasvirlarni yaratish, tahrirlash va qayta ishlash sohasi.",
      "Bilimni mustahkamlash va tushunchalar o‘rtasidagi bog‘lanishni o‘rganish.",
      "1943 — sun’iy neyron modeli; 1950 — Turing maqolasi; 1956 — Dartmouth konferensiyasi; 1997 — Deep Blue; 2017 — Transformer."
    ],
    "answer": 3
  },
  {
    "q": "74. Sun'iy neyronning matematik modeli qaysi elementlardan tashkil topadi?",
    "options": [
      "Fayllarni saqlash, boshqarish va Workspace ilovalari bilan ulashish markazi.",
      "Kiruvchi ma’lumotlar, og‘irliklar, bias va aktivatsiya funksiyasi.",
      "Tayyor shablonlar, qulay grafik dizayn vositalari va hamkorlik imkoniyatlari bilan.",
      "Ta’lim olishga xizmat qiluvchi elektron shakldagi raqamli material."
    ],
    "answer": 1
  },
  {
    "q": "75. 1943-yilda sun'iy neyronning dastlabki soddalashtirilgan modelini kimlar tasvirlab bergan?",
    "options": [
      "Warren McCulloch va Walter Pitts.",
      "Kerakli so‘z yoki iborani topib, boshqasi bilan almashtirish.",
      "Jamoalar uchun mavzular bo‘yicha suhbat, fayl almashish va hamkorlik maydoni.",
      "Matn asosida slaydlar yaratish, mazmunni tartiblash va dizayn taklif qilish."
    ],
    "answer": 0
  },
  {
    "q": "76. Sun'iy neyronning matematik formulasida \"b\" harfi nimani bildiradi?",
    "options": [
      "Google Workspace asosan bulutli va brauzerda hamkorlikka yo‘naltirilgan.",
      "Bolalar va o‘smirlarga.",
      "Animatsiyani qo‘llab-quvvatlaydigan, odatda 256 ranggacha saqlaydigan format.",
      "Bias — qo‘shimcha siljish qiymati."
    ],
    "answer": 3
  },
  {
    "q": "77. 1958-yilda Frank Rosenblatt qaysi modelni taqdim etdi? Axborot tizimlari va raqamli texnologiyalar 5",
    "options": [
      "Perceptron modeli.",
      "Kompyuterga asoslangan elektron ta’lim (Computer-Based Training).",
      "Nutq ovozini tozalab, shovqinni kamaytirish va ovozni studiya sifatiga yaqinlashtirish.",
      "Brauzer orqali internet yoki tarmoqda ishlaydigan dasturiy tizim."
    ],
    "answer": 0
  },
  {
    "q": "78. Tokenizatsiya nima?",
    "options": [
      "Lighthill hisoboti.",
      "Matnni tokenlar, ya’ni kichik birliklarga ajratish jarayoni.",
      "O‘qituvchi va o‘quvchilar uchun topshiriq berish, material ulashish, muloqot va baholash.",
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar."
    ],
    "answer": 1
  },
  {
    "q": "79. Transformer arxitekturasi qaysi sohada keng qo‘llaniladi?",
    "options": [
      "Tabiiy tilni qayta ishlash, mashinaviy tarjima va matn yaratishda.",
      "Veb-sahifaning tuzilishi va mazmunini belgilaydi.",
      "Fayllarni saqlash, boshqarish va Workspace ilovalari bilan ulashish markazi.",
      "Grammatika, lug‘at, talaffuz, tarjima, yozish va suhbatlashish ko‘nikmalarini rivojlantirishga."
    ],
    "answer": 0
  },
  {
    "q": "80. Katta til modellariga (LLM) misollar qaysi qatorda to‘g‘ri ko‘rsatilgan?",
    "options": [
      "O‘qituvchilar va ta’lim sohasi mutaxassislari.",
      "ChatGPT, Google Gemini, Claude va Llama.",
      "Masshtablanganda sifatini yo‘qotmaydigan vektor grafik format.",
      "Microsoft PowerPoint."
    ],
    "answer": 1
  },
  {
    "q": "81. Darslikka ko‘ra, sun'iy intellekt til o‘rganishda tayyor javob berishdan tashqari yana nimalarga yordam beradi?",
    "options": [
      "Mazmunning aniqligi, mualliflik huquqi, shaffoflik va yoshga moslikni tekshirish.",
      "Matn yaratish, tahlil qilish, xulosa chiqarish va ish jarayonlarini tezlashtirishga yordam beradi.",
      "Grammatika, lug‘at, talaffuz, tarjima, yozish va suhbatlashish ko‘nikmalarini rivojlantirishga.",
      "Perceptron modeli."
    ],
    "answer": 2
  },
  {
    "q": "82. 1943-yilda Warren McCulloch va Walter Pitts nima qilgan?",
    "options": [
      "Shoshiltirish, qo‘rqitish, sovrin va’da qilish yoki shubhali havola yuborish.",
      "Savollarga javob berish, matn yaratish, tushuntirish, tarjima va tahlil qilish.",
      "Sun’iy neyronning dastlabki matematik modelini taklif qilishgan.",
      "Berilgan shartga mos kataklar sonini sanaydi."
    ],
    "answer": 2
  },
  {
    "q": "83. 2015-yilda Nature jurnalida \"Deep Learning\" maqolasini kimlar chop etgan?",
    "options": [
      "Mavzu yoki matnni kiritib, AI taklif qilgan savollarni tahrirlash orqali.",
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida.",
      "Yann LeCun, Yoshua Bengio va Geoffrey Hinton.",
      "Khan Academy’ning AI asosidagi shaxsiylashtirilgan ta’lim yordamchisi."
    ],
    "answer": 2
  },
  {
    "q": "84. Transformer arxitekturasining muhim xususiyati nimada?",
    "options": [
      "Kod yozmasdan oddiy veb-sayt yaratish.",
      "Onlayn so‘rovnoma, test va ma’lumot yig‘ish shakllarini yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 11",
      "Berilgan statik rasm asosida harakatlanuvchi video yaratadi. Axborot tizimlari va raqamli texnologiyalar — javoblar 10",
      "Self-attention mexanizmi orqali matndagi so‘zlar o‘rtasidagi bog‘liqlikni aniqlashi."
    ],
    "answer": 3
  },
  {
    "q": "85. Multi-head attention yondashuvi modelga nimaga imkon beradi?",
    "options": [
      "Talabaning natijalari, faolligi, bilim darajasi va o‘quv ehtiyojlariga.",
      "Jamoaviy chat va tezkor xabar almashish.",
      "Raqamli savodxonlik, axborot bilan ishlash, texnik ko‘nikmalar, raqamli etika va xavfsizlik.",
      "Matnning turli qismlaridagi bog‘lanishlarni bir vaqtda tahlil qilishga."
    ],
    "answer": 3
  },
  {
    "q": "86. Sun'iy neyron tarmoqlari g‘oyasi nimadan olingan?",
    "options": [
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar.",
      "SI har doim xatosiz ishlaydi va natijalarni tekshirish shart emas, degan fikr noto‘g‘ri.",
      "Shartni tekshiradi va shart rost yoki yolg‘onligiga qarab turli natija qaytaradi.",
      "Inson miyasidagi biologik neyronlar faoliyatidan."
    ],
    "answer": 3
  },
  {
    "q": "87. Til o‘rganuvchi talaba katta til modelidan qanday foydalanishi to‘g‘ri hisoblanadi?",
    "options": [
      "Bir nechta Hot Potatoes mashqlarini birlashtirib, umumiy navigatsiyali to‘plam yaratish.",
      "Nutq ovozini tozalab, shovqinni kamaytirish va ovozni studiya sifatiga yaqinlashtirish.",
      "Bilim olish, mavzuni tushunish, mashq bajarish va javoblarni tekshirish uchun.",
      "Tanlangan kataklardagi sonlarning o‘rtacha qiymatini hisoblaydi."
    ],
    "answer": 2
  },
  {
    "q": "88. Quyidagi fikrlardan qaysi biri matn mazmuniga mos EMAS?",
    "options": [
      "Tabiiy tilni qayta ishlash, mashinaviy tarjima va matn yaratishda.",
      "Tijoriy, institutsional ta’lim uchun mo‘ljallangan LMS mahsuloti.",
      "SI o‘qituvchini to‘liq almashtiradi va inson nazoratiga ehtiyoj qolmaydi, degan fikr.",
      "Javoblarni tahlil qilish, mezonlar asosida dastlabki baho va fikr-mulohaza berish orqali."
    ],
    "answer": 2
  },
  {
    "q": "90. Darslikka ko‘ra, eng samarali til o‘rganish modelida o‘qituvchi, talaba va sun'iy intellektning vazifalari qanday taqsimlangan?",
    "options": [
      "O‘yinlashtirilgan testlar, jonli musobaqa va tezkor fikr-mulohaza.",
      "Google tomonidan ishlab chiqilgan generativ sun’iy intellekt modeli va yordamchisi.",
      "O‘qituvchi yo‘naltiradi va nazorat qiladi; talaba faol o‘rganadi; SI yordam beradi va tushuntiradi.",
      "Savol va javob juftliklarini moslashtirish mashqi."
    ],
    "answer": 2
  },
  {
    "q": "91. Elektron ta'lim resursi (ETR) nima?",
    "options": [
      "Transformer arxitekturasi.",
      "Ta’lim olishga xizmat qiluvchi elektron shakldagi raqamli material.",
      "Uzun, murakkab, taxmin qilish qiyin va har bir hisob uchun alohida bo‘lishi kerak.",
      "Microsoft Word, Excel va PowerPoint."
    ],
    "answer": 1
  },
  {
    "q": "92. Elektron o‘quv kursi qanday ta'riflanadi?",
    "options": [
      "Muayyan fan yoki mavzu uchun mo‘ljallangan elektron materiallar va topshiriqlar majmuasi.",
      "Tanlangan standart loudness darajasiga (masalan, LUFS) moslashtirishga.",
      "Tasvir yaratish/tahrirlashda yuqori sifat va promptga mos vizual natija berishi bilan.",
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi."
    ],
    "answer": 0
  },
  {
    "q": "93. Elektron darslikning an'anaviy bosma darslikdan asosiy farqi nimada?",
    "options": [
      "Google Workspace tarkibiga kiradi.",
      "6 ta modul: JQuiz, JCloze, JCross, JMatch, JMix va Masher.",
      "Missing word (bo‘sh joyni to‘ldirish) shabloni.",
      "Multimedia va interaktiv elementlar, audio-video hamda animatsiyalarni o‘z ichiga olishi."
    ],
    "answer": 3
  },
  {
    "q": "94. Elektron o‘quv resursiga qo‘yiladigan didaktik talablardan biri qaysi?",
    "options": [
      "Slaydli taqdimotlar yaratish.",
      "Ilmiylik, tushunarlilik, tizimlilik va o‘quvchi faolligini ta’minlash.",
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida."
    ],
    "answer": 1
  },
  {
    "q": "95. H5P vositasi nima uchun ishlatiladi?",
    "options": [
      "Taqdimotni tezroq, samaraliroq va sifatliroq yaratish.",
      "Matn asosida slaydlar yaratish, mazmunni tartiblash va dizayn taklif qilish.",
      "Katak manzilini formulani ko‘chirishda o‘zgarmas saqlash (absolyut murojaat).",
      "Interaktiv ta’lim materiallari, testlar, viktorinalar va mashqlar yaratish."
    ],
    "answer": 3
  },
  {
    "q": "96. iSpring Suite vositasining asosiy kuchli tomoni nima?",
    "options": [
      "Talabaning natijalari, faolligi, bilim darajasi va o‘quv ehtiyojlariga.",
      "Microsoft PowerPoint.",
      "PowerPoint bilan integratsiyalashib, interaktiv kurs va testlar yaratishi.",
      "Bo‘sh joylarni to‘ldirish mashqlari."
    ],
    "answer": 2
  },
  {
    "q": "97. Genially vositasining cheklovi nimada?",
    "options": [
      "Axborotni yig‘ish.",
      "Lighthill hisoboti.",
      "Veb-sahifaning tuzilishi va mazmunini belgilaydi.",
      "Bepul versiyada ayrim funksiyalar cheklangan; internetga bog‘liqlik ham bo‘lishi mumkin."
    ],
    "answer": 3
  },
  {
    "q": "98. Synthesia vositasi nima uchun ishlatiladi?",
    "options": [
      "Sahifaning asosiy matni, maqolalari, rasmlari va asosiy kontenti.",
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida.",
      "Katta ma’lumotlar, kuchli GPUlar va chuqur neyron tarmoqlar rivojlanishi bilan.",
      "SI yordamida virtual boshlovchi yoki avatar ishtirokidagi video yaratish. Axborot tizimlari va raqamli texnologiyalar 6"
    ],
    "answer": 3
  },
  {
    "q": "99. Samarali promptning beshta qismi qaysilar?",
    "options": [
      "Microsoft Word, Google Docs va LibreOffice Writer.",
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi.",
      "Rol, vazifa, kontekst, format va cheklovlar.",
      "Elektron jadvallar, hisob-kitoblar, formulalar va ma’lumotlar tahlili."
    ],
    "answer": 2
  },
  {
    "q": "100. Elektron darsliklarning mazmunni taqdim etish shakliga ko‘ra tasnifida \"Adaptiv\" turi qanday xususiyatga ega? Axborot tizimlari va raqamli texnologiyalar — javoblar 1 YAKUNIY TEST JAVOBLARI — 101–400",
    "options": [
      "U murakkab LMS yoki to‘liq video montaj dasturi, degan ta’rif noto‘g‘ri.",
      "Odatda siqilmagan, yuqori sifatli audio format.",
      "An’anaviy matn muharriri yoki oddiy kalkulyator.",
      "O‘quvchining bilim darajasi va o‘zlashtirish tezligiga qarab mazmunni moslashtirish."
    ],
    "answer": 3
  },
  {
    "q": "101. Texnik talablar orasida \"Inklyuzivlik\" talabi qanday amaliy belgiga ega?",
    "options": [
      "Internet orqali veb-sayt va veb-ilovalarni yaratish hamda ishlatish texnologiyalari.",
      "Piksellardan.",
      "SI natijalarini tekshirmasdan to‘liq haqiqat sifatida qabul qilish.",
      "Matnni kattalashtirish, ekran o‘quvchi, klaviatura orqali boshqarish va rang kontrastini ta’minlash."
    ],
    "answer": 3
  },
  {
    "q": "102. SIning ta'limdagi cheklovlaridan \"Gallyutsinatsiya\" nimani bildiradi?",
    "options": [
      "1943 — sun’iy neyron modeli; 1950 — Turing maqolasi; 1956 — Dartmouth konferensiyasi; 1997 — Deep Blue; 2017 — Transformer.",
      "Katta hajmdagi elektron matnlar korpusi va real til ma’lumotlariga.",
      "SI tomonidan ishonchli ko‘ringan, ammo noto‘g‘ri yoki to‘qib chiqarilgan ma’lumot berilishi.",
      "O‘quv kurslarini yaratish, tarqatish, boshqarish, topshiriq va natijalarni nazorat qilish."
    ],
    "answer": 2
  },
  {
    "q": "103. Murf.ai vositasi elektron kurs yaratishda nima uchun qo‘llaniladi?",
    "options": [
      "Matnni tabiiy ovozga aylantirish, ya’ni ovozli sharh yaratish.",
      "LearningApps faqat oflayn ishlaydi va interaktiv mashqlarni ulashib bo‘lmaydi, degan fikr noto‘g‘ri.",
      "Jamoaviy doska, aqliy xarita, diagramma va loyiha rejalashtirish.",
      "Bilimni mustahkamlash va tushunchalar o‘rtasidagi bog‘lanishni o‘rganish."
    ],
    "answer": 0
  },
  {
    "q": "104. O‘quv maqsadli elektron vositani yaratish odatda qaysi bosqichdan boshlanadi?",
    "options": [
      "AI yaratgan tasvir/video har doim haqiqiy va xatosiz bo‘ladi, deb hisoblash noto‘g‘ri.",
      "AI asosidagi tasvir yaratish va tahrirlash modeli.",
      "O‘quv maqsadi va auditoriya ehtiyojlarini aniqlash.",
      "Prezi faqat oddiy ketma-ket slaydlardan iborat va zoom funksiyasi yo‘q, degan fikr noto‘g‘ri."
    ],
    "answer": 2
  },
  {
    "q": "105. Quyidagilardan qaysi biri elektron ta'lim resurslari turlariga misol bo‘ladi?",
    "options": [
      "Uchrashuvda qatnashish yoki yozuv/transkript va xulosa olishni avtomatlashtirishi mumkin.",
      "Elektron darslik, videodars, interaktiv test va elektron kurs.",
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "Jadval yaratish, formulalar yozish, ma’lumotlarni tahlil qilish va xulosalar chiqarishga."
    ],
    "answer": 1
  },
  {
    "q": "106. Elektron o‘quv resursiga qo‘yiladigan texnik talablardan biri qaysi?",
    "options": [
      "Inson miyasidagi biologik neyronlar faoliyatidan.",
      "Kompyuterga asoslangan elektron ta’lim (Computer-Based Training).",
      "Turli qurilma va brauzerlarda to‘g‘ri ishlashi, tez yuklanishi va xavfsiz bo‘lishi.",
      "AI yordamida matn yoki g‘oyadan taqdimot va vizual hujjat yaratish."
    ],
    "answer": 2
  },
  {
    "q": "107. SI yordamida elektron o‘quv kursi uchun kontent yaratishda o‘qituvchining asosiy vazifasi nima?",
    "options": [
      "Nutqni tanish aniqligi, tezligi va turli tillarni qo‘llab-quvvatlashini yaxshiladi.",
      "Missing word (bo‘sh joyni to‘ldirish) shabloni.",
      "Bolalar va o‘quvchilarga raqamli xavfsizlik, maxfiylik va onlayn mas’uliyatni o‘rgatish.",
      "Kontentni tekshirish, ilmiy aniqligini ta’minlash va pedagogik maqsadga moslashtirish."
    ],
    "answer": 3
  },
  {
    "q": "108. Darslikdagi tavsiyaga ko‘ra, LMSga natija uzatadigan to‘liq kurs kerak bo‘lsa qaysi vosita(lar) tanlanadi va bu nima sababdan?",
    "options": [
      "Bolalar va o‘quvchilarga raqamli xavfsizlik, maxfiylik va onlayn mas’uliyatni o‘rgatish.",
      "iSpring Suite yoki H5P kabi SCORM/xAPI qo‘llovchi vositalar; ular LMSga kurs natijalarini uzatishi mumkin.",
      "Alan Turing. Axborot tizimlari va raqamli texnologiyalar 4",
      "Transformer arxitekturasi."
    ],
    "answer": 1
  },
  {
    "q": "109. Kompyuter grafikasi nima?",
    "options": [
      "Kompyuter yordamida tasvirlarni yaratish, tahrirlash va qayta ishlash sohasi.",
      "AI yordamida matn yoki g‘oyadan taqdimot va vizual hujjat yaratish.",
      "Interaktiv o‘yinlar, viktorinalar, testlar va mashqlar.",
      "Savol va shakl mazmunini yaratish yoki takomillashtirishni tezlashtirishga."
    ],
    "answer": 0
  },
  {
    "q": "110. Rastrli tasvir nimadan tashkil topadi?",
    "options": [
      "PowerPoint an’anaviy slayd muharriri; Gamma AI yordamida mazmun va dizaynni avtomatik shakllantiradi.",
      "Piksellardan.",
      "Reja, matn, sarlavha va slaydlar mazmunini tayyorlashga yordam beradi.",
      "Talabaning natijalari, faolligi, bilim darajasi va o‘quv ehtiyojlariga."
    ],
    "answer": 1
  },
  {
    "q": "111. Motion graphics nimani bildiradi?",
    "options": [
      "Nutqni avtomatik ravishda yozma matnga aylantiradi.",
      "Harakatlanuvchi grafik elementlar va animatsion dizayn.",
      "Text-to-video yoki image-to-video AI vositasi.",
      "Tasvir yoki videoning eni va bo‘yi nisbati."
    ],
    "answer": 1
  },
  {
    "q": "112. Tasvirlarga ishlov berish deganda nima tushuniladi?",
    "options": [
      "Matnning turli qismlaridagi bog‘lanishlarni bir vaqtda tahlil qilishga.",
      "Windows.",
      "Rasmning rang, o‘lcham, yorqinlik, kontrast va boshqa xususiyatlarini o‘zgartirish.",
      "Grammatika, imlo, tinish belgilari va yozuv uslubini tekshiradi."
    ],
    "answer": 2
  },
  {
    "q": "113. Blender qaysi turdagi dastur hisoblanadi?",
    "options": [
      "Kod yozmasdan veb-sayt yaratish va nashr etish.",
      "AI avatarlar yordamida taqdimotchi ishtirokidagi video yaratish.",
      "Matnni ovoz chiqarib o‘qish (text-to-speech).",
      "Uch o‘lchamli (3D) modellashtirish, animatsiya va renderlash dasturi."
    ],
    "answer": 3
  },
  {
    "q": "114. CapCut qaysi sohada ishlatiladigan dastur sifatida ta'riflangan?",
    "options": [
      "Anthropic kompaniyasining sun’iy intellektli chatbotidir.",
      "ChatGPT, Google Gemini, Claude va Llama.",
      "Video montaj va tahrirlash dasturi.",
      "Katta hajmdagi elektron matnlar korpusi va real til ma’lumotlariga."
    ],
    "answer": 2
  },
  {
    "q": "115. Darslikka ko‘ra, kompyuter grafikasi rivojlanishining qaysi bosqichida CAD tizimlari sanoat va muhandislikda qo‘llanila boshladi?",
    "options": [
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida.",
      "1960–1970-yillardagi kompyuter grafikasi rivojlanish bosqichida.",
      "Interaktiv o‘yinlar, viktorinalar, testlar va mashqlar.",
      "O‘yinlashtirilgan testlar, jonli musobaqa va tezkor fikr-mulohaza."
    ],
    "answer": 1
  },
  {
    "q": "116. Rastrli grafika qaysi turdagi tasvirlar uchun ayniqsa qulay hisoblanadi?",
    "options": [
      "Tarmoq orqali testlarni tarqatish, topshirish va natijalarni yig‘ish.",
      "Fotosuratlar va murakkab rang o‘tishlariga ega tasvirlar uchun.",
      "Google Workspace tarkibiga kiradi.",
      "HTML formatidagi veb-sahifa/mashq sifatida."
    ],
    "answer": 1
  },
  {
    "q": "117. Vektorli grafikaning asosiy vositalari sifatida darslikda qaysilar keltirilgan?",
    "options": [
      "Tarmoq orqali testlarni tarqatish, topshirish va natijalarni yig‘ish.",
      "Savol va shakl mazmunini yaratish yoki takomillashtirishni tezlashtirishga.",
      "Nuqta, chiziq, egri chiziq, geometrik shakl va konturlar.",
      "Bo‘sh joylarni to‘ldirish mashqlari."
    ],
    "answer": 2
  },
  {
    "q": "118. Motion graphics ko‘pincha qaysi dasturlar yordamida yaratiladi deb ko‘rsatilgan?",
    "options": [
      "Adobe After Effects va Adobe Premiere Pro kabi dasturlar.",
      "ML — mashinaviy o‘rganishning keng sohasi; DL — ko‘p qatlamli neyron tarmoqlariga asoslangan turi.",
      "Stop-motion animatsiya.",
      "AI avatar va ovozli taqdimotchi yordamida o‘quv videolari yaratish."
    ],
    "answer": 0
  },
  {
    "q": "119. GIF formatining asosiy xususiyati sifatida nima ko‘rsatilgan?",
    "options": [
      "Matnli hujjat yaratish, tahrirlash va formatlash. Axborot tizimlari va raqamli texnologiyalar — javoblar 5",
      "G‘oya, matn, tasvir konsepsiyasi va dizayn variantlarini ishlab chiqishda.",
      "Matn tavsifidan tasvir yaratish va mavjud tasvirlarni tahrirlash.",
      "Animatsiyani qo‘llab-quvvatlaydigan, odatda 256 ranggacha saqlaydigan format."
    ],
    "answer": 3
  },
  {
    "q": "120. SVG qanday format sifatida ta'riflangan?",
    "options": [
      "MyTestStudent.",
      "Matnli hujjatlarni yaratish, tahrirlash va formatlash.",
      "Axborotni vizual taqdim etish va slayd/taqdimot tayyorlash uchun ishlatiladi.",
      "Masshtablanganda sifatini yo‘qotmaydigan vektor grafik format."
    ],
    "answer": 3
  },
  {
    "q": "121. Animatsiyaning qaysi turida haqiqiy buyumlar oz-ozdan siljitilib, har bir holat alohida suratga olinadi?",
    "options": [
      "Stop-motion animatsiya.",
      "Matndan, hujjatdan yoki tayyor reja/konturdan taqdimot yaratish.",
      "Nutqni tanish aniqligi, tezligi va turli tillarni qo‘llab-quvvatlashini yaxshiladi.",
      "Jamoaviy doska, aqliy xarita, diagramma va loyiha rejalashtirish."
    ],
    "answer": 0
  },
  {
    "q": "122. Adobe Animate dasturi nima uchun mo‘ljallangan?",
    "options": [
      "Adobe After Effects va Adobe Premiere Pro kabi dasturlar.",
      "2D vektor animatsiya va interaktiv animatsiyalar yaratish uchun.",
      "Operatsion tizim qurilma va resurslarni boshqaradi; Word esa muayyan vazifani bajaruvchi amaliy dastur.",
      "Matn yoki g‘oya → tasvir yaratish → animatsiya/video → montaj va yakuniy eksport."
    ],
    "answer": 1
  },
  {
    "q": "123. 3D model yaratish va uni rasm yoki video sifatida eksport qilish haqida darslikda qaysi fikr keltirilgan?",
    "options": [
      "Hisobga kirishda paroldan tashqari ikkinchi tasdiqlash usulini talab qilish.",
      "AI avatarlar yordamida taqdimotchi ishtirokidagi video yaratish.",
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "3D modelni renderlab rasm yoki video formatida eksport qilish mumkin."
    ],
    "answer": 3
  },
  {
    "q": "124. Darslikda qaysi vaziyatda generativ video o‘rniga Blender kabi 3D dasturni tanlash tavsiya etilgan?",
    "options": [
      "Bir sayt buzilsa, shu parol ishlatilgan boshqa hisoblar ham xavf ostida qoladi.",
      "Ta’limni boshqarish tizimi.",
      "Tizimni tekshirish, tozalash, himoyalash va optimallashtirish.",
      "Aniq geometriya, o‘lcham, kamera burchagi va takroriy o‘zgartirish talab qilinganda. Axborot tizimlari va raqamli texnologiyalar — javoblar 2"
    ],
    "answer": 3
  },
  {
    "q": "125. Darslikda keltirilgan vositalarni tanlash tavsiyasiga ko‘ra, tayyor lavhalarni kesish, subtitr va musiqa qo‘shish kerak bo‘lganda qaysi vosita tavsiya etilgan?",
    "options": [
      "Sonix transkripsiya va subtitrga kuchli; Otter.ai uchrashuv yozuvlari, qaydlar va hamkorlikka yo‘naltirilgan.",
      "CapCut.",
      "Slayd dizayni yoki elektron jadval formulalarini yaratish Auphonic funksiyasi emas.",
      "Kompyuter resurslarini boshqaruvchi va foydalanuvchi bilan kompyuter o‘rtasidagi aloqani ta’minlovchi dastur."
    ],
    "answer": 1
  },
  {
    "q": "126. Matnda keltirilgan zamonaviy AI ish zanjiri qaysi ketma-ketlikda ko‘rsatilgan?",
    "options": [
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "Bulutli, ochiq va moslashuvchan LMS yechimi.",
      "Matn yoki g‘oya → tasvir yaratish → animatsiya/video → montaj va yakuniy eksport.",
      "Krossvord mashqlari."
    ],
    "answer": 2
  },
  {
    "q": "127. Audio ma'lumot nima?",
    "options": [
      "Matn yozish, tahrirlash, xulosa chiqarish, tarjima qilish va mazmunni yaxshilash.",
      "Ovoz tebranishlarini raqamli ko‘rinishda ifodalovchi ma’lumot.",
      "Inson aqliga xos vazifalarni bajarishga qodir kompyuter tizimlari va texnologiyalari.",
      "Google Drive orqali fayl yoki hujjat havolasini ulashish."
    ],
    "answer": 1
  },
  {
    "q": "128. Sampling rate (namuna olish chastotasi) nimani bildiradi?",
    "options": [
      "Wordwall’da mavjud bo‘lmagan shablon; variantlarsiz aniq nomni tanlab bo‘lmaydi.",
      "Bir soniyada audio signal necha marta o‘lchanishini bildiradi.",
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida.",
      "Odatda siqilmagan, yuqori sifatli audio format."
    ],
    "answer": 1
  },
  {
    "q": "129. Audio tahrirlash jarayoni qanday ta'riflanadi?",
    "options": [
      "Audio yozuvni kesish, birlashtirish, tozalash, ovoz balandligini sozlash va effekt qo‘llash.",
      "Matndan, hujjatdan yoki tayyor reja/konturdan taqdimot yaratish.",
      "Kod yozmasdan veb-sayt yaratish va nashr etish.",
      "Kompyuter yordamida tasvirlarni yaratish, tahrirlash va qayta ishlash sohasi."
    ],
    "answer": 0
  },
  {
    "q": "130. WAV audio formatining asosiy xususiyati nimada?",
    "options": [
      "ChatGPT, Google Gemini, Claude va Llama.",
      "Odatda siqilmagan, yuqori sifatli audio format.",
      "6 ta modul: JQuiz, JCloze, JCross, JMatch, JMix va Masher.",
      "Onlayn interaktiv doska va hamkorlik vositasi."
    ],
    "answer": 1
  },
  {
    "q": "131. AAC audio formati qayerda ko‘proq qo‘llaniladi?",
    "options": [
      "Google Workspace asosan bulutli va brauzerda hamkorlikka yo‘naltirilgan.",
      "Yig‘ish → saqlash → qayta ishlash → uzatish → foydalanish.",
      "Mobil qurilmalar, internet oqimi va raqamli media xizmatlarida.",
      "So‘z yoki jumla qismlarini to‘g‘ri tartibga keltirish mashqlari."
    ],
    "answer": 2
  },
  {
    "q": "132. MP4 qaysi turga kiradi?",
    "options": [
      "Missing word (bo‘sh joyni to‘ldirish) shabloni.",
      "Multimedia konteyner formati; video, audio va subtitrlarni saqlaydi.",
      "Foydalanuvchi biznes yoki sayt haqida qisqa tavsif beradi, SI avtomatik sayt tuzilmasi va matnini yaratadi.",
      "O‘qituvchi va o‘quvchilar uchun topshiriq berish, material ulashish, muloqot va baholash."
    ],
    "answer": 1
  },
  {
    "q": "133. FPS ko‘rsatkichi nimani anglatadi?",
    "options": [
      "Frames Per Second — bir soniyada ko‘rsatiladigan kadrlar soni.",
      "IBM Deep Blue shaxmat dasturi jahon chempioni Garri Kasparovni mag‘lub etdi.",
      "Ta’limni boshqarish tizimi.",
      "Axborot-kommunikatsiya texnologiyalari."
    ],
    "answer": 0
  },
  {
    "q": "134. Aspect ratio nimani bildiradi?",
    "options": [
      "Tasvir yoki videoning eni va bo‘yi nisbati.",
      "Khan Academy’ning AI asosidagi shaxsiylashtirilgan ta’lim yordamchisi.",
      "Matnni ovoz chiqarib o‘qish (text-to-speech).",
      "Krossvord mashqlari."
    ],
    "answer": 0
  },
  {
    "q": "135. Audio tahrirlashda \"Noise Reduction (shovqinni kamaytirish)\" bosqichining xavfi nimada?",
    "options": [
      "Kerakli ovoz qismlari ham yo‘qolishi yoki tovush sun’iylashishi mumkin.",
      "LearningApps faqat oflayn ishlaydi va interaktiv mashqlarni ulashib bo‘lmaydi, degan fikr noto‘g‘ri.",
      "1943 — sun’iy neyron modeli; 1950 — Turing maqolasi; 1956 — Dartmouth konferensiyasi; 1997 — Deep Blue; 2017 — Transformer.",
      "1956-yil."
    ],
    "answer": 0
  },
  {
    "q": "136. Audio kompressiyasining vazifasi nimada?",
    "options": [
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish.",
      "Matnli hujjat yaratish, tahrirlash va formatlash. Axborot tizimlari va raqamli texnologiyalar — javoblar 5",
      "U murakkab LMS yoki to‘liq video montaj dasturi, degan ta’rif noto‘g‘ri.",
      "Fayl hajmini kamaytirish uchun audio ma’lumotni ixchamlashtirish."
    ],
    "answer": 3
  },
  {
    "q": "137. \"Fine cut (batafsil montaj)\" bosqichida nima bajariladi?",
    "options": [
      "Kadr va ovozlarni aniq kesish, joylashtirish, sinxronlash va mayda xatolarni tuzatish.",
      "Google Workspace for Education ekotizimining.",
      "Fayllarni bulutda saqlash, ulashish va ularga turli qurilmalardan kirish.",
      "Ma’lumotlarni tahlil qilish, formula yaratish, tushuntirish va jadval bilan ishlashni yengillashtirish."
    ],
    "answer": 0
  },
  {
    "q": "138. Whisper vositasi qaysi vazifani bajaradi?",
    "options": [
      "Ma’lumotlarni satr va ustunlarda saqlash, hisoblash va tahlil qilishga mo‘ljallangan elektron hujjat.",
      "Nutqni matnga avtomatik aylantirish (transkripsiya).",
      "Apple kompaniyasining Mac kompyuterlari uchun.",
      "Matnni tabiiy ovozga aylantirish, ya’ni ovozli sharh yaratish."
    ],
    "answer": 1
  },
  {
    "q": "139. ElevenLabs vositasining asosiy vazifasi nimada?",
    "options": [
      "OpenAI.",
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "Donald Hebb.",
      "Rol, vazifa, kontekst, format va cheklovlar."
    ],
    "answer": 1
  },
  {
    "q": "140. Descript vositasining afzalligi nimada?",
    "options": [
      "Slaydli taqdimotlar yaratish.",
      "Audio/video materialni matnni tahrirlash kabi tahrirlash imkoniyati.",
      "Zararli yoki fishing saytlar haqida ogohlantirish va xavfli sahifalardan himoya qilish.",
      "Interaktiv o‘quv mashqlarini yaratish, ulashish va ishlatish uchun."
    ],
    "answer": 1
  },
  {
    "q": "141. Speech-to-Text (STT) texnologiyasi nimani amalga oshiradi?",
    "options": [
      "Nutqni avtomatik ravishda yozma matnga aylantiradi.",
      "Piksellardan.",
      "Taxminan 70% (darslikdagi ko‘rsatkich bo‘yicha).",
      "Shaxsiylashtirilgan tavsiyalar, avtomatik baholash va chatbot yordami."
    ],
    "answer": 0
  },
  {
    "q": "142. Video tahrirlashning yakuniy \"eksport\" bosqichida nima bajariladi?",
    "options": [
      "Microsoft Word, Excel va PowerPoint kabi amaliy dasturlar.",
      "Tayyor videoni kerakli format, sifat va o‘lchamda fayl qilib chiqarish.",
      "HTML formatidagi veb-sahifa/mashq sifatida.",
      "Savol va javob juftliklarini moslashtirish mashqi."
    ],
    "answer": 1
  },
  {
    "q": "143. Speechify vositasining asosiy vazifasi nima?",
    "options": [
      "HTML formatidagi veb-sahifa/mashq sifatida.",
      "Mazmuni, javoblari, tili va texnik ishlashini tekshirish.",
      "Smartfonlar, planshetlar va mobil ta’lim ilovalari.",
      "Matnni ovoz chiqarib o‘qish (text-to-speech)."
    ],
    "answer": 3
  },
  {
    "q": "144. 2017-yildan keyin Transformer arxitekturasi va zamonaviy modellar (shu jumladan Whisper) nutqni tanish sifatiga qanday ta'sir ko‘rsatdi?",
    "options": [
      "Raqamli qurilma va internetdan xavfsiz, mas’uliyatli va sog‘lom foydalanish odatlari.",
      "MyTestStudent.",
      "XLOOKUP istalgan yo‘nalishda qidirishi, aniq moslikni odatda standart qo‘llashi va moslashuvchanligi bilan farq qiladi.",
      "Nutqni tanish aniqligi, tezligi va turli tillarni qo‘llab-quvvatlashini yaxshiladi."
    ],
    "answer": 3
  },
  {
    "q": "145. Web texnologiyalar tushunchasiga qaysi ta'rif to‘g‘ri keladi?",
    "options": [
      "Tabiiy tilni qayta ishlash, mashinaviy tarjima va matn yaratishda.",
      "Internet orqali veb-sayt va veb-ilovalarni yaratish hamda ishlatish texnologiyalari.",
      "Apple kompaniyasining Mac kompyuterlari uchun.",
      "Google Workspace tarkibiga kirmaydigan xizmat; aniq variantlar berilmagan."
    ],
    "answer": 1
  },
  {
    "q": "146. World Wide Web (WWW) qanday ta'riflanadi?",
    "options": [
      "Ma’lumotlarni alifbo, sana yoki son bo‘yicha tartiblash.",
      "Ma’lumotlarni tahlil qilish, formula yaratish, tushuntirish va jadval bilan ishlashni yengillashtirish.",
      "Kiruvchi ma’lumotlar, og‘irliklar, bias va aktivatsiya funksiyasi.",
      "Internet orqali o‘zaro bog‘langan veb-sahifalar va resurslar tizimi."
    ],
    "answer": 3
  },
  {
    "q": "147. Veb-ilova qanday tizim hisoblanadi?",
    "options": [
      "Brauzer orqali internet yoki tarmoqda ishlaydigan dasturiy tizim.",
      "Fayllarni bulutda saqlash, ulashish va ularga turli qurilmalardan kirish.",
      "Axborotni vizual taqdim etish va slayd/taqdimot tayyorlash uchun ishlatiladi.",
      "Bulutda ishlash, real vaqt rejimida hamkorlik va avtomatik saqlash."
    ],
    "answer": 0
  },
  {
    "q": "148. CSS veb-sahifada qanday vazifani bajaradi?",
    "options": [
      "Matn tavsifidan tasvir yaratish va mavjud tasvirlarni tahrirlash.",
      "Nutqni tanish aniqligi, tezligi va turli tillarni qo‘llab-quvvatlashini yaxshiladi.",
      "Rol, vazifa, kontekst, format va cheklovlar.",
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi."
    ],
    "answer": 3
  },
  {
    "q": "149. Web 2.0 tushunchasi nimani tavsiflaydi? Axborot tizimlari va raqamli texnologiyalar — javoblar 3",
    "options": [
      "Foydalanuvchilar kontent yaratishi, ulashishi va o‘zaro hamkorlik qilishi mumkin bo‘lgan interaktiv veb.",
      "Formulalar va funksiyalardan. Axborot tizimlari va raqamli texnologiyalar — javoblar 4",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "Bo‘sh joylarni to‘ldirish mashqlari."
    ],
    "answer": 0
  },
  {
    "q": "150. Web 4.0 atamasi ko‘pincha nimani ifodalash uchun ishlatiladi?",
    "options": [
      "Prezi slaydlar ketma-ketligi o‘rniga yagona maydon bo‘ylab zoom va harakatdan foydalanadi.",
      "Turli qurilma va brauzerlarda to‘g‘ri ishlashi, tez yuklanishi va xavfsiz bo‘lishi.",
      "Aqlli, kontekstni anglaydigan va sun’iy intellekt bilan integratsiyalashgan veb.",
      "Video montaj va tahrirlash dasturi."
    ],
    "answer": 2
  },
  {
    "q": "151. No-code vositalari nimaga imkon beradi?",
    "options": [
      "Kontentni masofadan tarqatish, o‘quvchini kuzatish va natijalarni baholashni osonlashtirish.",
      "Dasturlash kodini yozmasdan yoki juda kam kod bilan ilova va sayt yaratish.",
      "IBM Deep Blue shaxmat dasturi jahon chempioni Garri Kasparovni mag‘lub etdi.",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi."
    ],
    "answer": 1
  },
  {
    "q": "152. Veb-server veb-resurslardan foydalanishda qaysi vazifani bajaradi?",
    "options": [
      "Raqamli doska/pinboardda g‘oya, matn, rasm, havola va fayllarni ulashish.",
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "Veb-sahifalarni saqlaydi va foydalanuvchi so‘roviga javoban taqdim etadi.",
      "Talabaning natijalari, faolligi, bilim darajasi va o‘quv ehtiyojlariga."
    ],
    "answer": 2
  },
  {
    "q": "153. HTTP/HTTPS qanday vazifani bajaradi?",
    "options": [
      "SI o‘qituvchini to‘liq almashtiradi va inson nazoratiga ehtiyoj qolmaydi, degan fikr.",
      "Brauzer va server o‘rtasida ma’lumot almashish qoidalarini belgilaydi; HTTPS shifrlashni ham ta’minlaydi.",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "Stop-motion animatsiya."
    ],
    "answer": 1
  },
  {
    "q": "154. Veb-sahifaning qaysi qismi odatda logotip, sayt nomi va asosiy navigatsiyani o‘z ichiga oladi?",
    "options": [
      "Sonlar yig‘indisini hisoblaydi.",
      "Formulalar va funksiyalardan. Axborot tizimlari va raqamli texnologiyalar — javoblar 4",
      "Header (sarlavha) qismi.",
      "Videodagi nutqni boshqa tilga tarjima qilib, lab harakatlarini moslashtirishga yordam beradi."
    ],
    "answer": 2
  },
  {
    "q": "155. Veb-sahifaning Main qismi nimani o‘z ichiga oladi?",
    "options": [
      "Matndan nutq yaratish va ayrim rejimlarda ovozni klonlash imkoniyatini beradi.",
      "Sahifaning asosiy matni, maqolalari, rasmlari va asosiy kontenti.",
      "Matnni tokenlar, ya’ni kichik birliklarga ajratish jarayoni.",
      "Ovoz balandligidagi farqlarni avtomatik muvozanatlashtiradi."
    ],
    "answer": 1
  },
  {
    "q": "156. Footer qismi odatda nimani o‘z ichiga oladi?",
    "options": [
      "Gmail, Docs, Sheets, Slides, Drive va boshqa Google Workspace xizmatlari.",
      "Mualliflik huquqi, aloqa, manzil, qo‘shimcha havolalar va pastki navigatsiya.",
      "MyTestStudent.",
      "Interaktiv ta’lim materiallari, testlar, viktorinalar va mashqlar yaratish."
    ],
    "answer": 1
  },
  {
    "q": "157. No-code va low-code vositalari o‘rtasidagi farq nimada?",
    "options": [
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish.",
      "Slaydli taqdimotlar yaratish.",
      "Parol, login, bank yoki boshqa maxfiy ma’lumotlarni qo‘lga kiritish.",
      "No-code kod yozmasdan, low-code esa kam miqdorda kod yozib yaratishga imkon beradi."
    ],
    "answer": 3
  },
  {
    "q": "158. Framerning AI vositalari asosan nimaga yordam beradi?",
    "options": [
      "Sayt tuzilmasi, matni va dizaynini AI yordamida tez yaratish va takomillashtirishga.",
      "Fayl hajmini kamaytirish uchun audio ma’lumotni ixchamlashtirish.",
      "Nutq ovozini tozalab, shovqinni kamaytirish va ovozni studiya sifatiga yaqinlashtirish.",
      "Matn asosida slaydlar yaratish, mazmunni tartiblash va dizayn taklif qilish."
    ],
    "answer": 0
  },
  {
    "q": "159. Web 1.0 bosqichi qanday tavsiflanadi?",
    "options": [
      "Grammatika, lug‘at, talaffuz, tarjima, yozish va suhbatlashish ko‘nikmalarini rivojlantirishga.",
      "Rol, vazifa, kontekst, format va cheklovlar.",
      "Asosan statik, faqat o‘qish uchun mo‘ljallangan veb-sahifalar davri.",
      "Interaktiv o‘yinlar, viktorinalar, testlar va mashqlar."
    ],
    "answer": 2
  },
  {
    "q": "160. Web 3.0 tushunchasi ko‘pincha nima bilan bog‘lanadi?",
    "options": [
      "Videodagi nutqni boshqa tilga tarjima qilib, lab harakatlarini moslashtirishga yordam beradi.",
      "Markazlashmagan internet, blokcheyn va foydalanuvchi ma’lumotlari ustidan nazorat bilan.",
      "Til o‘rgatish uchun interaktiv mashqlar va testlar yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 7",
      "Anthropic kompaniyasining sun’iy intellektli chatbotidir."
    ],
    "answer": 1
  },
  {
    "q": "161. HTML veb-sahifada qanday vazifani bajaradi?",
    "options": [
      "Formula ko‘chirilganda katak manzili o‘zgarmaydi.",
      "Veb-sahifaning tuzilishi va mazmunini belgilaydi.",
      "“Similar activities” yoki nusxa olib tahrirlash imkoniyati.",
      "Katta hajmdagi elektron matnlar korpusi va real til ma’lumotlariga."
    ],
    "answer": 1
  },
  {
    "q": "162. Durable kabi SI asosidagi sayt konstruktorlari qanday ishlaydi?",
    "options": [
      "Mazmunning aniqligi, mualliflik huquqi, shaffoflik va yoshga moslikni tekshirish.",
      "Ular bir xil kompaniya tomonidan yaratilgan yoki bir xil dastur, degan fikr noto‘g‘ri.",
      "Foydalanuvchi biznes yoki sayt haqida qisqa tavsif beradi, SI avtomatik sayt tuzilmasi va matnini yaratadi.",
      "Uchrashuvda qatnashish yoki yozuv/transkript va xulosa olishni avtomatlashtirishi mumkin."
    ],
    "answer": 2
  },
  {
    "q": "163. Google Drive xizmatining asosiy vazifasi nimadan iborat?",
    "options": [
      "Matn, rasm, audio, video va animatsiyalar birlashtirilgan taqdimot.",
      "AI va vizual konstruktorlar yordamida kod yozishni kamaytirib sayt yaratish platformalari.",
      "Sun’iy intellekt yordamida taqdimot yaratish.",
      "Fayllarni bulutda saqlash, ulashish va ularga turli qurilmalardan kirish."
    ],
    "answer": 3
  },
  {
    "q": "164. Google Docs xizmati asosan qaysi turdagi ishlarni bajarish uchun mo‘ljallangan?",
    "options": [
      "Animatsiyani qo‘llab-quvvatlaydigan, odatda 256 ranggacha saqlaydigan format.",
      "Google Drive, Docs, Sheets, Slides, Calendar va Gmail bilan.",
      "Rasmning rang, o‘lcham, yorqinlik, kontrast va boshqa xususiyatlarini o‘zgartirish.",
      "Onlayn matnli hujjat yaratish, tahrirlash va hamkorlikda ishlash."
    ],
    "answer": 3
  },
  {
    "q": "165. Google Sheets xizmati qaysi maqsadda qo‘llaniladi?",
    "options": [
      "Taqdimot yoki dizayn uchun shablon va maketni avtomatik taklif qilish.",
      "Uchrashuvda qatnashish yoki yozuv/transkript va xulosa olishni avtomatlashtirishi mumkin.",
      "So‘z yoki jumla qismlarini to‘g‘ri tartibga keltirish mashqlari.",
      "Elektron jadvallar, hisob-kitoblar, formulalar va ma’lumotlar tahlili."
    ],
    "answer": 3
  },
  {
    "q": "166. Google Slides xizmati yordamida foydalanuvchilar nimani amalga oshiradilar?",
    "options": [
      "Khan Academy’ning AI asosidagi shaxsiylashtirilgan ta’lim yordamchisi.",
      "O‘qituvchi yo‘naltiradi va nazorat qiladi; talaba faol o‘rganadi; SI yordam beradi va tushuntiradi.",
      "Slaydli taqdimotlar yaratish va ulashish.",
      "AI yaratgan tasvir/video har doim haqiqiy va xatosiz bo‘ladi, deb hisoblash noto‘g‘ri."
    ],
    "answer": 2
  },
  {
    "q": "167. Google Calendar xizmatining vazifasi nima?",
    "options": [
      "Transkripsiyani tinglab, imlo, ism, termin va xatolarini qo‘lda tekshirish.",
      "Ism, tug‘ilgan sana yoki ketma-ket oddiy raqamlardan foydalanish.",
      "Alan Turing. Axborot tizimlari va raqamli texnologiyalar 4",
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish."
    ],
    "answer": 3
  },
  {
    "q": "168. Google Chat xizmati nima uchun ishlatiladi?",
    "options": [
      "Ta’lim uchun ijtimoiy tarmoq va LMSga o‘xshash platforma sifatida tanilgan.",
      "O‘quv maqsadi va auditoriya ehtiyojlarini aniqlash.",
      "Jamoaviy chat va tezkor xabar almashish.",
      "Matndan avtomatik test savollari, viktorina va javob variantlarini yaratadi."
    ],
    "answer": 2
  },
  {
    "q": "169. Google Sites xizmati yordamida nima yaratish mumkin?",
    "options": [
      "Slaydli taqdimot yaratish va hamkorlikda tahrirlash.",
      "Kod yozmasdan oddiy veb-sayt yaratish.",
      "O‘yinlashtirilgan testlar, jonli musobaqa va tezkor fikr-mulohaza.",
      "O‘z qiyofasi va ovozidan foydalanish uchun avatar/voice clone yaratish jarayonidan o‘tadi va kerakli rozilikni beradi."
    ],
    "answer": 1
  },
  {
    "q": "170. Google Gemini nima?",
    "options": [
      "Tanqidiy fikrlash, axborotni baholash, raqamli etika va xavfsizlikni.",
      "Internet xavfsizligi va raqamli fuqarolikni o‘yin orqali o‘rgatuvchi interaktiv platforma.",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "Google tomonidan ishlab chiqilgan generativ sun’iy intellekt modeli va yordamchisi."
    ],
    "answer": 3
  },
  {
    "q": "171. Google Drive barcha foydalanuvchilarga standart holatda qancha bepul bulutli xotira taqdim etadi?",
    "options": [
      "Uzun videolardan qisqa, ijtimoiy tarmoqqa mos lavhalar ajratish.",
      "Nutq ovozini tozalab, shovqinni kamaytirish va ovozni studiya sifatiga yaqinlashtirish.",
      "15 GB bepul bulutli xotira (Google hisobida, Drive, Gmail va Photos bilan umumiy).",
      "LearningApps faqat oflayn ishlaydi va interaktiv mashqlarni ulashib bo‘lmaydi, degan fikr noto‘g‘ri."
    ],
    "answer": 2
  },
  {
    "q": "172. Google Docs, Sheets va Slides xizmatlarining birgalikdagi muhim afzalligi nimada?",
    "options": [
      "Onlayn interaktiv doska va hamkorlik vositasi.",
      "Bulutda ishlash, real vaqt rejimida hamkorlik va avtomatik saqlash.",
      "Matn, ma’lumot va taqdimotlarni yaratish, tahlil qilish hamda Workspace ishlarini tezlashtirish.",
      "Donald Hebb."
    ],
    "answer": 1
  },
  {
    "q": "173. Google Calendar xizmatida bir nechta ishtirokchini tadbirga taklif qilish va bildirishnoma yuborish imkoniyati mavjudmi?",
    "options": [
      "Matn yoki g‘oya → tasvir yaratish → animatsiya/video → montaj va yakuniy eksport.",
      "Ha. Ishtirokchilar taklif qilinadi va bildirishnomalar yuboriladi.",
      "Pivot Table (yig‘ma jadval).",
      "Ma’lumotlarni tartibli va tushunarli ro‘yxat shaklida ko‘rsatadi."
    ],
    "answer": 1
  },
  {
    "q": "174. Google Chat xizmatidagi \"Spaces\" (makonlar) funksiyasi nima uchun mo‘ljallangan?",
    "options": [
      "A1 va B1 kataklaridagi qiymatlarni qo‘shadi.",
      "Warren McCulloch va Walter Pitts.",
      "Veb-sahifalarni saqlaydi va foydalanuvchi so‘roviga javoban taqdim etadi.",
      "Jamoalar uchun mavzular bo‘yicha suhbat, fayl almashish va hamkorlik maydoni."
    ],
    "answer": 3
  },
  {
    "q": "175. Google Sheets xizmatida ma'lumotlarni avtomatik hisoblash uchun nimadan foydalaniladi?",
    "options": [
      "Slaydli taqdimot yaratish va namoyish etish.",
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi.",
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar.",
      "Formulalar va funksiyalardan. Axborot tizimlari va raqamli texnologiyalar — javoblar 4"
    ],
    "answer": 3
  },
  {
    "q": "176. Google Gemini sun'iy intellekt vositasi Google Workspace ilovalarida (Docs, Sheets, Slides, Gmail) qanday rol o‘ynaydi?",
    "options": [
      "Smartfon, planshet va boshqa mobil qurilmalarni boshqarish uchun.",
      "Matn yaratish, tahlil qilish, xulosa chiqarish va ish jarayonlarini tezlashtirishga yordam beradi.",
      "Shartni tekshiradi va shart rost yoki yolg‘onligiga qarab turli natija qaytaradi.",
      "Ko‘p tanlovli va qisqa javobli viktorina/testlar yaratish."
    ],
    "answer": 1
  },
  {
    "q": "177. Google Workspace ekotizimida Google Drive qaysi o‘rinni egallaydi?",
    "options": [
      "Fayllarni saqlash, boshqarish va Workspace ilovalari bilan ulashish markazi.",
      "Image-to-video yoki text-to-video kabi AI video yaratish funksiyalari.",
      "Piksellardan.",
      "Kompyuter resurslarini boshqaruvchi va foydalanuvchi bilan kompyuter o‘rtasidagi aloqani ta’minlovchi dastur."
    ],
    "answer": 0
  },
  {
    "q": "178. Quyidagi xizmatlardan qaysi biri Google Workspace tarkibiga KIRMAYDI?",
    "options": [
      "AI yaratgan savollarni tekshirmasdan darhol baholashga qo‘yish to‘g‘ri emas.",
      "Tasvir yoki videoning eni va bo‘yi nisbati.",
      "Google Workspace tarkibiga kirmaydigan xizmat; aniq variantlar berilmagan.",
      "Nutqni tanish aniqligi, tezligi va turli tillarni qo‘llab-quvvatlashini yaxshiladi."
    ],
    "answer": 2
  },
  {
    "q": "179. Google Gemini haqida quyidagi fikrlardan qaysi biri NOTO‘G‘RI hisoblanadi?",
    "options": [
      "OpenAI.",
      "Ular bir xil kompaniya tomonidan yaratilgan yoki bir xil dastur, degan fikr noto‘g‘ri.",
      "Bolalar va o‘quvchilarga raqamli xavfsizlik, maxfiylik va onlayn mas’uliyatni o‘rgatish.",
      "Gemini faqat alohida chatbot bo‘lib, Workspace ilovalari bilan integratsiyalashmaydi, degan fikr noto‘g‘ri."
    ],
    "answer": 3
  },
  {
    "q": "180. LMS (Learning Management System) atamasi o‘zbek tilida qanday tushuniladi?",
    "options": [
      "Oddiy test, trening, imtihon va tarmoq orqali test o‘tkazish rejimlari.",
      "Ta’limni boshqarish tizimi.",
      "Prezi faqat oddiy ketma-ket slaydlardan iborat va zoom funksiyasi yo‘q, degan fikr noto‘g‘ri.",
      "Katta vizual maydon bo‘ylab yaqinlashtirish va uzoqlashtirish (zoom) orqali hikoya qilish."
    ],
    "answer": 1
  },
  {
    "q": "181. LMS tizimlarining asosiy vazifasi nimadan iborat?",
    "options": [
      "O‘quv kurslarini yaratish, tarqatish, boshqarish, topshiriq va natijalarni nazorat qilish.",
      "Aqlli, kontekstni anglaydigan va sun’iy intellekt bilan integratsiyalashgan veb.",
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "Kontentga qarab dizayn va slayd joylashuvini avtomatik tartibga solishi."
    ],
    "answer": 0
  },
  {
    "q": "182. Moodle LMS tizimi haqida qaysi fikr to‘g‘ri?",
    "options": [
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar.",
      "Sayt tuzilmasi, matni va dizaynini AI yordamida tez yaratish va takomillashtirishga.",
      "Moodle — ochiq kodli, moslashtiriladigan LMS platformasi.",
      "Foydalanuvchi biznes yoki sayt haqida qisqa tavsif beradi, SI avtomatik sayt tuzilmasi va matnini yaratadi."
    ],
    "answer": 2
  },
  {
    "q": "183. Moodle tizimida talabalar o‘z ishlarini yuklab topshiradigan kurs elementi qanday ataladi?",
    "options": [
      "Assignment (Topshiriq).",
      "Reja, matn, sarlavha va slaydlar mazmunini tayyorlashga yordam beradi.",
      "Tenglik belgisi (=).",
      "Sonlarning o‘rtacha arifmetik qiymatini hisoblaydi."
    ],
    "answer": 0
  },
  {
    "q": "184. Blackboard Learn tizimi qanday turdagi mahsulot hisoblanadi?",
    "options": [
      "CapCut.",
      "Tijoriy, institutsional ta’lim uchun mo‘ljallangan LMS mahsuloti.",
      "Wordwall’da mavjud bo‘lmagan shablon; variantlarsiz aniq nomni tanlab bo‘lmaydi.",
      "SI tomonidan ishonchli ko‘ringan, ammo noto‘g‘ri yoki to‘qib chiqarilgan ma’lumot berilishi."
    ],
    "answer": 1
  },
  {
    "q": "185. Google Classroom qaysi katta tizimning tarkibiy qismi hisoblanadi?",
    "options": [
      "Mazmunning aniqligi, mualliflik huquqi, shaffoflik va yoshga moslikni tekshirish.",
      "Google Workspace for Education ekotizimining.",
      "Vazifalarni mustaqil rejalashtirib, bajaradigan va taqdimot yaratishda yordam beradigan agentik SI.",
      "AI asosidagi tasvir yaratish va tahrirlash modeli."
    ],
    "answer": 1
  },
  {
    "q": "186. Darslikdagi elektron ta'lim rivojlanishining birinchi bosqichi qaysi?",
    "options": [
      "Uzun videolardan qisqa, ijtimoiy tarmoqqa mos lavhalar ajratish.",
      "Yig‘ish → saqlash → qayta ishlash → uzatish → foydalanish.",
      "Multimedia va interaktiv elementlar, audio-video hamda animatsiyalarni o‘z ichiga olishi.",
      "Kompyuterga asoslangan elektron ta’lim (Computer-Based Training)."
    ],
    "answer": 3
  },
  {
    "q": "187. Elektron ta'limning an'anaviy ta'limga nisbatan asosiy afzalligi nimada?",
    "options": [
      "Raqamli qurilma va internetdan xavfsiz, mas’uliyatli va sog‘lom foydalanish odatlari.",
      "Interaktiv topshiriq, test va o‘quv mashqlarini yaratish hamda ulashish.",
      "Mashqning embed/HTML-kodini sahifaga joylashtirish orqali.",
      "Istalgan joydan va vaqtda o‘qish, moslashuvchanlik va resurslarga qulay kirish."
    ],
    "answer": 3
  },
  {
    "q": "188. Canvas LMS qanday texnologik yechim sifatida taqdim etiladi?",
    "options": [
      "O‘quvchi topshiriqni o‘z vaqtida va mustaqil bajaradi; o‘qituvchi natijani kuzatadi.",
      "6 ta modul: JQuiz, JCloze, JCross, JMatch, JMix va Masher.",
      "Bulutli, ochiq va moslashuvchan LMS yechimi.",
      "Fayllarni bulutda saqlash, ulashish va ularga turli qurilmalardan kirish."
    ],
    "answer": 2
  },
  {
    "q": "189. Blackboard Learn tizimining asosiy imkoniyatlaridan biri nima?",
    "options": [
      "Kurslarni boshqarish, topshiriq va testlar, baholash hamda hisobotlar.",
      "O‘quvchi topshiriqni o‘z vaqtida va mustaqil bajaradi; o‘qituvchi natijani kuzatadi.",
      "Elektron darslik, videodars, interaktiv test va elektron kurs.",
      "Matnning turli qismlaridagi bog‘lanishlarni bir vaqtda tahlil qilishga."
    ],
    "answer": 0
  },
  {
    "q": "190. Google Classroom qaysi xizmatlar bilan chambarchas integratsiyalashgan?",
    "options": [
      "Google kompaniyasining generativ SI modeli va yordamchisi.",
      "Matndan nutq yaratish va ayrim rejimlarda ovozni klonlash imkoniyatini beradi.",
      "Bir nechta Hot Potatoes mashqlarini birlashtirib, umumiy navigatsiyali to‘plam yaratish.",
      "Google Drive, Docs, Sheets, Slides, Calendar va Gmail bilan."
    ],
    "answer": 3
  },
  {
    "q": "191. Zamonaviy LMS tizimlarida SI yordamida qanday imkoniyat amalga oshiriladi?",
    "options": [
      "Odatda siqilmagan, yuqori sifatli audio format.",
      "Shaxsiylashtirilgan tavsiyalar, avtomatik baholash va chatbot yordami.",
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish.",
      "Kompyuterda bajariladigan dasturlar va buyruqlar majmuasi."
    ],
    "answer": 1
  },
  {
    "q": "192. SI (sun'iy intellekt) LMS tizimida talaba ishlarini qanday baholashga yordam beradi?",
    "options": [
      "Bilimni mustahkamlash va tushunchalar o‘rtasidagi bog‘lanishni o‘rganish.",
      "Transitions (O‘tishlar) bo‘limida.",
      "Javoblarni tahlil qilish, mezonlar asosida dastlabki baho va fikr-mulohaza berish orqali.",
      "Muhokama faolligi, mavzular va talabalar ishtirokini tahlil qilishga."
    ],
    "answer": 2
  },
  {
    "q": "193. LMS tizimidagi SI forum muhokamalarini tahlil qilishda nimaga xizmat qiladi?",
    "options": [
      "Operatsion tizim qurilma va resurslarni boshqaradi; Word esa muayyan vazifani bajaruvchi amaliy dastur.",
      "Onlayn interaktiv doska va hamkorlik vositasi.",
      "Muhokama faolligi, mavzular va talabalar ishtirokini tahlil qilishga.",
      "Transkripsiyani tinglab, imlo, ism, termin va xatolarini qo‘lda tekshirish."
    ],
    "answer": 2
  },
  {
    "q": "194. Quyidagi fikrlardan qaysi biri LMS tizimlari haqida TO‘G‘RI EMAS?",
    "options": [
      "LMS faqat fayl saqlash uchun xizmat qiladi va o‘quv jarayonini boshqarmaydi, degan fikr noto‘g‘ri.",
      "Tanlangan standart loudness darajasiga (masalan, LUFS) moslashtirishga.",
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi.",
      "1956-yil."
    ],
    "answer": 0
  },
  {
    "q": "195. SI asosidagi shaxsiylashtirilgan o‘quv tavsiyalari tizimi nimaga asoslanadi?",
    "options": [
      "Shoshiltirish, qo‘rqitish, sovrin va’da qilish yoki shubhali havola yuborish.",
      "Google Workspace asosan bulutli va brauzerda hamkorlikka yo‘naltirilgan.",
      "Talabaning natijalari, faolligi, bilim darajasi va o‘quv ehtiyojlariga.",
      "Homework rejimida o‘quvchilar belgilangan muddat ichida mustaqil va o‘z vaqtida bajaradi; Live bir vaqtda o‘tkaziladi."
    ],
    "answer": 2
  },
  {
    "q": "196. LMS tizimlariga integratsiyalashgan AI chatbotlarning asosiy vazifasi nima?",
    "options": [
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi.",
      "Hisob xavfsizligini sezilarli kuchaytiradi; parol oshkor bo‘lsa ham ikkinchi himoya qatlami qoladi.",
      "Talabalarning savollariga tezkor javob berish va o‘quv jarayonida yo‘l-yo‘riq ko‘rsatish.",
      "Mobil qurilmalar, internet oqimi va raqamli media xizmatlarida."
    ],
    "answer": 2
  },
  {
    "q": "197. Operatsion tizimning asosiy vazifasi nimadan iborat?",
    "options": [
      "Anthropic kompaniyasining sun’iy intellektli chatbotidir.",
      "A1 va B1 kataklaridagi qiymatlarni qo‘shadi.",
      "2D vektor animatsiya va interaktiv animatsiyalar yaratish uchun.",
      "Kompyuter resurslari va qurilmalarini boshqarish, dasturlar ishlashini ta’minlash."
    ],
    "answer": 3
  },
  {
    "q": "198. Quyidagi operatsion tizimlardan qaysi biri Microsoft kompaniyasi tomonidan ishlab chiqilgan?",
    "options": [
      "Windows.",
      "Nutqni avtomatik ravishda yozma matnga aylantiradi.",
      "Multimedia konteyner formati; video, audio va subtitrlarni saqlaydi.",
      "Matnni tokenlar, ya’ni kichik birliklarga ajratish jarayoni."
    ],
    "answer": 0
  },
  {
    "q": "199. macOS operatsion tizimi qaysi kompaniya mahsulotlari uchun mo‘ljallangan?",
    "options": [
      "Apple kompaniyasining Mac kompyuterlari uchun.",
      "Grammatika, imlo, tinish belgilari va yozuv uslubini tekshiradi.",
      "Interaktiv topshiriq, test va o‘quv mashqlarini yaratish hamda ulashish.",
      "Mavzu yoki matndan test savollari va javob variantlarini tez yaratish."
    ],
    "answer": 0
  },
  {
    "q": "200. Linux operatsion tizimining asosiy xususiyati nimada?",
    "options": [
      "Sonix transkripsiya va subtitrga kuchli; Otter.ai uchrashuv yozuvlari, qaydlar va hamkorlikka yo‘naltirilgan.",
      "Matnni tabiiy ovozga aylantirish, ya’ni ovozli sharh yaratish.",
      "Ochiq kodli va erkin tarqatiladigan operatsion tizim.",
      "Elektron hujjat aylanishi tizimi (EDMS)."
    ],
    "answer": 2
  },
  {
    "q": "201. Microsoft Word dasturi asosan nima uchun ishlatiladi?",
    "options": [
      "PowerPoint an’anaviy slayd muharriri; Gamma AI yordamida mazmun va dizaynni avtomatik shakllantiradi.",
      "Audio/video materialni matnni tahrirlash kabi tahrirlash imkoniyati.",
      "Matnli hujjat yaratish, tahrirlash va formatlash. Axborot tizimlari va raqamli texnologiyalar — javoblar 5",
      "O‘quv kurslarini yaratish, tarqatish, boshqarish, topshiriq va natijalarni nazorat qilish."
    ],
    "answer": 2
  },
  {
    "q": "202. Microsoft Excel dasturining asosiy imkoniyati qaysi?",
    "options": [
      "Jamoalar uchun mavzular bo‘yicha suhbat, fayl almashish va hamkorlik maydoni.",
      "Fayllarni saqlash, boshqarish va Workspace ilovalari bilan ulashish markazi.",
      "O‘qituvchi yo‘naltiradi va nazorat qiladi; talaba faol o‘rganadi; SI yordam beradi va tushuntiradi.",
      "Elektron jadvallar, formulalar, hisob-kitob va ma’lumotlarni tahlil qilish."
    ],
    "answer": 3
  },
  {
    "q": "203. Microsoft PowerPoint dasturi nima uchun mo‘ljallangan?",
    "options": [
      "Tizimni tekshirish, tozalash, himoyalash va optimallashtirish.",
      "Nutqni avtomatik ravishda yozma matnga aylantiradi.",
      "Ta’lim materiallarini taqdim etish, o‘quv jarayonini qo‘llab-quvvatlash va bilimni rivojlantirish.",
      "Slaydli taqdimotlar yaratish."
    ],
    "answer": 3
  },
  {
    "q": "204. Google Workspace xizmatlariga quyidagilardan qaysi biri kiradi?",
    "options": [
      "Mavzu yoki matndan test savollari va javob variantlarini tez yaratish.",
      "Taymer, soat, tasodifiy ism tanlash, trafik chirog‘i, shovqin o‘lchagich va ko‘rsatmalar.",
      "Google Docs, Sheets, Slides, Drive, Gmail va Calendar.",
      "JQuiz, JCloze, JCross, JMatch, JMix va Masherdan boshqa modul."
    ],
    "answer": 2
  },
  {
    "q": "205. Google Workspace dasturlarining Microsoft Office'dan asosiy farqi nimada?",
    "options": [
      "Matnni kattalashtirish, ekran o‘quvchi, klaviatura orqali boshqarish va rang kontrastini ta’minlash.",
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi.",
      "Yig‘ish → saqlash → qayta ishlash → uzatish → foydalanish.",
      "Google Workspace asosan bulutli va brauzerda hamkorlikka yo‘naltirilgan."
    ],
    "answer": 3
  },
  {
    "q": "206. ChatGPT qaysi kompaniya tomonidan yaratilgan sun'iy intellekt yordamchisi?",
    "options": [
      "So‘z yoki jumla qismlarini to‘g‘ri tartibga keltirish mashqlari.",
      "Kompyuter qurilmalarini boshqaradigan va amaliy dasturlar ishlashini ta’minlaydigan dasturlar.",
      "1943 — sun’iy neyron modeli; 1950 — Turing maqolasi; 1956 — Dartmouth konferensiyasi; 1997 — Deep Blue; 2017 — Transformer.",
      "OpenAI."
    ],
    "answer": 3
  },
  {
    "q": "207. ChatGPT asosan qanday vazifani bajaradi?",
    "options": [
      "Savollarga javob berish, matn yaratish, tushuntirish, tarjima va tahlil qilish.",
      "Taqdimot mazmuni va dizaynini tez tayyorlash, vaqtni tejash.",
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "Self-attention mexanizmi orqali matndagi so‘zlar o‘rtasidagi bog‘liqlikni aniqlashi."
    ],
    "answer": 0
  },
  {
    "q": "208. Google Gemini nima hisoblanadi?",
    "options": [
      "Google kompaniyasining generativ SI modeli va yordamchisi.",
      "Videodagi nutqni boshqa tilga tarjima qilib, lab harakatlarini moslashtirishga yordam beradi.",
      "Piksellardan.",
      "Fotosuratlar va murakkab rang o‘tishlariga ega tasvirlar uchun."
    ],
    "answer": 0
  },
  {
    "q": "209. Notion AI qanday vazifalarda yordam beradi?",
    "options": [
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi.",
      "Microsoft.",
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "Matn yozish, qayta ishlash, xulosa chiqarish, rejalashtirish va ma’lumotni tartibga solish."
    ],
    "answer": 3
  },
  {
    "q": "210. Hujjat va matnni qayta ishlashni avtomatlashtirish uchun AI platformalaridan foydalanishning asosiy afzalligi nimada?",
    "options": [
      "Kadr va ovozlarni aniq kesish, joylashtirish, sinxronlash va mayda xatolarni tuzatish.",
      "Wayground.",
      "Vaqtni tejash, takroriy ishlarni tezlashtirish va matn sifatini yaxshilash.",
      "Gmail, Docs, Sheets, Slides, Drive va boshqa Google Workspace xizmatlari."
    ],
    "answer": 2
  },
  {
    "q": "211. Operatsion tizim va amaliy dastur (masalan, Word) orasidagi asosiy farq nimada?",
    "options": [
      "Ma’lumotlarni alifbo, sana yoki son bo‘yicha tartiblash.",
      "Sonix transkripsiya va subtitrga kuchli; Otter.ai uchrashuv yozuvlari, qaydlar va hamkorlikka yo‘naltirilgan.",
      "Operatsion tizim qurilma va resurslarni boshqaradi; Word esa muayyan vazifani bajaruvchi amaliy dastur.",
      "OpenAI."
    ],
    "answer": 2
  },
  {
    "q": "212. Quyidagilardan qaysi biri ChatGPT, Gemini va Notion AI uchun TO‘G‘RI EMAS?",
    "options": [
      "Ular bir xil kompaniya tomonidan yaratilgan yoki bir xil dastur, degan fikr noto‘g‘ri.",
      "Hisob xavfsizligini sezilarli kuchaytiradi; parol oshkor bo‘lsa ham ikkinchi himoya qatlami qoladi.",
      "Elektron jadvallar, formulalar, hisob-kitob va ma’lumotlarni tahlil qilish.",
      "Vaqtni tejash, takroriy ishlarni tezlashtirish va matn sifatini yaxshilash."
    ],
    "answer": 0
  },
  {
    "q": "213. Windows, macOS va Linux operatsion tizimlarini solishtirganda, ularning litsenziya siyosati bo‘yicha asosiy farqi nimada?",
    "options": [
      "Windows va macOS mulkiy litsenziyali; Linux distributivlarining ko‘pi ochiq kodli va erkin.",
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar.",
      "Axborotni yig‘ish.",
      "Kompyuter resurslarini boshqaruvchi va foydalanuvchi bilan kompyuter o‘rtasidagi aloqani ta’minlovchi dastur."
    ],
    "answer": 0
  },
  {
    "q": "214. Elektron jadvalda SUM formulasi qo‘llanilganda nima sodir bo‘ladi?",
    "options": [
      "O‘qituvchi va o‘quvchilar uchun topshiriq berish, material ulashish, muloqot va baholash.",
      "Google kompaniyasining generativ SI modeli va yordamchisi.",
      "Formulalar va funksiyalardan. Axborot tizimlari va raqamli texnologiyalar — javoblar 4",
      "Tanlangan kataklardagi sonlarni qo‘shadi."
    ],
    "answer": 3
  },
  {
    "q": "215. Elektron jadvalda AVERAGE formulasi qo‘llanilganda nima sodir bo‘ladi?",
    "options": [
      "Tanlangan kataklardagi sonlarning o‘rtacha qiymatini hisoblaydi.",
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish.",
      "LearningApps faqat oflayn ishlaydi va interaktiv mashqlarni ulashib bo‘lmaydi, degan fikr noto‘g‘ri.",
      "Gemini faqat alohida chatbot bo‘lib, Workspace ilovalari bilan integratsiyalashmaydi, degan fikr noto‘g‘ri."
    ],
    "answer": 0
  },
  {
    "q": "216. Elektron jadvalda (Excel yoki Google Sheets) har qanday formula qaysi belgidan boshlanadi?",
    "options": [
      "Grammatika, imlo, tinish belgilari va yozuv uslubini tekshiradi.",
      "OpenAI.",
      "Tenglik belgisi (=).",
      "Foydalanuvchilar kontent yaratishi, ulashishi va o‘zaro hamkorlik qilishi mumkin bo‘lgan interaktiv veb."
    ],
    "answer": 2
  },
  {
    "q": "217. IF funksiyasi vazifasi nimadan iborat?",
    "options": [
      "Anagram.",
      "Rejalashtirish → yozish → tahrirlash → formatlash → tekshirish → saqlash.",
      "Matn, rasm, audio, video va animatsiyalar birlashtirilgan taqdimot.",
      "Shartni tekshiradi va shart rost yoki yolg‘onligiga qarab turli natija qaytaradi."
    ],
    "answer": 3
  },
  {
    "q": "218. COUNTIF funksiyasi nimani amalga oshiradi?",
    "options": [
      "Berilgan shartga mos kataklar sonini sanaydi.",
      "Matnning turli qismlaridagi bog‘lanishlarni bir vaqtda tahlil qilishga.",
      "Vaqtni tejash, takroriy ishlarni tezlashtirish va matn sifatini yaxshilash.",
      "Rasm mazmuni o‘quv maqsadiga mos, aniq va yoshga mos bo‘lishiga."
    ],
    "answer": 0
  },
  {
    "q": "219. Katta hajmdagi ma'lumotlarni tezda jamlab, qisqa xulosa jadvaliga aylantirish uchun qaysi vosita ishlatiladi?",
    "options": [
      "Pivot Table (yig‘ma jadval).",
      "Videodagi nutqni boshqa tilga tarjima qilib, lab harakatlarini moslashtirishga yordam beradi.",
      "Bilim olish, mavzuni tushunish, mashq bajarish va javoblarni tekshirish uchun.",
      "O‘quvchi topshiriqni o‘z vaqtida va mustaqil bajaradi; o‘qituvchi natijani kuzatadi."
    ],
    "answer": 0
  },
  {
    "q": "220. VLOOKUP funksiyasining asosiy vazifasi nima?",
    "options": [
      "Yig‘ish → saqlash → qayta ishlash → uzatish → foydalanish.",
      "Tanqidiy fikrlash, axborotni baholash, raqamli etika va xavfsizlikni.",
      "Katta vizual maydon bo‘ylab yaqinlashtirish va uzoqlashtirish (zoom) orqali hikoya qilish.",
      "Jadvalning birinchi ustunidan qiymat qidirib, ko‘rsatilgan ustundan mos natijani qaytaradi."
    ],
    "answer": 3
  },
  {
    "q": "221. XLOOKUP funksiyasi VLOOKUP'dan qaysi muhim jihati bilan farq qiladi?",
    "options": [
      "Katak manzilini formulani ko‘chirishda o‘zgarmas saqlash (absolyut murojaat).",
      "SCORM formatida (masalan, SCORM 1.2 yoki SCORM 2004).",
      "Taqdimot yoki dizayn uchun shablon va maketni avtomatik taklif qilish.",
      "XLOOKUP istalgan yo‘nalishda qidirishi, aniq moslikni odatda standart qo‘llashi va moslashuvchanligi bilan farq qiladi."
    ],
    "answer": 3
  },
  {
    "q": "222. Microsoft Excel'dagi Copilot asosan nima uchun mo‘ljallangan?",
    "options": [
      "Matnning turli qismlaridagi bog‘lanishlarni bir vaqtda tahlil qilishga.",
      "Ma’lumotlarni tahlil qilish, formula yaratish, tushuntirish va jadval bilan ishlashni yengillashtirish.",
      "Javoblarni tahlil qilish, mezonlar asosida dastlabki baho va fikr-mulohaza berish orqali.",
      "Vazifalarni mustaqil rejalashtirib, bajaradigan va taqdimot yaratishda yordam beradigan agentik SI."
    ],
    "answer": 1
  },
  {
    "q": "223. Excel Copilot foydalanuvchiga formula yozishda qanday yordam beradi?",
    "options": [
      "Tabiiy tilda vazifani tavsiflash orqali formula taklif qiladi yoki yaratadi.",
      "Ko‘p tanlovli va qisqa javobli viktorina/testlar yaratish.",
      "LearningApps faqat oflayn ishlaydi va interaktiv mashqlarni ulashib bo‘lmaydi, degan fikr noto‘g‘ri.",
      "Kompyuterda test yaratish, o‘tkazish va natijalarni baholash."
    ],
    "answer": 0
  },
  {
    "q": "224. Google Sheets'dagi Gemini AI foydalanuvchiga nimada yordam beradi?",
    "options": [
      "Interaktiv test va so‘rovnomalar yaratish.",
      "Axborotni yig‘ish.",
      "Oddiy test, trening, imtihon va tarmoq orqali test o‘tkazish rejimlari.",
      "Jadval yaratish, formulalar yozish, ma’lumotlarni tahlil qilish va xulosalar chiqarishga."
    ],
    "answer": 3
  },
  {
    "q": "225. Gemini Google Sheets'da noto‘g‘ri (buzilgan) formulaga nisbatan qanday ishlaydi?",
    "options": [
      "Google Docs, Sheets, Slides, Drive, Gmail va Calendar.",
      "XLOOKUP istalgan yo‘nalishda qidirishi, aniq moslikni odatda standart qo‘llashi va moslashuvchanligi bilan farq qiladi.",
      "Sinfni boshqarish, o‘quvchilarni qo‘shish va ularning natijalarini kuzatish.",
      "Formulani tushuntirish va uni tuzatish uchun taklif berishi mumkin; natijani tekshirish zarur."
    ],
    "answer": 3
  },
  {
    "q": "226. Microsoft Power BI asosan qaysi maqsadda ishlatiladigan vosita hisoblanadi?",
    "options": [
      "Ma’lumotlarni tahlil qilish va interaktiv hisobot hamda dashboardlar yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 6",
      "Bulutda ishlash, real vaqt rejimida hamkorlik va avtomatik saqlash.",
      "Tanqidiy yondashish, ishonchli manbalar bilan tekshirish va xatolarni aniqlash.",
      "Hujjatning bir xil ko‘rinishini ta’minlaydi va formatlashni tezlashtiradi."
    ],
    "answer": 0
  },
  {
    "q": "227. Power BI'dagi Copilot (AI yordamchi) foydalanuvchiga qaysi imkoniyatni taqdim etadi?",
    "options": [
      "Ta’lim uchun ijtimoiy tarmoq va LMSga o‘xshash platforma sifatida tanilgan.",
      "Jamoaviy doska, aqliy xarita, diagramma va loyiha rejalashtirish.",
      "Tabiiy til orqali hisobot yaratish, ma’lumotlarni izohlash va tahlil qilish.",
      "Matnni ovoz chiqarib o‘qish (text-to-speech)."
    ],
    "answer": 2
  },
  {
    "q": "228. Quyidagilardan qaysi biri Microsoft Excel Copilot haqida TO‘G‘RI EMAS?",
    "options": [
      "Copilot har doim mutlaqo xatosiz natija beradi yoki inson tekshiruvi kerak emas, degan fikr noto‘g‘ri.",
      "Matnni tabiiy ovozga aylantirish, ya’ni ovozli sharh yaratish.",
      "PowerPoint an’anaviy slayd muharriri; Gamma AI yordamida mazmun va dizaynni avtomatik shakllantiradi.",
      "Brauzer va server o‘rtasida ma’lumot almashish qoidalarini belgilaydi; HTTPS shifrlashni ham ta’minlaydi."
    ],
    "answer": 0
  },
  {
    "q": "229. Excel Copilot, Google Sheets AI va Power BI AI uchun umumiy bo‘lgan yo‘nalish nimada ko‘rinadi?",
    "options": [
      "Ma’lumotlarni AI yordamida tahlil qilish, formulalar va xulosalarni tezlashtirish.",
      "Internet xavfsizligi va raqamli fuqarolikni o‘yin orqali o‘rgatuvchi interaktiv platforma.",
      "Audio va videodagi nutqni matnga transkripsiya qilish.",
      "Google Workspace for Education ekotizimining."
    ],
    "answer": 0
  },
  {
    "q": "230. Formuladagi \"$\" belgisi (masalan, $A$1) qaysi maqsadda ishlatiladi?",
    "options": [
      "Matndan nutq yaratish va ayrim rejimlarda ovozni klonlash imkoniyatini beradi.",
      "Katak manzilini formulani ko‘chirishda o‘zgarmas saqlash (absolyut murojaat).",
      "O‘qituvchilar va ta’lim sohasi mutaxassislari.",
      "Uchrashuvda qatnashish yoki yozuv/transkript va xulosa olishni avtomatlashtirishi mumkin."
    ],
    "answer": 1
  },
  {
    "q": "231. Microsoft PowerPoint dasturi asosan qanday maqsadda ishlatiladi?",
    "options": [
      "1943 — sun’iy neyron modeli; 1950 — Turing maqolasi; 1956 — Dartmouth konferensiyasi; 1997 — Deep Blue; 2017 — Transformer.",
      "Interaktiv test va so‘rovnomalar yaratish.",
      "Berilgan shartga mos kataklar sonini sanaydi.",
      "Slaydli taqdimot yaratish va namoyish etish."
    ],
    "answer": 3
  },
  {
    "q": "232. Canva platformasi nima uchun mashhur?",
    "options": [
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "Frames Per Second — bir soniyada ko‘rsatiladigan kadrlar soni.",
      "Masshtablanganda sifatini yo‘qotmaydigan vektor grafik format.",
      "Tayyor shablonlar, qulay grafik dizayn vositalari va hamkorlik imkoniyatlari bilan."
    ],
    "answer": 3
  },
  {
    "q": "233. Gamma.app platformasi nima uchun ishlatiladi?",
    "options": [
      "Tanqidiy yondashish, ishonchli manbalar bilan tekshirish va xatolarni aniqlash.",
      "AI yordamida matn yoki g‘oyadan taqdimot va vizual hujjat yaratish.",
      "Interaktiv ta’lim mashqlarini yaratish va ulashish platformasi.",
      "Noto‘g‘ri javobdan keyin izoh yoki qayta urinishga yo‘naltiruvchi tarmoqlanish."
    ],
    "answer": 1
  },
  {
    "q": "234. Prezi taqdimot platformasining asosiy xususiyati nimada?",
    "options": [
      "Ma’lumotlarni alifbo, sana yoki son bo‘yicha tartiblash.",
      "Axborotni raqamli shaklda yaratish, qayta ishlash, saqlash va uzatish texnologiyalari.",
      "Katta vizual maydon bo‘ylab yaqinlashtirish va uzoqlashtirish (zoom) orqali hikoya qilish.",
      "OpenAI."
    ],
    "answer": 2
  },
  {
    "q": "235. ChatGPT taqdimot tayyorlashda ko‘pincha qaysi vazifani bajaradi?",
    "options": [
      "Reja, matn, sarlavha va slaydlar mazmunini tayyorlashga yordam beradi.",
      "Ma’lumotlarni grafik shaklda ko‘rsatish va taqqoslash uchun.",
      "Axborotni yig‘ish.",
      "3D modelni renderlab rasm yoki video formatida eksport qilish mumkin."
    ],
    "answer": 0
  },
  {
    "q": "236. Canva'dagi Magic Design funksiyasi nimani avtomatlashtiradi?",
    "options": [
      "Google hisobi; ta’lim muassasasida Google Workspace for Education hisobi ham ishlatiladi.",
      "Taqdimot yoki dizayn uchun shablon va maketni avtomatik taklif qilish.",
      "6 ta modul: JQuiz, JCloze, JCross, JMatch, JMix va Masher.",
      "Odatda siqilmagan, yuqori sifatli audio format."
    ],
    "answer": 1
  },
  {
    "q": "237. PowerPoint'da slaydlar orasidagi animatsion o‘tishlar qaysi bo‘limda sozlanadi?",
    "options": [
      "Onlayn matnli hujjat yaratish, tahrirlash va hamkorlikda ishlash.",
      "HTML formatidagi veb-sahifa/mashq sifatida.",
      "Kiruvchi ma’lumotlar, og‘irliklar, bias va aktivatsiya funksiyasi.",
      "Transitions (O‘tishlar) bo‘limida."
    ],
    "answer": 3
  },
  {
    "q": "238. Quyidagilardan qaysi biri an'anaviy slaydli taqdimot dasturi hisoblanadi?",
    "options": [
      "Muayyan fan yoki mavzu uchun mo‘ljallangan elektron materiallar va topshiriqlar majmuasi.",
      "Bo‘sh joylarni to‘ldirish mashqlari.",
      "Microsoft PowerPoint.",
      "Matndan avtomatik test savollari, viktorina va javob variantlarini yaratadi."
    ],
    "answer": 2
  },
  {
    "q": "239. Gamma.app'da taqdimot yaratishning odatiy boshlang‘ich usuli qanday?",
    "options": [
      "Notijorat ta’lim tashkiloti.",
      "Axborot-kommunikatsiya texnologiyalari.",
      "Assignment (Topshiriq).",
      "Mavzu yoki matnli prompt kiritib, AI orqali taqdimot yaratish."
    ],
    "answer": 3
  },
  {
    "q": "240. PowerPoint, Prezi va Gamma kabi vositalarning umumiy jihati nimada?",
    "options": [
      "Zoom, Google Meet va Microsoft Teams kabi uchrashuv xizmatlari.",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "Axborotni vizual taqdim etish va slayd/taqdimot tayyorlash uchun ishlatiladi.",
      "1943 — sun’iy neyron modeli; 1950 — Turing maqolasi; 1956 — Dartmouth konferensiyasi; 1997 — Deep Blue; 2017 — Transformer."
    ],
    "answer": 2
  },
  {
    "q": "241. Prezi'dagi \"zoom-asosidagi\" (zooming) taqdimot usuli an'anaviy slaydlardan nimasi bilan farq qiladi?",
    "options": [
      "Berilgan statik rasm asosida harakatlanuvchi video yaratadi. Axborot tizimlari va raqamli texnologiyalar — javoblar 10",
      "O‘quv maqsadi va auditoriya ehtiyojlarini aniqlash.",
      "Prezi slaydlar ketma-ketligi o‘rniga yagona maydon bo‘ylab zoom va harakatdan foydalanadi.",
      "Havolani bosmaslik; yuboruvchini mustaqil tekshirish va rasmiy saytga alohida kirish."
    ],
    "answer": 2
  },
  {
    "q": "242. Canva AI platformasida taqdimot tayyorlashda foydalanuvchi odatda nima qiladi?",
    "options": [
      "Ko‘p tanlovli va qisqa javobli viktorina/testlar yaratish.",
      "Mavzu yoki matn kiritadi, AI taklif qilgan dizaynni tanlaydi va tahrirlaydi.",
      "Tabiiy til orqali hisobot yaratish, ma’lumotlarni izohlash va tahlil qilish.",
      "Matnni kiritish, tahrirlash va saqlash uchun mo‘ljallangan dastur."
    ],
    "answer": 1
  },
  {
    "q": "243. ChatGPT va Gamma.app kabi AI vositalarining taqdimot sohasidagi umumiy afzalligi nimada?",
    "options": [
      "Ovoz tebranishlarini raqamli ko‘rinishda ifodalovchi ma’lumot.",
      "Notijorat ta’lim tashkiloti.",
      "Kompyuterning ma’lumotlardan o‘rganib, tajriba asosida natija chiqarish qobiliyati.",
      "Taqdimot mazmuni va dizaynini tez tayyorlash, vaqtni tejash."
    ],
    "answer": 3
  },
  {
    "q": "244. Quyidagilardan qaysi biri Prezi haqida TO‘G‘RI EMAS?",
    "options": [
      "Prezi faqat oddiy ketma-ket slaydlardan iborat va zoom funksiyasi yo‘q, degan fikr noto‘g‘ri.",
      "Yann LeCun, Yoshua Bengio va Geoffrey Hinton.",
      "Tayyor videoni kerakli format, sifat va o‘lchamda fayl qilib chiqarish.",
      "6 ta modul: JQuiz, JCloze, JCross, JMatch, JMix va Masher."
    ],
    "answer": 0
  },
  {
    "q": "245. An'anaviy PowerPoint bilan AI-asosidagi Gamma.app o‘rtasidagi asosiy farq nimada?",
    "options": [
      "O‘qituvchi boshqaruvida barcha ishtirokchilar bir vaqtda test ishlaydi.",
      "PowerPoint an’anaviy slayd muharriri; Gamma AI yordamida mazmun va dizaynni avtomatik shakllantiradi.",
      "OpenAI.",
      "SI tomonidan ishonchli ko‘ringan, ammo noto‘g‘ri yoki to‘qib chiqarilgan ma’lumot berilishi."
    ],
    "answer": 1
  },
  {
    "q": "246. Taqdimot yaratishda AI platformalaridan (Gamma, Canva AI, ChatGPT) foydalanishning asosiy maqsadi nima?",
    "options": [
      "Slaydli taqdimot yaratish va hamkorlikda tahrirlash.",
      "Matndan avtomatik test savollari, viktorina va javob variantlarini yaratadi.",
      "Taqdimotni tezroq, samaraliroq va sifatliroq yaratish.",
      "Dars rejalari, matnlar, topshiriqlar, savollar va o‘quv materiallarini tayyorlashga."
    ],
    "answer": 2
  },
  {
    "q": "247. Quyidagilardan qaysi biri AI yordamida avtomatik taqdimot yoki dizayn yaratuvchi platforma EMAS?",
    "options": [
      "An’anaviy matn muharriri yoki oddiy kalkulyator.",
      "AI asosidagi tasvir yaratish va tahrirlash modeli.",
      "Tabiiy til orqali hisobot yaratish, ma’lumotlarni izohlash va tahlil qilish.",
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi."
    ],
    "answer": 0
  },
  {
    "q": "248. Hot Potatoes dasturida yaratilgan mashqlar odatda qanday ko‘rinishda saqlanadi?",
    "options": [
      "Notijorat ta’lim tashkiloti.",
      "4 ta: texnik ko‘nikmalar, axborot savodxonligi, raqamli etika va raqamli xavfsizlik.",
      "HTML formatidagi veb-sahifa/mashq sifatida.",
      "Onlayn so‘rovnoma, test va ma’lumot yig‘ish shakllarini yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 11"
    ],
    "answer": 2
  },
  {
    "q": "249. Hot Potatoes dasturida mashq yaratishning to‘g‘ri ketma-ketligi qaysi?",
    "options": [
      "Matnni kiritish, tahrirlash va saqlash uchun mo‘ljallangan dastur.",
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "Elektron jadvallar, formulalar, hisob-kitob va ma’lumotlarni tahlil qilish.",
      "Modulni tanlash → savol va javoblarni kiritish → sozlash → mashqni yaratish/saqlash → HTML sifatida eksport qilish."
    ],
    "answer": 3
  },
  {
    "q": "250. Hot Potatoes dasturi asosan qaysi maqsadda ishlatiladi?",
    "options": [
      "Til o‘rgatish uchun interaktiv mashqlar va testlar yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 7",
      "Nutqni tanish aniqligi, tezligi va turli tillarni qo‘llab-quvvatlashini yaxshiladi.",
      "Mavzu yoki matn kiritadi, AI taklif qilgan dizaynni tanlaydi va tahrirlaydi.",
      "Odatda siqilmagan, yuqori sifatli audio format."
    ],
    "answer": 0
  },
  {
    "q": "251. QuizGecko yoki Questgen kabi vositalarga matn kiritilganda ular nima qiladi?",
    "options": [
      "Yig‘ish → saqlash → qayta ishlash → uzatish → foydalanish.",
      "Matndan avtomatik test savollari, viktorina va javob variantlarini yaratadi.",
      "Text-to-video yoki image-to-video AI vositasi.",
      "Internet orqali veb-sayt va veb-ilovalarni yaratish hamda ishlatish texnologiyalari."
    ],
    "answer": 1
  },
  {
    "q": "252. Hot Potatoes to‘plami Masher bilan birga nechta moduldan iborat?",
    "options": [
      "6 ta modul: JQuiz, JCloze, JCross, JMatch, JMix va Masher.",
      "Elektron darslik, videodars, interaktiv test va elektron kurs.",
      "Jadval yaratish, formulalar yozish, ma’lumotlarni tahlil qilish va xulosalar chiqarishga.",
      "Tizimni tekshirish, tozalash, himoyalash va optimallashtirish."
    ],
    "answer": 0
  },
  {
    "q": "253. QuizGecko xizmati nima uchun ishlatiladi?",
    "options": [
      "Dasturlash kodini yozmasdan yoki juda kam kod bilan ilova va sayt yaratish.",
      "Bir nechta javob tanlanadigan (multiple selection) savol turida.",
      "Operatsion tizim qurilma va resurslarni boshqaradi; Word esa muayyan vazifani bajaruvchi amaliy dastur.",
      "Matndan test va viktorina savollarini avtomatik yaratish."
    ],
    "answer": 3
  },
  {
    "q": "254. Midjourney va Leonardo.ai qanday turdagi sun'iy intellekt vositalariga kiradi?",
    "options": [
      "Raqamli savodxonlik, axborot bilan ishlash, texnik ko‘nikmalar, raqamli etika va xavfsizlik.",
      "Matn tavsifidan tasvir yaratuvchi generativ AI vositalari.",
      "Windows va macOS mulkiy litsenziyali; Linux distributivlarining ko‘pi ochiq kodli va erkin.",
      "Axborotni raqamli shaklda yaratish, qayta ishlash, saqlash va uzatish texnologiyalari."
    ],
    "answer": 1
  },
  {
    "q": "255. OpusClip vositasi qaysi vazifani bajaradi?",
    "options": [
      "Matnni kiritish, tahrirlash va saqlash uchun mo‘ljallangan dastur.",
      "Sinfni boshqarish, o‘quvchilarni qo‘shish va ularning natijalarini kuzatish.",
      "Operatsion tizim qurilma va resurslarni boshqaradi; Word esa muayyan vazifani bajaruvchi amaliy dastur.",
      "Uzun videolardan qisqa, ijtimoiy tarmoqqa mos lavhalar ajratish."
    ],
    "answer": 3
  },
  {
    "q": "256. Hot Potatoes dasturida JQuiz moduli qaysi mashq turini yaratish uchun mo‘ljallangan?",
    "options": [
      "Berilgan shartga mos kataklar sonini sanaydi.",
      "Ko‘p tanlovli va qisqa javobli viktorina/testlar yaratish.",
      "Brauzer va server o‘rtasida ma’lumot almashish qoidalarini belgilaydi; HTTPS shifrlashni ham ta’minlaydi.",
      "Google tomonidan ishlab chiqilgan generativ sun’iy intellekt modeli va yordamchisi."
    ],
    "answer": 1
  },
  {
    "q": "257. Hot Potatoes dasturida JCloze moduli asosan qaysi mashq turini yaratadi?",
    "options": [
      "Bo‘sh joylarni to‘ldirish mashqlari.",
      "Donald Hebb.",
      "Fotosuratlar va murakkab rang o‘tishlariga ega tasvirlar uchun.",
      "Jamoalar uchun mavzular bo‘yicha suhbat, fayl almashish va hamkorlik maydoni."
    ],
    "answer": 0
  },
  {
    "q": "258. Hot Potatoes dasturida JCross moduli yordamida qaysi mashq turi yaratiladi?",
    "options": [
      "Mavzu yoki matndan test savollari va javob variantlarini tez yaratish.",
      "Krossvord mashqlari.",
      "Self-attention mexanizmi orqali matndagi so‘zlar o‘rtasidagi bog‘liqlikni aniqlashi.",
      "Til o‘rgatish uchun interaktiv mashqlar va testlar yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 7"
    ],
    "answer": 1
  },
  {
    "q": "259. Hot Potatoes dasturida JMatch moduli nimani yaratish uchun ishlatiladi?",
    "options": [
      "Gmail, Docs, Sheets, Slides, Drive va boshqa Google Workspace xizmatlari.",
      "Moslashtirish, juftliklarni topish mashqlari.",
      "Tabiiy tilda vazifani tavsiflash orqali formula taklif qiladi yoki yaratadi.",
      "O‘qituvchi yo‘naltiradi va nazorat qiladi; talaba faol o‘rganadi; SI yordam beradi va tushuntiradi."
    ],
    "answer": 1
  },
  {
    "q": "260. Hot Potatoes dasturida JMix moduli qaysi mashq turini shakllantiradi?",
    "options": [
      "Bulutda hujjat yaratish, tahrirlash va real vaqtda hamkorlik qilish.",
      "Interaktiv ta’lim mashqlarini yaratish va ulashish platformasi.",
      "AI yaratgan tasvir/video har doim haqiqiy va xatosiz bo‘ladi, deb hisoblash noto‘g‘ri.",
      "So‘z yoki jumla qismlarini to‘g‘ri tartibga keltirish mashqlari."
    ],
    "answer": 3
  },
  {
    "q": "261. Hot Potatoes dasturidagi Masher vositasining vazifasi nimadan iborat?",
    "options": [
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "Bir nechta Hot Potatoes mashqlarini birlashtirib, umumiy navigatsiyali to‘plam yaratish.",
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida.",
      "Jadvalning birinchi ustunidan qiymat qidirib, ko‘rsatilgan ustundan mos natijani qaytaradi."
    ],
    "answer": 1
  },
  {
    "q": "262. Hot Potatoes dasturi birinchi navbatda qaysi yo‘nalish mutaxassislari uchun mo‘ljallangan?",
    "options": [
      "Avtomatik tarjima, matn yaratish, tahrirlash va kontekstni tushunish imkoniyatlarini.",
      "Smartfonlar, planshetlar va mobil ta’lim ilovalari.",
      "Kompyuter resurslarini boshqaruvchi va foydalanuvchi bilan kompyuter o‘rtasidagi aloqani ta’minlovchi dastur.",
      "O‘qituvchilar va ta’lim sohasi mutaxassislari."
    ],
    "answer": 3
  },
  {
    "q": "263. Quyidagilardan qaysi biri Hot Potatoes dasturining moduli EMAS?",
    "options": [
      "Oynalar, belgilar, menyular va tugmalar orqali boshqarish interfeysi.",
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi.",
      "Savollar va javoblarning to‘g‘riligi, aniqligi hamda mosligini tekshirish.",
      "JQuiz, JCloze, JCross, JMatch, JMix va Masherdan boshqa modul."
    ],
    "answer": 3
  },
  {
    "q": "264. 4-amaliy mashg‘ulotda Questgen vositasi qanday vazifa uchun tilga olingan?",
    "options": [
      "Gmail, Docs, Sheets, Slides, Drive va boshqa Google Workspace xizmatlari.",
      "Matndan avtomatik test savollari va viktorinalar yaratish.",
      "Mavzu yoki matnli prompt kiritib, AI orqali taqdimot yaratish.",
      "Tanqidiy yondashish, ishonchli manbalar bilan tekshirish va xatolarni aniqlash."
    ],
    "answer": 1
  },
  {
    "q": "265. iSpring QuizMaker dasturi nima uchun mo‘ljallangan?",
    "options": [
      "O‘yinlashtirilgan testlar, jonli musobaqa va tezkor fikr-mulohaza.",
      "Nutq ovozini tozalab, shovqinni kamaytirish va ovozni studiya sifatiga yaqinlashtirish.",
      "Interaktiv test va so‘rovnomalar yaratish.",
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish."
    ],
    "answer": 2
  },
  {
    "q": "266. iSpring QuizMaker dasturidagi baholanadigan test (Graded Quiz) nimasi bilan ajralib turadi?",
    "options": [
      "Sonlar yig‘indisini hisoblaydi.",
      "Turli qurilma va brauzerlarda to‘g‘ri ishlashi, tez yuklanishi va xavfsiz bo‘lishi.",
      "Tanqidiy fikrlash, axborotni baholash, raqamli etika va xavfsizlikni.",
      "To‘g‘ri/noto‘g‘ri javoblar ball bilan baholanadi va natija hisoblanadi."
    ],
    "answer": 3
  },
  {
    "q": "267. Wordwall.net'dagi chop etiladigan (printable) variant nima imkonini beradi?",
    "options": [
      "Slaydli taqdimot yaratish va hamkorlikda tahrirlash.",
      "Kod yozmasdan oddiy veb-sayt yaratish.",
      "SI yordamida virtual boshlovchi yoki avatar ishtirokidagi video yaratish. Axborot tizimlari va raqamli texnologiyalar 6",
      "Onlayn mashqni qog‘ozga chiqarib, internet bo‘lmaganda ham ishlatish."
    ],
    "answer": 3
  },
  {
    "q": "268. Wordwall.net platformasida o‘qituvchilar asosan nimalarni yaratishlari mumkin?",
    "options": [
      "Interaktiv o‘yinlar, viktorinalar, testlar va mashqlar.",
      "Formula ko‘chirilganda katak manzili o‘zgarmaydi.",
      "Matn tavsifidan tasvir yaratish va mavjud tasvirlarni tahrirlash.",
      "Brauzer va server o‘rtasida ma’lumot almashish qoidalarini belgilaydi; HTTPS shifrlashni ham ta’minlaydi."
    ],
    "answer": 0
  },
  {
    "q": "269. DALL·E AI modeli qaysi kompaniya tomonidan yaratilgan?",
    "options": [
      "Smartfonlar, planshetlar va mobil ta’lim ilovalari.",
      "Fotosuratlar va murakkab rang o‘tishlariga ega tasvirlar uchun.",
      "Warren McCulloch va Walter Pitts.",
      "OpenAI."
    ],
    "answer": 3
  },
  {
    "q": "270. DALL·E AI modeli asosan nima uchun ishlatiladi?",
    "options": [
      "Text-to-video; masalan, Runway.",
      "Runway kabi image-to-video AI vositasi.",
      "To‘g‘ri/noto‘g‘ri javoblar ball bilan baholanadi va natija hisoblanadi.",
      "Matn tavsifidan tasvir yaratish va mavjud tasvirlarni tahrirlash."
    ],
    "answer": 3
  },
  {
    "q": "271. BookWidgets platformasi o‘qituvchilarga nima imkonini beradi?",
    "options": [
      "Microsoft PowerPoint.",
      "Muhokama faolligi, mavzular va talabalar ishtirokini tahlil qilishga.",
      "Bolalar va o‘smirlarga.",
      "Interaktiv topshiriq, test va o‘quv mashqlarini yaratish hamda ulashish."
    ],
    "answer": 3
  },
  {
    "q": "272. AI Quiz Generator kabi vositalar o‘qituvchiga qanday yordam beradi?",
    "options": [
      "Kompyuter yordamida tasvirlarni yaratish, tahrirlash va qayta ishlash sohasi.",
      "Mavzu yoki matndan test savollari va javob variantlarini tez yaratish.",
      "Slayd dizayni yoki elektron jadval formulalarini yaratish Auphonic funksiyasi emas.",
      "Tasvir yaratish/tahrirlashda yuqori sifat va promptga mos vizual natija berishi bilan."
    ],
    "answer": 1
  },
  {
    "q": "273. iSpring QuizMaker dasturida tayyor testni qaysi formatda LMS tizimiga yuklash mumkin?",
    "options": [
      "Ta’lim materiallarini taqdim etish, o‘quv jarayonini qo‘llab-quvvatlash va bilimni rivojlantirish.",
      "SCORM formatida (masalan, SCORM 1.2 yoki SCORM 2004).",
      "Taqdimot mazmuni va dizaynini tez tayyorlash, vaqtni tejash.",
      "MyTestStudent."
    ],
    "answer": 1
  },
  {
    "q": "274. Wordwall.net platformasidagi \"Switch\" funksiyasi nima uchun ishlatiladi?",
    "options": [
      "Matndan nutq yaratish va ayrim rejimlarda ovozni klonlash imkoniyatini beradi.",
      "Matn yoki mavzudan test savollari va viktorinalar yaratish.",
      "Berilgan statik rasm asosida harakatlanuvchi video yaratadi. Axborot tizimlari va raqamli texnologiyalar — javoblar 10",
      "Bitta mashqni boshqa shablonga yoki o‘yin turiga o‘tkazish."
    ],
    "answer": 3
  },
  {
    "q": "275. Wordwall.net platformasida so‘z harflarini aralashtirib beradigan mashq turi qaysi?",
    "options": [
      "Anagram.",
      "Krossvord mashqlari.",
      "Hisobot, natijalar paneli (dashboard) va o‘quvchilar statistikasi.",
      "Warren McCulloch va Walter Pitts."
    ],
    "answer": 0
  },
  {
    "q": "276. AI yordamida yaratilgan savollarni test platformasiga joylashtirishdan oldin nima qilish shart? Axborot tizimlari va raqamli texnologiyalar — javoblar 8",
    "options": [
      "Text-to-video yoki image-to-video AI vositasi.",
      "Markazlashmagan internet, blokcheyn va foydalanuvchi ma’lumotlari ustidan nazorat bilan.",
      "Shoshiltirish, qo‘rqitish, sovrin va’da qilish yoki shubhali havola yuborish.",
      "Savollar va javoblarning to‘g‘riligi, aniqligi hamda mosligini tekshirish."
    ],
    "answer": 3
  },
  {
    "q": "277. Gemini qaysi Google xizmatlari bilan chambarchas integratsiyalashgan?",
    "options": [
      "Odatda siqilmagan, yuqori sifatli audio format.",
      "Gmail, Docs, Sheets, Slides, Drive va boshqa Google Workspace xizmatlari.",
      "Axborotni yig‘ish.",
      "Matnni kattalashtirish, ekran o‘quvchi, klaviatura orqali boshqarish va rang kontrastini ta’minlash."
    ],
    "answer": 1
  },
  {
    "q": "278. Claude va Gemini kabi AI modellar o‘qituvchilarga nimada yordam beradi?",
    "options": [
      "Bir soniyada audio signal necha marta o‘lchanishini bildiradi.",
      "Google tomonidan ishlab chiqilgan generativ sun’iy intellekt modeli va yordamchisi.",
      "Google Docs, Sheets, Slides, Drive, Gmail va Calendar.",
      "Dars rejalari, matnlar, topshiriqlar, savollar va o‘quv materiallarini tayyorlashga."
    ],
    "answer": 3
  },
  {
    "q": "279. iSpring QuizMaker dasturida noto‘g‘ri javob bergan o‘quvchi qanday tarmoqlanish imkoniyatiga ega bo‘ladi?",
    "options": [
      "Noto‘g‘ri javobdan keyin izoh yoki qayta urinishga yo‘naltiruvchi tarmoqlanish.",
      "Microsoft Word, Google Docs va LibreOffice Writer.",
      "Matematika, tabiiy fanlar, iqtisodiyot, tarix, informatika va boshqa fanlar bo‘yicha bepul darslar va mashqlar.",
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida."
    ],
    "answer": 0
  },
  {
    "q": "280. Quyidagilardan qaysi biri iSpring QuizMaker haqida TO‘G‘RI EMAS?",
    "options": [
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "iSpring QuizMaker faqat video montaj uchun ishlatiladi, degan fikr noto‘g‘ri.",
      "Microsoft Word, Excel, PowerPoint, Outlook va Teams.",
      "Bilim olish, mavzuni tushunish, mashq bajarish va javoblarni tekshirish uchun."
    ],
    "answer": 1
  },
  {
    "q": "281. DALL·E yordamida til mashqi uchun rasm yaratishda nimaga e'tibor berish kerak?",
    "options": [
      "O‘yinlashtirilgan testlar, jonli musobaqa va tezkor fikr-mulohaza.",
      "Windows va macOS mulkiy litsenziyali; Linux distributivlarining ko‘pi ochiq kodli va erkin.",
      "Transkripsiyani tinglab, imlo, ism, termin va xatolarini qo‘lda tekshirish.",
      "Rasm mazmuni o‘quv maqsadiga mos, aniq va yoshga mos bo‘lishiga."
    ],
    "answer": 3
  },
  {
    "q": "282. MyTest dasturi asosan qanday maqsadda ishlatiladi?",
    "options": [
      "Kontentni masofadan tarqatish, o‘quvchini kuzatish va natijalarni baholashni osonlashtirish.",
      "Sinfni boshqarish, o‘quvchilarni qo‘shish va ularning natijalarini kuzatish.",
      "Image-to-video yoki text-to-video kabi AI video yaratish funksiyalari.",
      "Kompyuterda test yaratish, o‘tkazish va natijalarni baholash."
    ],
    "answer": 3
  },
  {
    "q": "283. LearningApps.org qanday turdagi platforma hisoblanadi?",
    "options": [
      "Talabaning natijalari, faolligi, bilim darajasi va o‘quv ehtiyojlariga.",
      "Interaktiv ta’lim mashqlarini yaratish va ulashish platformasi.",
      "CapCut.",
      "Kadr va ovozlarni aniq kesish, joylashtirish, sinxronlash va mayda xatolarni tuzatish."
    ],
    "answer": 1
  },
  {
    "q": "284. MyTest tizimida testni yaratish va tahrirlash uchun qaysi modul ishlatiladi?",
    "options": [
      "MyTestEditor.",
      "Edmodo xizmati 2022-yilda yopilgan, platforma faol xizmat ko‘rsatmaydi.",
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar.",
      "1956-yil."
    ],
    "answer": 0
  },
  {
    "q": "285. LearningApps.org‘da o‘qituvchi sinf (class) hisobini yaratganda qanday imkoniyatga ega bo‘ladi?",
    "options": [
      "Parol, login, bank yoki boshqa maxfiy ma’lumotlarni qo‘lga kiritish.",
      "AI yaratgan tasvir/video har doim haqiqiy va xatosiz bo‘ladi, deb hisoblash noto‘g‘ri.",
      "Sinfni boshqarish, o‘quvchilarni qo‘shish va ularning natijalarini kuzatish.",
      "Odatda siqilmagan, yuqori sifatli audio format."
    ],
    "answer": 2
  },
  {
    "q": "286. MyTest tizimida testni amalda topshirish (ishlash) uchun qaysi modul ishlatiladi?",
    "options": [
      "MyTestStudent.",
      "Sun’iy intellekt yordamida taqdimot yaratish.",
      "Piksellardan.",
      "Multimedia va interaktiv elementlar, audio-video hamda animatsiyalarni o‘z ichiga olishi."
    ],
    "answer": 0
  },
  {
    "q": "287. LearningApps.org‘dan foydalanish uchun nima talab qilinadi?",
    "options": [
      "Internet va veb-brauzer; mashqlarni yaratish/saqlash uchun hisob ochish foydali.",
      "Bilimni mustahkamlash va tushunchalar o‘rtasidagi bog‘lanishni o‘rganish.",
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "Sonlarning o‘rtacha arifmetik qiymatini hisoblaydi."
    ],
    "answer": 0
  },
  {
    "q": "288. MyTest va LearningApps.org orasidagi asosiy farq nimada?",
    "options": [
      "Audio fayllarni avtomatik tozalash, ovoz balandligini tenglashtirish va qayta ishlash.",
      "A1 va B1 kataklaridagi qiymatlarni qo‘shadi.",
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "MyTest — kompyuterga o‘rnatiladigan test tizimi; LearningApps — onlayn interaktiv mashqlar platformasi."
    ],
    "answer": 3
  },
  {
    "q": "289. MyTest dasturida qanday javob turlari kiritilishi mumkin?",
    "options": [
      "Inson aqliga xos vazifalarni bajarishga qodir kompyuter tizimlari va texnologiyalari.",
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar.",
      "Krossvord mashqlari.",
      "ML — mashinaviy o‘rganishning keng sohasi; DL — ko‘p qatlamli neyron tarmoqlariga asoslangan turi."
    ],
    "answer": 1
  },
  {
    "q": "290. LearningApps.org‘da juftliklarni moslashtirish kabi mashqlar odatda qaysi maqsadda qo‘llaniladi?",
    "options": [
      "Zararli yoki fishing saytlar haqida ogohlantirish va xavfli sahifalardan himoya qilish.",
      "Inson miyasidagi biologik neyronlar faoliyatidan.",
      "Bilimni mustahkamlash va tushunchalar o‘rtasidagi bog‘lanishni o‘rganish.",
      "Kod yozmasdan veb-sayt yaratish va nashr etish."
    ],
    "answer": 2
  },
  {
    "q": "291. MyTest tizimida (MyTestServer orqali) test natijalari o‘qituvchiga qanday yetkaziladi?",
    "options": [
      "ML — mashinaviy o‘rganishning keng sohasi; DL — ko‘p qatlamli neyron tarmoqlariga asoslangan turi.",
      "Tarmoq orqali MyTestServerga yuboriladi va o‘qituvchi natijalarni ko‘radi.",
      "John McCarthy.",
      "Sun’iy intellektga qiziqish va moliyalashtirish kamaygan davr."
    ],
    "answer": 1
  },
  {
    "q": "292. LearningApps.org‘da yaratilgan mashqni boshqa veb-sahifaga joylashtirish imkoniyati qanday amalga oshiriladi?",
    "options": [
      "Mashqning embed/HTML-kodini sahifaga joylashtirish orqali.",
      "Prezi faqat oddiy ketma-ket slaydlardan iborat va zoom funksiyasi yo‘q, degan fikr noto‘g‘ri.",
      "Bilim olish, mavzuni tushunish, mashq bajarish va javoblarni tekshirish uchun.",
      "Katta hajmdagi elektron matnlar korpusi va real til ma’lumotlariga."
    ],
    "answer": 0
  },
  {
    "q": "293. MyTest dasturida bitta savolga bir nechta to‘g‘ri javobni belgilash imkoniyati qaysi savol turida mavjud?",
    "options": [
      "Javoblarni tahlil qilish, mezonlar asosida dastlabki baho va fikr-mulohaza berish orqali.",
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi.",
      "Frames Per Second — bir soniyada ko‘rsatiladigan kadrlar soni.",
      "Bir nechta javob tanlanadigan (multiple selection) savol turida."
    ],
    "answer": 3
  },
  {
    "q": "294. LearningApps.org haqida quyidagi fikrlardan qaysi biri TO‘G‘RI EMAS?",
    "options": [
      "LearningApps faqat oflayn ishlaydi va interaktiv mashqlarni ulashib bo‘lmaydi, degan fikr noto‘g‘ri.",
      "Fotosuratlar va murakkab rang o‘tishlariga ega tasvirlar uchun.",
      "Mazmunning aniqligi, mualliflik huquqi, shaffoflik va yoshga moslikni tekshirish.",
      "Microsoft Word, Excel va PowerPoint kabi amaliy dasturlar."
    ],
    "answer": 0
  },
  {
    "q": "295. MyTest dasturida test o‘tkazishning qaysi rejimlari darslikda keltirilgan?",
    "options": [
      "Oddiy test, trening, imtihon va tarmoq orqali test o‘tkazish rejimlari.",
      "Krossvord mashqlari.",
      "Audio fayllarni avtomatik tozalash, ovoz balandligini tenglashtirish va qayta ishlash.",
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi."
    ],
    "answer": 0
  },
  {
    "q": "296. MyTest tizimida MyTestServer moduli asosan qaysi vazifani bajaradi?",
    "options": [
      "Ikkalasi ham jamoaviy hamkorlik, g‘oyalarni yig‘ish va vizual tarzda ulashishga xizmat qiladi.",
      "Uzun videolardan qisqa, ijtimoiy tarmoqqa mos lavhalar ajratish.",
      "Fayllarni bulutda saqlash, ulashish va ularga turli qurilmalardan kirish.",
      "Tarmoq orqali testlarni tarqatish, topshirish va natijalarni yig‘ish."
    ],
    "answer": 3
  },
  {
    "q": "297. LearningApps.org‘da boshqa foydalanuvchilar yaratgan tayyor mashqlarni darsda ishlatishdan oldin nima tavsiya etiladi?",
    "options": [
      "Matnning turli qismlaridagi bog‘lanishlarni bir vaqtda tahlil qilishga.",
      "Mazmuni, javoblari, tili va texnik ishlashini tekshirish.",
      "Fayl hajmini kamaytirish uchun audio ma’lumotni ixchamlashtirish.",
      "Google."
    ],
    "answer": 1
  },
  {
    "q": "298. ChatGPT kabi AI platformalarining til mashqlari yaratishdagi asosiy afzalligi nimada?",
    "options": [
      "Matnli hujjat yaratish, tahrirlash va formatlash. Axborot tizimlari va raqamli texnologiyalar — javoblar 5",
      "Turli daraja va mavzuga mos mashqlarni tez va moslashuvchan yaratish.",
      "Adobe After Effects va Adobe Premiere Pro kabi dasturlar.",
      "SCORM formatida (masalan, SCORM 1.2 yoki SCORM 2004)."
    ],
    "answer": 1
  },
  {
    "q": "299. Wordwall.net platformasining asosiy vazifasi nimadan iborat?",
    "options": [
      "AI avatarlar yordamida taqdimotchi ishtirokidagi video yaratish.",
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "iSpring QuizMaker faqat video montaj uchun ishlatiladi, degan fikr noto‘g‘ri.",
      "Ta’lim materiallarini taqdim etish, o‘quv jarayonini qo‘llab-quvvatlash va bilimni rivojlantirish."
    ],
    "answer": 1
  },
  {
    "q": "300. Wordwall.net'da \"Match up\" (Mos keltirish) shabloni nimani anglatadi?",
    "options": [
      "MyTestEditor.",
      "Savol va javob juftliklarini moslashtirish mashqi.",
      "Tanlangan standart loudness darajasiga (masalan, LUFS) moslashtirishga.",
      "Mavzu yoki matn kiritadi, AI taklif qilgan dizaynni tanlaydi va tahrirlaydi."
    ],
    "answer": 1
  },
  {
    "q": "301. Wordwall.net'da \"Anagram\" shabloni qaysi ko‘nikmani mashq qilish uchun mo‘ljallangan?",
    "options": [
      "So‘z harflarini to‘g‘ri tartibga keltirish, imlo va lug‘atni mashq qilish. Axborot tizimlari va raqamli texnologiyalar — javoblar 9",
      "Tayyor shablonlar, qulay grafik dizayn vositalari va hamkorlik imkoniyatlari bilan.",
      "Tanlangan standart loudness darajasiga (masalan, LUFS) moslashtirishga.",
      "Markazlashmagan internet, blokcheyn va foydalanuvchi ma’lumotlari ustidan nazorat bilan."
    ],
    "answer": 0
  },
  {
    "q": "302. Wordwall.net'da gapdagi bo‘sh joyni so‘z bilan to‘ldirish mashqi qaysi shablonga tegishli?",
    "options": [
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi.",
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish.",
      "Missing word (bo‘sh joyni to‘ldirish) shabloni.",
      "LearningApps faqat oflayn ishlaydi va interaktiv mashqlarni ulashib bo‘lmaydi, degan fikr noto‘g‘ri."
    ],
    "answer": 2
  },
  {
    "q": "303. LearningApps.org platformasi nima uchun yaratilgan?",
    "options": [
      "Interaktiv o‘quv mashqlarini yaratish, ulashish va ishlatish uchun.",
      "Tabiiy til orqali hisobot yaratish, ma’lumotlarni izohlash va tahlil qilish.",
      "Microsoft Word, Google Docs va LibreOffice Writer.",
      "Matnni kattalashtirish, ekran o‘quvchi, klaviatura orqali boshqarish va rang kontrastini ta’minlash."
    ],
    "answer": 0
  },
  {
    "q": "304. Wordwall'dagi topshiriq (assignment) rejimi talabalar uchun nimani ta'minlaydi?",
    "options": [
      "ML — mashinaviy o‘rganishning keng sohasi; DL — ko‘p qatlamli neyron tarmoqlariga asoslangan turi.",
      "Kod yozmasdan oddiy veb-sayt yaratish.",
      "Axborotni vizual taqdim etish va slayd/taqdimot tayyorlash uchun ishlatiladi.",
      "O‘quvchi topshiriqni o‘z vaqtida va mustaqil bajaradi; o‘qituvchi natijani kuzatadi."
    ],
    "answer": 3
  },
  {
    "q": "305. Quizizz (hozirgi nomi Wayground) platformasi ta'lim jarayonida qaysi xususiyati bilan ajralib turadi?",
    "options": [
      "Jadvalning birinchi ustunidan qiymat qidirib, ko‘rsatilgan ustundan mos natijani qaytaradi.",
      "Kompyuterning ma’lumotlardan o‘rganib, tajriba asosida natija chiqarish qobiliyati.",
      "Harakatlanuvchi grafik elementlar va animatsion dizayn.",
      "O‘yinlashtirilgan testlar, jonli musobaqa va tezkor fikr-mulohaza."
    ],
    "answer": 3
  },
  {
    "q": "306. Quizizz'da test o‘tkazishning \"live\" (jonli) rejimi nimani nazarda tutadi?",
    "options": [
      "Hisob xavfsizligini sezilarli kuchaytiradi; parol oshkor bo‘lsa ham ikkinchi himoya qatlami qoladi.",
      "O‘qituvchi boshqaruvida barcha ishtirokchilar bir vaqtda test ishlaydi.",
      "XLOOKUP istalgan yo‘nalishda qidirishi, aniq moslikni odatda standart qo‘llashi va moslashuvchanligi bilan farq qiladi.",
      "Hisobot, natijalar paneli (dashboard) va o‘quvchilar statistikasi."
    ],
    "answer": 1
  },
  {
    "q": "307. Wordwall AI funksiyasining asosiy afzalligi nimada?",
    "options": [
      "Matn yoki mavzudan avtomatik mashq va savollar yaratib, tayyorlash vaqtini qisqartiradi.",
      "Jamoaviy doska, aqliy xarita, diagramma va loyiha rejalashtirish.",
      "Shaxsiylashtirilgan tavsiyalar, avtomatik baholash va chatbot yordami.",
      "Moodle — ochiq kodli, moslashtiriladigan LMS platformasi."
    ],
    "answer": 0
  },
  {
    "q": "308. Quizizz platformasining hozirgi nomi qaysi?",
    "options": [
      "Wayground.",
      "IBM Deep Blue shaxmat dasturi jahon chempioni Garri Kasparovni mag‘lub etdi.",
      "Mavzu yoki matnli prompt kiritib, AI orqali taqdimot yaratish.",
      "Noto‘g‘ri javobdan keyin izoh yoki qayta urinishga yo‘naltiruvchi tarmoqlanish."
    ],
    "answer": 0
  },
  {
    "q": "309. Quizizz AI funksiyasidan foydalanganda o‘qituvchi savollarni qanday tezroq tuzishi mumkin?",
    "options": [
      "Sun’iy neyronning dastlabki matematik modelini taklif qilishgan.",
      "Mavzu yoki matnni kiritib, AI taklif qilgan savollarni tahrirlash orqali.",
      "Interaktiv o‘quv mashqlarini yaratish, ulashish va ishlatish uchun.",
      "iSpring QuizMaker faqat video montaj uchun ishlatiladi, degan fikr noto‘g‘ri."
    ],
    "answer": 1
  },
  {
    "q": "310. LearningApps.org‘da tayyor mashqni boshqa foydalanuvchi o‘z ehtiyojiga moslab o‘zgartirishi uchun qaysi imkoniyat mavjud?",
    "options": [
      "Onlayn matnli hujjat yaratish, tahrirlash va hamkorlikda ishlash.",
      "Google.",
      "Reja, matn, sarlavha va slaydlar mazmunini tayyorlashga yordam beradi.",
      "“Similar activities” yoki nusxa olib tahrirlash imkoniyati."
    ],
    "answer": 3
  },
  {
    "q": "311. Onlayn o‘quv kurslari yaratish platformalarining umumiy afzalligi nimada deb hisoblanadi?",
    "options": [
      "Kontentni masofadan tarqatish, o‘quvchini kuzatish va natijalarni baholashni osonlashtirish.",
      "To‘g‘ri/noto‘g‘ri javoblar ball bilan baholanadi va natija hisoblanadi.",
      "Ma’lumotlarni tartibli va tushunarli ro‘yxat shaklida ko‘rsatadi.",
      "Rol, vazifa, kontekst, format va cheklovlar."
    ],
    "answer": 0
  },
  {
    "q": "312. Quizizz'dagi \"Homework\" (uyga vazifa) rejimi qaysi xususiyati bilan \"Live\" rejimdan farqlanadi?",
    "options": [
      "Piksellardan.",
      "Alan Turing. Axborot tizimlari va raqamli texnologiyalar 4",
      "Homework rejimida o‘quvchilar belgilangan muddat ichida mustaqil va o‘z vaqtida bajaradi; Live bir vaqtda o‘tkaziladi.",
      "Yann LeCun, Yoshua Bengio va Geoffrey Hinton."
    ],
    "answer": 2
  },
  {
    "q": "313. Quyidagilardan qaysi biri Wordwall.net'ning haqiqiy shablonlari qatoriga KIRMAYDI?",
    "options": [
      "Wordwall’da mavjud bo‘lmagan shablon; variantlarsiz aniq nomni tanlab bo‘lmaydi.",
      "Interaktiv topshiriq, test va o‘quv mashqlarini yaratish hamda ulashish.",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "Google Workspace asosan bulutli va brauzerda hamkorlikka yo‘naltirilgan."
    ],
    "answer": 0
  },
  {
    "q": "314. Wordwall, LearningApps va Quizizz kabi platformalarda o‘qituvchi natijalarni kuzatish uchun odatda nimadan foydalanadi?",
    "options": [
      "Rasmning rang, o‘lcham, yorqinlik, kontrast va boshqa xususiyatlarini o‘zgartirish.",
      "Microsoft Word, Excel va PowerPoint.",
      "Tayyor shablonlar, qulay grafik dizayn vositalari va hamkorlik imkoniyatlari bilan.",
      "Hisobot, natijalar paneli (dashboard) va o‘quvchilar statistikasi."
    ],
    "answer": 3
  },
  {
    "q": "315. Quyidagilardan qaysi biri AI (sun'iy intellekt) asosidagi mashq generatsiyasi uchun TO‘G‘RI EMAS?",
    "options": [
      "MyTest — kompyuterga o‘rnatiladigan test tizimi; LearningApps — onlayn interaktiv mashqlar platformasi.",
      "AI yordamida video yaratish, generatsiya va video tahrirlash.",
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "AI yaratgan savollarni tekshirmasdan darhol baholashga qo‘yish to‘g‘ri emas."
    ],
    "answer": 3
  },
  {
    "q": "316. HeyGen platformasi asosan qanday vazifa uchun mo‘ljallangan?",
    "options": [
      "Ta’limni boshqarish tizimi.",
      "AI avatarlar yordamida taqdimotchi ishtirokidagi video yaratish.",
      "ChatGPT, Google Gemini, Claude va Llama.",
      "Tayyor videoni kerakli format, sifat va o‘lchamda fayl qilib chiqarish."
    ],
    "answer": 1
  },
  {
    "q": "317. Runway platformasi qaysi sohada ixtisoslashgan?",
    "options": [
      "Video va audioni transkript matnini tahrirlash orqali montaj qilish.",
      "Sun’iy neyronning dastlabki matematik modelini taklif qilishgan.",
      "AI yordamida video yaratish, generatsiya va video tahrirlash.",
      "Anagram."
    ],
    "answer": 2
  },
  {
    "q": "318. Google Gemini grafik loyiha jarayonida ko‘pincha qaysi vazifada yordam beradi?",
    "options": [
      "G‘oya, matn, tasvir konsepsiyasi va dizayn variantlarini ishlab chiqishda.",
      "Transitions (O‘tishlar) bo‘limida.",
      "Turli daraja va mavzuga mos mashqlarni tez va moslashuvchan yaratish.",
      "Nutqni tanish aniqligi, tezligi va turli tillarni qo‘llab-quvvatlashini yaxshiladi."
    ],
    "answer": 0
  },
  {
    "q": "319. Nano Banana 2 asosan qaysi turdagi model hisoblanadi?",
    "options": [
      "Kompyuter resurslarini boshqaruvchi va foydalanuvchi bilan kompyuter o‘rtasidagi aloqani ta’minlovchi dastur.",
      "AI asosidagi tasvir yaratish va tahrirlash modeli.",
      "Tabiiy til orqali hisobot yaratish, ma’lumotlarni izohlash va tahlil qilish.",
      "Slaydli taqdimot yaratish va namoyish etish."
    ],
    "answer": 1
  },
  {
    "q": "320. HeyGen'da foydalanuvchi o‘z shaxsiy ovozi va qiyofasiga ega avatar yaratish uchun nima qiladi?",
    "options": [
      "O‘z qiyofasi va ovozidan foydalanish uchun avatar/voice clone yaratish jarayonidan o‘tadi va kerakli rozilikni beradi.",
      "Axborotni vizual taqdim etish va slayd/taqdimot tayyorlash uchun ishlatiladi.",
      "Mazmuni, javoblari, tili va texnik ishlashini tekshirish.",
      "Taymer, soat, tasodifiy ism tanlash, trafik chirog‘i, shovqin o‘lchagich va ko‘rsatmalar."
    ],
    "answer": 0
  },
  {
    "q": "321. Runway rasmiy mahsulot imkoniyatlari qatorida qaysi funksiya ko‘rsatilgan?",
    "options": [
      "Matn asosida slaydlar yaratish, mazmunni tartiblash va dizayn taklif qilish.",
      "Image-to-video yoki text-to-video kabi AI video yaratish funksiyalari.",
      "Alan Turing. Axborot tizimlari va raqamli texnologiyalar 4",
      "Pivot Table (yig‘ma jadval)."
    ],
    "answer": 1
  },
  {
    "q": "322. Google Gemini va Nano Banana 2 ni animatsion rolik loyihasida qaysi bosqichda qo‘llash tavsiya etiladi?",
    "options": [
      "Audio/video materialni matnni tahrirlash kabi tahrirlash imkoniyati.",
      "Bepul versiyada ayrim funksiyalar cheklangan; internetga bog‘liqlik ham bo‘lishi mumkin.",
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida.",
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish."
    ],
    "answer": 2
  },
  {
    "q": "323. Nano Banana 2 yaratgan tasvirni animatsiya qilish uchun odatda qaysi vosita tavsiya etiladi?",
    "options": [
      "Matnni ovoz chiqarib o‘qish (text-to-speech).",
      "iSpring Suite yoki H5P kabi SCORM/xAPI qo‘llovchi vositalar; ular LMSga kurs natijalarini uzatishi mumkin.",
      "Runway kabi image-to-video AI vositasi.",
      "Matnni kiritish, tahrirlash va saqlash uchun mo‘ljallangan dastur."
    ],
    "answer": 2
  },
  {
    "q": "324. HeyGen'ning \"Video Translate\" funksiyasi nima qiladi?",
    "options": [
      "Videodagi nutqni boshqa tilga tarjima qilib, lab harakatlarini moslashtirishga yordam beradi.",
      "Internet orqali o‘zaro bog‘langan veb-sahifalar va resurslar tizimi.",
      "Google Workspace for Education ekotizimining.",
      "Uzun, murakkab, taxmin qilish qiyin va har bir hisob uchun alohida bo‘lishi kerak."
    ],
    "answer": 0
  },
  {
    "q": "325. Runway platformasidagi \"image-to-video\" funksiyasi nima qiladi?",
    "options": [
      "Berilgan statik rasm asosida harakatlanuvchi video yaratadi. Axborot tizimlari va raqamli texnologiyalar — javoblar 10",
      "Google Drive, Docs, Sheets, Slides, Calendar va Gmail bilan.",
      "Matn yaratish, tahlil qilish, xulosa chiqarish va ish jarayonlarini tezlashtirishga yordam beradi.",
      "Aqlli, kontekstni anglaydigan va sun’iy intellekt bilan integratsiyalashgan veb."
    ],
    "answer": 0
  },
  {
    "q": "326. Matn tavsifidan harakatlanuvchi video lavha yaratish qanday ataladi va ko‘pincha qaysi vosita misol bo‘ladi?",
    "options": [
      "O‘quvchi topshiriqni o‘z vaqtida va mustaqil bajaradi; o‘qituvchi natijani kuzatadi.",
      "Onlayn so‘rovnoma, test va ma’lumot yig‘ish shakllarini yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 11",
      "Tarmoq orqali testlarni tarqatish, topshirish va natijalarni yig‘ish.",
      "Text-to-video; masalan, Runway."
    ],
    "answer": 3
  },
  {
    "q": "327. Darslikka ko‘ra, Nano Banana 2 qaysi jihati bilan ajralib turadi?",
    "options": [
      "Google Drive orqali fayl yoki hujjat havolasini ulashish.",
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar.",
      "Audio/video materialni matnni tahrirlash kabi tahrirlash imkoniyati.",
      "Tasvir yaratish/tahrirlashda yuqori sifat va promptga mos vizual natija berishi bilan."
    ],
    "answer": 3
  },
  {
    "q": "328. Darslikdagi tavsiyaga ko‘ra, agar matn yoki tasvirdan qisqa video lavha kerak bo‘lsa, qaysi turdagi vosita tanlanishi maqsadga muvofiq?",
    "options": [
      "Matnni kiritish, tahrirlash va saqlash uchun mo‘ljallangan dastur.",
      "Rasm mazmuni o‘quv maqsadiga mos, aniq va yoshga mos bo‘lishiga.",
      "Internet orqali veb-sayt va veb-ilovalarni yaratish hamda ishlatish texnologiyalari.",
      "Text-to-video yoki image-to-video AI vositasi."
    ],
    "answer": 3
  },
  {
    "q": "329. Quyidagilardan qaysi biri HeyGen, Runway va Nano Banana 2 uchun TO‘G‘RI EMAS?",
    "options": [
      "Bu vositalarning barchasi bir xil vazifani bajaradi, degan fikr noto‘g‘ri; ularning vazifalari farq qiladi.",
      "Uzun, murakkab, taxmin qilish qiyin va har bir hisob uchun alohida bo‘lishi kerak.",
      "Piksellardan.",
      "Taxminan 70% (darslikdagi ko‘rsatkich bo‘yicha)."
    ],
    "answer": 0
  },
  {
    "q": "330. SI yordamida yaratilgan video materiallardan ta'limda foydalanishda qaysi talab muhim?",
    "options": [
      "Til o‘rgatish uchun interaktiv mashqlar va testlar yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 7",
      "Nutq ovozini tozalab, shovqinni kamaytirish va ovozni studiya sifatiga yaqinlashtirish.",
      "Ikkalasi ham jamoaviy hamkorlik, g‘oyalarni yig‘ish va vizual tarzda ulashishga xizmat qiladi.",
      "Mazmunning aniqligi, mualliflik huquqi, shaffoflik va yoshga moslikni tekshirish."
    ],
    "answer": 3
  },
  {
    "q": "331. HeyGen'ning ovozli funksiyasi haqida qaysi ma'lumot to‘g‘ri?",
    "options": [
      "Slayd dizayni yoki elektron jadval formulalarini yaratish Auphonic funksiyasi emas.",
      "Mavzu yoki matnni kiritib, AI taklif qilgan savollarni tahrirlash orqali.",
      "iSpring Suite yoki H5P kabi SCORM/xAPI qo‘llovchi vositalar; ular LMSga kurs natijalarini uzatishi mumkin.",
      "Matndan nutq yaratish va ayrim rejimlarda ovozni klonlash imkoniyatini beradi."
    ],
    "answer": 3
  },
  {
    "q": "332. Quyidagilardan qaysi biri AI video va tasvir platformalaridan foydalanishda TO‘G‘RI EMAS?",
    "options": [
      "AI yaratgan tasvir/video har doim haqiqiy va xatosiz bo‘ladi, deb hisoblash noto‘g‘ri.",
      "Sinfni boshqarish, o‘quvchilarni qo‘shish va ularning natijalarini kuzatish.",
      "Nuqta, chiziq, egri chiziq, geometrik shakl va konturlar.",
      "Fotosuratlar va murakkab rang o‘tishlariga ega tasvirlar uchun."
    ],
    "answer": 0
  },
  {
    "q": "333. Auphonic xizmatining asosiy vazifasi nimadan iborat?",
    "options": [
      "Audio fayllarni avtomatik tozalash, ovoz balandligini tenglashtirish va qayta ishlash.",
      "Savol va shakl mazmunini yaratish yoki takomillashtirishni tezlashtirishga.",
      "Odatda siqilmagan, yuqori sifatli audio format.",
      "Berilgan statik rasm asosida harakatlanuvchi video yaratadi. Axborot tizimlari va raqamli texnologiyalar — javoblar 10"
    ],
    "answer": 0
  },
  {
    "q": "334. Sonix xizmati nima uchun ishlatiladi?",
    "options": [
      "SI o‘qituvchini to‘liq almashtiradi va inson nazoratiga ehtiyoj qolmaydi, degan fikr.",
      "Bu vositalarning barchasi bir xil vazifani bajaradi, degan fikr noto‘g‘ri; ularning vazifalari farq qiladi.",
      "Audio va videodagi nutqni matnga transkripsiya qilish.",
      "Bolalar va o‘smirlarga."
    ],
    "answer": 2
  },
  {
    "q": "335. Otter.ai qaysi sohada, ayniqsa, mashhur xizmat hisoblanadi?",
    "options": [
      "Mazmunning aniqligi, mualliflik huquqi, shaffoflik va yoshga moslikni tekshirish.",
      "Homework rejimida o‘quvchilar belgilangan muddat ichida mustaqil va o‘z vaqtida bajaradi; Live bir vaqtda o‘tkaziladi.",
      "Video va audioni transkript matnini tahrirlash orqali montaj qilish.",
      "Uchrashuv va suhbatlarni yozib olish, transkripsiya va qaydlar yaratish."
    ],
    "answer": 3
  },
  {
    "q": "336. Adobe Podcast Enhance xizmati audio yozuvda asosan nimaga yordam beradi?",
    "options": [
      "Savol va javob juftliklarini moslashtirish mashqi.",
      "Mavzu yoki matn kiritadi, AI taklif qilgan dizaynni tanlaydi va tahrirlaydi.",
      "Inson aqliga xos vazifalarni bajarishga qodir kompyuter tizimlari va texnologiyalari.",
      "Nutq ovozini tozalab, shovqinni kamaytirish va ovozni studiya sifatiga yaqinlashtirish."
    ],
    "answer": 3
  },
  {
    "q": "337. ElevenLabs xizmatining asosiy vazifasi qaysi javobda to‘g‘ri ko‘rsatilgan?",
    "options": [
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish.",
      "Google Drive orqali fayl yoki hujjat havolasini ulashish.",
      "Tanlangan kataklardagi sonlarni qo‘shadi."
    ],
    "answer": 0
  },
  {
    "q": "338. Auphonic xizmatida loudness normalization funksiyasi nimaga asoslanadi?",
    "options": [
      "Tabiiy til orqali hisobot yaratish, ma’lumotlarni izohlash va tahlil qilish.",
      "Rasmning rang, o‘lcham, yorqinlik, kontrast va boshqa xususiyatlarini o‘zgartirish.",
      "Tanlangan standart loudness darajasiga (masalan, LUFS) moslashtirishga.",
      "Rejalashtirish → yozish → tahrirlash → formatlash → tekshirish → saqlash."
    ],
    "answer": 2
  },
  {
    "q": "339. Auphonic'ning Adaptive Leveler funksiyasi nimani bajaradi?",
    "options": [
      "Ovoz balandligidagi farqlarni avtomatik muvozanatlashtiradi.",
      "Microsoft Word, Excel va PowerPoint.",
      "Kompyuterning ma’lumotlardan o‘rganib, tajriba asosida natija chiqarish qobiliyati.",
      "Fayllarni bulutda saqlash, ulashish va ularga turli qurilmalardan kirish."
    ],
    "answer": 0
  },
  {
    "q": "340. Whisper yordamida olingan transkripsiyani darsda ishlatishdan oldin nima qilinadi?",
    "options": [
      "Uzun videolardan qisqa, ijtimoiy tarmoqqa mos lavhalar ajratish.",
      "SI tomonidan ishonchli ko‘ringan, ammo noto‘g‘ri yoki to‘qib chiqarilgan ma’lumot berilishi.",
      "Transkripsiyani tinglab, imlo, ism, termin va xatolarini qo‘lda tekshirish.",
      "O‘quv kurslarini yaratish, tarqatish, boshqarish, topshiriq va natijalarni nazorat qilish."
    ],
    "answer": 2
  },
  {
    "q": "341. Sonix transkriptidan subtitr tayyorlashda qaysi fayl formatlari qo‘llab-quvvatlanadi?",
    "options": [
      "Bepul versiyada ayrim funksiyalar cheklangan; internetga bog‘liqlik ham bo‘lishi mumkin.",
      "Berilgan shartga mos kataklar sonini sanaydi.",
      "1956-yil.",
      "SRT va VTT kabi subtitr formatlari."
    ],
    "answer": 3
  },
  {
    "q": "342. Otter.ai'dagi \"Otter Assistant\" funksiyasi uchrashuvda nima qiladi?",
    "options": [
      "Ta’limni boshqarish tizimi.",
      "Microsoft Word, Google Docs va LibreOffice Writer.",
      "Uchrashuvda qatnashish yoki yozuv/transkript va xulosa olishni avtomatlashtirishi mumkin.",
      "Axborotni yig‘ish, saqlash, qayta ishlash, uzatish va undan foydalanishni o‘rganadi."
    ],
    "answer": 2
  },
  {
    "q": "343. Otter.ai qaysi xizmatlar bilan to‘g‘ridan-to‘g‘ri integratsiyaga ega, deb ko‘rsatilgan?",
    "options": [
      "Zoom, Google Meet va Microsoft Teams kabi uchrashuv xizmatlari.",
      "Rasmning rang, o‘lcham, yorqinlik, kontrast va boshqa xususiyatlarini o‘zgartirish.",
      "Tarmoq orqali MyTestServerga yuboriladi va o‘qituvchi natijalarni ko‘radi.",
      "Bilim olish, mavzuni tushunish, mashq bajarish va javoblarni tekshirish uchun."
    ],
    "answer": 0
  },
  {
    "q": "344. HeyGen vositasi ta'limiy video tayyorlashda qanday imkoniyat beradi?",
    "options": [
      "Bulutda ishlash, real vaqt rejimida hamkorlik va avtomatik saqlash.",
      "AI avatar va ovozli taqdimotchi yordamida o‘quv videolari yaratish.",
      "Brauzer va server o‘rtasida ma’lumot almashish qoidalarini belgilaydi; HTTPS shifrlashni ham ta’minlaydi.",
      "Fayllarni saqlash, boshqarish va Workspace ilovalari bilan ulashish markazi."
    ],
    "answer": 1
  },
  {
    "q": "345. Descript vositasining o‘ziga xos afzalligi nimada?",
    "options": [
      "So‘z yoki jumla qismlarini to‘g‘ri tartibga keltirish mashqlari.",
      "Video va audioni transkript matnini tahrirlash orqali montaj qilish.",
      "Elektron jadvallar, hisob-kitoblar, formulalar va ma’lumotlar tahlili.",
      "Moodle — ochiq kodli, moslashtiriladigan LMS platformasi."
    ],
    "answer": 1
  },
  {
    "q": "346. Auphonic va Adobe Podcast Enhance o‘rtasidagi asosiy farq nimada?",
    "options": [
      "1960–1970-yillardagi kompyuter grafikasi rivojlanish bosqichida.",
      "Auphonic audio ishlab chiqarishni kengroq avtomatlashtiradi; Adobe Podcast Enhance asosan nutq sifatini yaxshilash va shovqinni kamaytirishga yo‘naltirilgan.",
      "Talabaning natijalari, faolligi, bilim darajasi va o‘quv ehtiyojlariga.",
      "AI avatar va ovozli taqdimotchi yordamida o‘quv videolari yaratish."
    ],
    "answer": 1
  },
  {
    "q": "347. Sonix va Otter.ai orasidagi asosiy farqni qaysi javob to‘g‘ri tavsiflaydi?",
    "options": [
      "Matn yoki mavzudan test savollari va viktorinalar yaratish.",
      "Interaktiv o‘quv o‘yinlari, testlar va mashqlar yaratish.",
      "OpenAI.",
      "Sonix transkripsiya va subtitrga kuchli; Otter.ai uchrashuv yozuvlari, qaydlar va hamkorlikka yo‘naltirilgan."
    ],
    "answer": 3
  },
  {
    "q": "348. Quyidagilardan qaysi biri Auphonic xizmatining funksiyasi EMAS?",
    "options": [
      "iSpring Suite yoki H5P kabi SCORM/xAPI qo‘llovchi vositalar; ular LMSga kurs natijalarini uzatishi mumkin.",
      "Wordwall’da mavjud bo‘lmagan shablon; variantlarsiz aniq nomni tanlab bo‘lmaydi.",
      "Slayd dizayni yoki elektron jadval formulalarini yaratish Auphonic funksiyasi emas.",
      "Jamoaviy chat va tezkor xabar almashish."
    ],
    "answer": 2
  },
  {
    "q": "349. Renderforest vositasi asosan qaysi vazifani bajarishga mo‘ljallangan, deb ta'kidlanadi?",
    "options": [
      "Tayyor shablonlar yordamida video, animatsiya, logo va grafik materiallar yaratish.",
      "MyTestEditor.",
      "Tayyor javobni berish o‘rniga savollar berib, o‘quvchini fikrlashga yo‘naltiruvchi murabbiy uslubida.",
      "Matndan avtomatik test savollari va viktorinalar yaratish."
    ],
    "answer": 0
  },
  {
    "q": "350. Google Forms xizmati asosan nima maqsadda ishlatiladi?",
    "options": [
      "Moodle, Blackboard, Canvas va Google Classroom.",
      "Onlayn so‘rovnoma, test va ma’lumot yig‘ish shakllarini yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 11",
      "Bir sayt buzilsa, shu parol ishlatilgan boshqa hisoblar ham xavf ostida qoladi.",
      "Veb-sahifalarni saqlaydi va foydalanuvchi so‘roviga javoban taqdim etadi."
    ],
    "answer": 1
  },
  {
    "q": "351. classroomscreen.com veb-sayti nima uchun mo‘ljallangan?",
    "options": [
      "Matn yoki mavzudan test savollari va viktorinalar yaratish.",
      "AI avatar va ovozli taqdimotchi yordamida o‘quv videolari yaratish.",
      "Katta ma’lumotlar, kuchli GPUlar va chuqur neyron tarmoqlar rivojlanishi bilan.",
      "Dars xonasidagi ekran uchun taymer, tasodifiy ism tanlash, shovqin o‘lchagich va boshqa sinf vositalari."
    ],
    "answer": 3
  },
  {
    "q": "352. Grammarly xizmati qanday vazifani bajaradi?",
    "options": [
      "Wayground.",
      "Grammatika, imlo, tinish belgilari va yozuv uslubini tekshiradi.",
      "Mualliflik huquqi, aloqa, manzil, qo‘shimcha havolalar va pastki navigatsiya.",
      "MyTestEditor."
    ],
    "answer": 1
  },
  {
    "q": "353. Google Docs xizmatining asosiy xususiyati nimada?",
    "options": [
      "O‘z qiyofasi va ovozidan foydalanish uchun avatar/voice clone yaratish jarayonidan o‘tadi va kerakli rozilikni beradi.",
      "Audio va videodagi nutqni matnga transkripsiya qilish.",
      "Bulutda hujjat yaratish, tahrirlash va real vaqtda hamkorlik qilish.",
      "Kompyuterga asoslangan elektron ta’lim (Computer-Based Training)."
    ],
    "answer": 2
  },
  {
    "q": "354. Padlet xizmati o‘qituvchilarga nima imkonini beradi?",
    "options": [
      "Nuqta, chiziq, egri chiziq, geometrik shakl va konturlar.",
      "Notijorat ta’lim tashkiloti.",
      "Raqamli doska/pinboardda g‘oya, matn, rasm, havola va fayllarni ulashish.",
      "Assignment (Topshiriq)."
    ],
    "answer": 2
  },
  {
    "q": "355. Miro xizmati qaysi turdagi ishlar uchun qo‘llaniladi?",
    "options": [
      "Jamoaviy doska, aqliy xarita, diagramma va loyiha rejalashtirish.",
      "Uzun videolardan qisqa, ijtimoiy tarmoqqa mos lavhalar ajratish.",
      "Mazmunning aniqligi, mualliflik huquqi, shaffoflik va yoshga moslikni tekshirish.",
      "Sahifaning asosiy matni, maqolalari, rasmlari va asosiy kontenti."
    ],
    "answer": 0
  },
  {
    "q": "356. Google Slides xizmati nima uchun ishlatiladi?",
    "options": [
      "Internet xavfsizligi va raqamli fuqarolikni o‘yin orqali o‘rgatuvchi interaktiv platforma.",
      "Slaydli taqdimot yaratish va hamkorlikda tahrirlash.",
      "Moslashtirish, juftliklarni topish mashqlari.",
      "PowerPoint an’anaviy slayd muharriri; Gamma AI yordamida mazmun va dizaynni avtomatik shakllantiradi."
    ],
    "answer": 1
  },
  {
    "q": "357. Google Forms'dagi sun'iy intellekt (AI) funksiyasi nimaga yordam beradi?",
    "options": [
      "Interaktiv o‘quv mashqlarini yaratish, ulashish va ishlatish uchun.",
      "Prezi slaydlar ketma-ketligi o‘rniga yagona maydon bo‘ylab zoom va harakatdan foydalanadi.",
      "Savol va shakl mazmunini yaratish yoki takomillashtirishni tezlashtirishga.",
      "O‘qituvchi boshqaruvida barcha ishtirokchilar bir vaqtda test ishlaydi."
    ],
    "answer": 2
  },
  {
    "q": "358. classroomscreen.com'da qanday vositalar bir ekranda birlashtirilgan?",
    "options": [
      "Donald Hebb.",
      "Dastlabki g‘oya, ssenariy va vizual materiallarni tayyorlash bosqichida.",
      "Taymer, soat, tasodifiy ism tanlash, trafik chirog‘i, shovqin o‘lchagich va ko‘rsatmalar.",
      "Jamoaviy doska, aqliy xarita, diagramma va loyiha rejalashtirish."
    ],
    "answer": 2
  },
  {
    "q": "359. QuestionWell vositasi nima uchun ishlatiladi?",
    "options": [
      "Fotosuratlar va murakkab rang o‘tishlariga ega tasvirlar uchun.",
      "Matn yoki mavzudan test savollari va viktorinalar yaratish.",
      "Bir nechta Hot Potatoes mashqlarini birlashtirib, umumiy navigatsiyali to‘plam yaratish.",
      "Matnni tokenlar, ya’ni kichik birliklarga ajratish jarayoni."
    ],
    "answer": 1
  },
  {
    "q": "360. Beautiful.ai xizmatining o‘ziga xos xususiyati nimada?",
    "options": [
      "Maqsadni aniq belgilash, kam matn ishlatish, vizual material va interaktiv elementlarni qo‘shish.",
      "Inson miyasidagi biologik neyronlar faoliyatidan.",
      "Kontentga qarab dizayn va slayd joylashuvini avtomatik tartibga solishi.",
      "Hujjatning bir xil ko‘rinishini ta’minlaydi va formatlashni tezlashtiradi."
    ],
    "answer": 2
  },
  {
    "q": "361. Miro va Padlet xizmatlari o‘rtasidagi umumiy o‘xshashlik nimada?",
    "options": [
      "Google Workspace asosan bulutli va brauzerda hamkorlikka yo‘naltirilgan.",
      "Ikkalasi ham jamoaviy hamkorlik, g‘oyalarni yig‘ish va vizual tarzda ulashishga xizmat qiladi.",
      "Smartfon, planshet va boshqa mobil qurilmalarni boshqarish uchun.",
      "Bolalar va o‘smirlarga."
    ],
    "answer": 1
  },
  {
    "q": "362. Google Vids xizmati qaysi sohada qo‘llaniladigan vosita hisoblanadi?",
    "options": [
      "Google Workspace tarkibiga kirmaydigan xizmat; aniq variantlar berilmagan.",
      "Video yaratish, tahrirlash va jamoaviy video kommunikatsiya.",
      "Rol, vazifa, kontekst, format va cheklovlar.",
      "Matnning turli qismlaridagi bog‘lanishlarni bir vaqtda tahlil qilishga."
    ],
    "answer": 1
  },
  {
    "q": "363. Whiteboard.chat qanday turdagi vosita hisoblanadi?",
    "options": [
      "Matnli hujjatlarni yaratish, tahrirlash va formatlash.",
      "Onlayn interaktiv doska va hamkorlik vositasi.",
      "Jamoaviy doska, aqliy xarita, diagramma va loyiha rejalashtirish.",
      "PowerPoint an’anaviy slayd muharriri; Gamma AI yordamida mazmun va dizaynni avtomatik shakllantiradi."
    ],
    "answer": 1
  },
  {
    "q": "364. Elektron doska uchun interfaol taqdimot tayyorlashda qaysi tavsiya to‘g‘ri?",
    "options": [
      "Runway kabi image-to-video AI vositasi.",
      "Maqsadni aniq belgilash, kam matn ishlatish, vizual material va interaktiv elementlarni qo‘shish.",
      "Elektron jadvallar, formulalar, hisob-kitob va ma’lumotlarni tahlil qilish.",
      "Bilim olish, mavzuni tushunish, mashq bajarish va javoblarni tekshirish uchun."
    ],
    "answer": 1
  },
  {
    "q": "365. Quyidagilardan qaysi biri classroomscreen.com uchun TO‘G‘RI EMAS?",
    "options": [
      "OpenAI.",
      "Matnni kiritish, tahrirlash va saqlash uchun mo‘ljallangan dastur.",
      "Vaqtni rejalashtirish, tadbirlar va uchrashuvlarni boshqarish.",
      "U murakkab LMS yoki to‘liq video montaj dasturi, degan ta’rif noto‘g‘ri."
    ],
    "answer": 3
  },
  {
    "q": "366. Google Workspace'ga integratsiyalashgan Gemini AI yordamchisi qaysi vazifani bajaradi?",
    "options": [
      "Turli qurilma va brauzerlarda to‘g‘ri ishlashi, tez yuklanishi va xavfsiz bo‘lishi.",
      "Tanlangan standart loudness darajasiga (masalan, LUFS) moslashtirishga.",
      "Yig‘ish → saqlash → qayta ishlash → uzatish → foydalanish.",
      "Matn, ma’lumot va taqdimotlarni yaratish, tahlil qilish hamda Workspace ishlarini tezlashtirish."
    ],
    "answer": 3
  },
  {
    "q": "367. Kuchli parol qanday xususiyatlarga ega bo‘lishi kerak?",
    "options": [
      "Lighthill hisoboti.",
      "Uzun, murakkab, taxmin qilish qiyin va har bir hisob uchun alohida bo‘lishi kerak.",
      "Matnning turli qismlaridagi bog‘lanishlarni bir vaqtda tahlil qilishga.",
      "Microsoft Word, Excel, PowerPoint, Outlook va Teams."
    ],
    "answer": 1
  },
  {
    "q": "368. Xavfsizlik nuqtai nazaridan, bir xil parolni bir nechta saytda ishlatish nima uchun xavfli hisoblanadi?",
    "options": [
      "Rol, vazifa, kontekst, format va cheklovlar.",
      "Bir sayt buzilsa, shu parol ishlatilgan boshqa hisoblar ham xavf ostida qoladi.",
      "Matn yoki g‘oya → tasvir yaratish → animatsiya/video → montaj va yakuniy eksport.",
      "Ko‘p qatlamli sun’iy neyron tarmoqlaridan foydalanishi."
    ],
    "answer": 1
  },
  {
    "q": "369. Phishing (firibgarlik) hujumining asosiy maqsadi nimadan iborat?",
    "options": [
      "Parol, login, bank yoki boshqa maxfiy ma’lumotlarni qo‘lga kiritish.",
      "Kod yozmasdan veb-sayt yaratish va nashr etish.",
      "Yann LeCun, Yoshua Bengio va Geoffrey Hinton.",
      "Interaktiv o‘quv mashqlarini yaratish, ulashish va ishlatish uchun."
    ],
    "answer": 0
  },
  {
    "q": "370. Phishing xatida yoki xabarida ko‘pincha qanday belgi uchraydi?",
    "options": [
      "Shoshiltirish, qo‘rqitish, sovrin va’da qilish yoki shubhali havola yuborish.",
      "Matn tavsifidan tasvir yaratuvchi generativ AI vositalari.",
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi.",
      "Hujjatning bir xil ko‘rinishini ta’minlaydi va formatlashni tezlashtiradi."
    ],
    "answer": 0
  },
  {
    "q": "371. \"Raqamli gigiyena\" tushunchasi nimani anglatadi?",
    "options": [
      "Raqamli qurilma va internetdan xavfsiz, mas’uliyatli va sog‘lom foydalanish odatlari.",
      "Tenglik belgisi (=).",
      "Video va audioni transkript matnini tahrirlash orqali montaj qilish.",
      "AI yaratgan savollarni tekshirmasdan darhol baholashga qo‘yish to‘g‘ri emas."
    ],
    "answer": 0
  },
  {
    "q": "372. Google Safe Browsing xizmatining vazifasi nimadan iborat?",
    "options": [
      "Grammatika, imlo, tinish belgilari va yozuv uslubini tekshiradi.",
      "Zararli yoki fishing saytlar haqida ogohlantirish va xavfli sahifalardan himoya qilish.",
      "Transkripsiyani tinglab, imlo, ism, termin va xatolarini qo‘lda tekshirish.",
      "Animatsiyani qo‘llab-quvvatlaydigan, odatda 256 ranggacha saqlaydigan format."
    ],
    "answer": 1
  },
  {
    "q": "373. Ikki bosqichli autentifikatsiya (2FA) nima uchun ishlatiladi?",
    "options": [
      "Taqdimot yoki dizayn uchun shablon va maketni avtomatik taklif qilish.",
      "Lighthill hisoboti.",
      "Kompyuter qurilmalarini boshqaradigan va amaliy dasturlar ishlashini ta’minlaydigan dasturlar.",
      "Hisobga kirishda paroldan tashqari ikkinchi tasdiqlash usulini talab qilish."
    ],
    "answer": 3
  },
  {
    "q": "374. Be Internet Awesome dasturi asosan kimlarga mo‘ljallangan?",
    "options": [
      "Matndan tabiiy ovoz yaratish va AI ovoz sintezi.",
      "“Similar activities” yoki nusxa olib tahrirlash imkoniyati.",
      "Bitta javobli, bir nechta javobli, moslashtirish, ketma-ketlik va qisqa javob kabi turlar.",
      "Bolalar va o‘smirlarga."
    ],
    "answer": 3
  },
  {
    "q": "375. Interland nima va u qanday vazifani bajaradi (darslikka ko‘ra)?",
    "options": [
      "O‘quvchining bilim darajasi va o‘zlashtirish tezligiga qarab mazmunni moslashtirish.",
      "Berilgan shartga mos kataklar sonini sanaydi.",
      "O‘qituvchi yo‘naltiradi va nazorat qiladi; talaba faol o‘rganadi; SI yordam beradi va tushuntiradi.",
      "Internet xavfsizligi va raqamli fuqarolikni o‘yin orqali o‘rgatuvchi interaktiv platforma."
    ],
    "answer": 3
  },
  {
    "q": "376. Sun'iy intellekt vositalaridan foydalanishda shaxsiy ma'lumotlarga nisbatan qanday ehtiyot choralari tavsiya etiladi?",
    "options": [
      "Shaxsiy, moliyaviy va maxfiy ma’lumotlarni SI vositalariga kiritmaslik; maxfiylik sozlamalarini tekshirish. Axborot tizimlari va raqamli texnologiyalar — javoblar 12",
      "Murakkab formatlash, jadval, rasm va sahifa dizayni kabi imkoniyatlar; aniq variant savol variantlariga bog‘liq.",
      "John McCarthy.",
      "Tijoriy, institutsional ta’lim uchun mo‘ljallangan LMS mahsuloti."
    ],
    "answer": 0
  },
  {
    "q": "377. Internet tarmog‘ida \"tarmoq odob-axloqi\" (netiket) qoidalariga rioya qilish nimani talab qiladi?",
    "options": [
      "15 GB bepul bulutli xotira (Google hisobida, Drive, Gmail va Photos bilan umumiy).",
      "Hurmat bilan yozish, boshqalarning fikri va maxfiyligini hurmat qilish, haqorat va spamdan tiyilish.",
      "Oynalar, belgilar, menyular va tugmalar orqali boshqarish interfeysi.",
      "Ular bir xil kompaniya tomonidan yaratilgan yoki bir xil dastur, degan fikr noto‘g‘ri."
    ],
    "answer": 1
  },
  {
    "q": "378. Shubhali havolani (link) olganda qanday harakat eng to‘g‘ri hisoblanadi?",
    "options": [
      "iSpring Suite yoki H5P kabi SCORM/xAPI qo‘llovchi vositalar; ular LMSga kurs natijalarini uzatishi mumkin.",
      "Havolani bosmaslik; yuboruvchini mustaqil tekshirish va rasmiy saytga alohida kirish.",
      "Bulutli, ochiq va moslashuvchan LMS yechimi.",
      "Uzun, murakkab, taxmin qilish qiyin va har bir hisob uchun alohida bo‘lishi kerak."
    ],
    "answer": 1
  },
  {
    "q": "379. Digital Matters ta'lim dasturining asosiy maqsadi nimadan iborat (darslikka ko‘ra)?",
    "options": [
      "Rol, vazifa, kontekst, format va cheklovlar.",
      "Bolalar va o‘quvchilarga raqamli xavfsizlik, maxfiylik va onlayn mas’uliyatni o‘rgatish.",
      "Til o‘rgatish uchun interaktiv mashqlar va testlar yaratish. Axborot tizimlari va raqamli texnologiyalar — javoblar 7",
      "Hisobot, natijalar paneli (dashboard) va o‘quvchilar statistikasi."
    ],
    "answer": 1
  },
  {
    "q": "380. Ta'lim jarayonida raqamli xavfsizlik vositalaridan foydalanish nima uchun muhim hisoblanadi?",
    "options": [
      "Shaxsiy ma’lumotlarni, hisoblarni va qurilmalarni himoya qilish hamda xavfsiz o‘quv muhitini yaratish.",
      "O‘qituvchilar va ta’lim sohasi mutaxassislari.",
      "Axborotni raqamli shaklda yaratish, qayta ishlash, saqlash va uzatish texnologiyalari.",
      "AI yaratgan savollarni tekshirmasdan darhol baholashga qo‘yish to‘g‘ri emas."
    ],
    "answer": 0
  },
  {
    "q": "381. Quyidagilardan qaysi biri kuchli parol yaratish tavsiyasiga TO‘G‘RI KELMAYDI?",
    "options": [
      "Jamoaviy doska, aqliy xarita, diagramma va loyiha rejalashtirish.",
      "Ma’lumotlarni AI yordamida tahlil qilish, formulalar va xulosalarni tezlashtirish.",
      "OpenAI.",
      "Ism, tug‘ilgan sana yoki ketma-ket oddiy raqamlardan foydalanish."
    ],
    "answer": 3
  },
  {
    "q": "382. Foydalanuvchi SI (sun'iy intellekt) vositasidan olingan natijaga qanday yondashishi maqsadga muvofiq?",
    "options": [
      "Hurmat bilan yozish, boshqalarning fikri va maxfiyligini hurmat qilish, haqorat va spamdan tiyilish.",
      "Tanqidiy yondashish, ishonchli manbalar bilan tekshirish va xatolarni aniqlash.",
      "Bias — qo‘shimcha siljish qiymati.",
      "Text-to-video; masalan, Runway."
    ],
    "answer": 1
  },
  {
    "q": "383. Kuchli parol va ikki bosqichli autentifikatsiya (2FA) birgalikda qo‘llanilsa, hisob xavfsizligiga qanday ta'sir ko‘rsatadi?",
    "options": [
      "Matnli hujjatlarni yaratish, tahrirlash va formatlash.",
      "Kerakli ovoz qismlari ham yo‘qolishi yoki tovush sun’iylashishi mumkin.",
      "Hisob xavfsizligini sezilarli kuchaytiradi; parol oshkor bo‘lsa ham ikkinchi himoya qatlami qoladi.",
      "Kiruvchi ma’lumotlar, og‘irliklar, bias va aktivatsiya funksiyasi."
    ],
    "answer": 2
  },
  {
    "q": "384. Google Classroom qaysi kompaniya tomonidan yaratilgan?",
    "options": [
      "Gemini faqat alohida chatbot bo‘lib, Workspace ilovalari bilan integratsiyalashmaydi, degan fikr noto‘g‘ri.",
      "Google.",
      "Ko‘p tanlovli va qisqa javobli viktorina/testlar yaratish.",
      "Image-to-video yoki text-to-video kabi AI video yaratish funksiyalari."
    ],
    "answer": 1
  },
  {
    "q": "385. Google Classroom asosan qanday maqsadda ishlatiladi?",
    "options": [
      "O‘qituvchi va o‘quvchilar uchun topshiriq berish, material ulashish, muloqot va baholash.",
      "Transitions (O‘tishlar) bo‘limida.",
      "Matn, ma’lumot va taqdimotlarni yaratish, tahlil qilish hamda Workspace ishlarini tezlashtirish.",
      "To‘g‘ri/noto‘g‘ri javoblar ball bilan baholanadi va natija hisoblanadi."
    ],
    "answer": 0
  },
  {
    "q": "386. Edmodo nima sifatida tanilgan edi?",
    "options": [
      "Taxminan 70% (darslikdagi ko‘rsatkich bo‘yicha).",
      "Ta’lim uchun ijtimoiy tarmoq va LMSga o‘xshash platforma sifatida tanilgan.",
      "Dars rejalari, matnlar, topshiriqlar, savollar va o‘quv materiallarini tayyorlashga.",
      "Windows."
    ],
    "answer": 1
  },
  {
    "q": "387. Khan Academy qanday turdagi tashkilot hisoblanadi?",
    "options": [
      "Yann LeCun, Yoshua Bengio va Geoffrey Hinton.",
      "Jadval yaratish, formulalar yozish, ma’lumotlarni tahlil qilish va xulosalar chiqarishga.",
      "Notijorat ta’lim tashkiloti.",
      "Text-to-video yoki image-to-video AI vositasi."
    ],
    "answer": 2
  },
  {
    "q": "388. Khanmigo nima?",
    "options": [
      "Khan Academy’ning AI asosidagi shaxsiylashtirilgan ta’lim yordamchisi.",
      "Ma’lumotlarni grafik shaklda ko‘rsatish va taqqoslash uchun.",
      "Kompyuterda test yaratish, o‘tkazish va natijalarni baholash.",
      "Fayl hajmini kamaytirish uchun audio ma’lumotni ixchamlashtirish."
    ],
    "answer": 0
  },
  {
    "q": "389. Google Sites xizmatining asosiy vazifasi nimadan iborat?",
    "options": [
      "Google hisobi; ta’lim muassasasida Google Workspace for Education hisobi ham ishlatiladi.",
      "Kod yozmasdan veb-sayt yaratish va nashr etish.",
      "Copilot har doim mutlaqo xatosiz natija beradi yoki inson tekshiruvi kerak emas, degan fikr noto‘g‘ri.",
      "Elektron jadvallar, formulalar, hisob-kitob va ma’lumotlarni tahlil qilish."
    ],
    "answer": 1
  },
  {
    "q": "390. Google Sites qaysi xizmatlar to‘plami tarkibiga kiradi?",
    "options": [
      "Axborotni yig‘ish.",
      "Google Workspace tarkibiga kiradi.",
      "AI yaratgan savollarni tekshirmasdan darhol baholashga qo‘yish to‘g‘ri emas.",
      "Google Workspace tarkibiga kirmaydigan xizmat; aniq variantlar berilmagan."
    ],
    "answer": 1
  },
  {
    "q": "391. Google Classroomda topshiriqlarni qaysi xizmat orqali ulashish qulay?",
    "options": [
      "O‘qituvchilar va ta’lim sohasi mutaxassislari.",
      "Google Drive orqali fayl yoki hujjat havolasini ulashish.",
      "Tanlangan kataklardagi sonlarni qo‘shadi.",
      "Khan Academy’ning AI asosidagi shaxsiylashtirilgan ta’lim yordamchisi."
    ],
    "answer": 1
  },
  {
    "q": "392. Google Classroomdan foydalanish uchun odatda qanday hisob kerak bo‘ladi?",
    "options": [
      "Kompyuter resurslari va qurilmalarini boshqarish, dasturlar ishlashini ta’minlash.",
      "Bulutda ishlash, real vaqt rejimida hamkorlik va avtomatik saqlash.",
      "Alan Turing. Axborot tizimlari va raqamli texnologiyalar 4",
      "Google hisobi; ta’lim muassasasida Google Workspace for Education hisobi ham ishlatiladi."
    ],
    "answer": 3
  },
  {
    "q": "393. Edmodo platformasining hozirgi holati haqida darslikda nima deyilgan?",
    "options": [
      "AI avatar va ovozli taqdimotchi yordamida o‘quv videolari yaratish.",
      "Taymer, soat, tasodifiy ism tanlash, trafik chirog‘i, shovqin o‘lchagich va ko‘rsatmalar.",
      "Edmodo xizmati 2022-yilda yopilgan, platforma faol xizmat ko‘rsatmaydi.",
      "Dars rejalari, matnlar, topshiriqlar, savollar va o‘quv materiallarini tayyorlashga."
    ],
    "answer": 2
  },
  {
    "q": "394. Khan Academyning asosiy ta'lim mazmuni nimalardan iborat?",
    "options": [
      "Matematika, tabiiy fanlar, iqtisodiyot, tarix, informatika va boshqa fanlar bo‘yicha bepul darslar va mashqlar.",
      "Taxminan 70% (darslikdagi ko‘rsatkich bo‘yicha).",
      "Veb-sahifaning tashqi ko‘rinishi, ranglari, shriftlari va joylashuvini belgilaydi.",
      "Edmodo xizmati 2022-yilda yopilgan, platforma faol xizmat ko‘rsatmaydi."
    ],
    "answer": 0
  },
  {
    "q": "395. Khanmigo o‘quvchi bilan qanday uslubda muloqot qiladi?",
    "options": [
      "Tayyor javobni berish o‘rniga savollar berib, o‘quvchini fikrlashga yo‘naltiruvchi murabbiy uslubida.",
      "Tizimni tekshirish, tozalash, himoyalash va optimallashtirish.",
      "Google hisobi; ta’lim muassasasida Google Workspace for Education hisobi ham ishlatiladi.",
      "Matnli hujjat yaratish, tahrirlash va formatlash. Axborot tizimlari va raqamli texnologiyalar — javoblar 5"
    ],
    "answer": 0
  },
  {
    "q": "396. Google Sites yordamida yaratilgan sayt kimlar bilan qulay ulashiladi?",
    "options": [
      "To‘g‘ri/noto‘g‘ri javoblar ball bilan baholanadi va natija hisoblanadi.",
      "Perceptron modeli.",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "Havola orqali o‘quvchilar, hamkasblar va boshqa foydalanuvchilar bilan."
    ],
    "answer": 3
  },
  {
    "q": "397. Wix, Framer, Durable va 10Web kabi platformalarning umumiy jihati nimada?",
    "options": [
      "AI va vizual konstruktorlar yordamida kod yozishni kamaytirib sayt yaratish platformalari.",
      "Kerakli ovoz qismlari ham yo‘qolishi yoki tovush sun’iylashishi mumkin.",
      "Anthropic kompaniyasining sun’iy intellektli chatbotidir.",
      "Ochiq kodli va erkin tarqatiladigan operatsion tizim."
    ],
    "answer": 0
  },
  {
    "q": "398. Google Classroom, Edmodo va Khan Academy kabi xizmatlar birgalikda qanday maqsadni ko‘zlaydi?",
    "options": [
      "Bolalar va o‘smirlarga.",
      "Kiruvchi ma’lumotlar, og‘irliklar, bias va aktivatsiya funksiyasi.",
      "“Similar activities” yoki nusxa olib tahrirlash imkoniyati.",
      "Ta’lim materiallarini taqdim etish, o‘quv jarayonini qo‘llab-quvvatlash va bilimni rivojlantirish."
    ],
    "answer": 3
  },
  {
    "q": "399. Google Classroom bilan 10Web platformasi orasidagi asosiy farq nimada?",
    "options": [
      "Bilimni mustahkamlash va tushunchalar o‘rtasidagi bog‘lanishni o‘rganish.",
      "Ma’lumotlarni grafik shaklda ko‘rsatish va taqqoslash uchun.",
      "Sun’iy intellektning tabiiy til bilan ishlash sohasi.",
      "Google Classroom — ta’limni boshqarish va topshiriqlar platformasi; 10Web — AI yordamida veb-sayt yaratish platformasi."
    ],
    "answer": 3
  },
  {
    "q": "400. Khanmigo kabi AI yordamchi va an'anaviy video darslik orasidagi farq nimada?",
    "options": [
      "Shaxsiylashtirilgan tavsiyalar, avtomatik baholash va chatbot yordami.",
      "Bepul versiyada ayrim funksiyalar cheklangan; internetga bog‘liqlik ham bo‘lishi mumkin.",
      "Savol va javob juftliklarini moslashtirish mashqi.",
      "Khanmigo o‘quvchi bilan interaktiv muloqot qilib, shaxsiy yordam beradi; video darslik esa oldindan yozilgan materialni namoyish etadi. Axborot tizimlari va raqamli texnologiyalar — javoblar 13"
    ],
    "answer": 3
  }
];