// İNG-185 Yabancı Dil I — Final Soru Bankası (240 Dengeli 4 Şıklı Soru + 9 Sıfır-Tekrarlı 25'li Prova)
// A=60, B=60, C=60, D=60 | Prova 1: 2025-2026 ASÜ Gerçek Çıkmış Final (A Grubu)
const FINAL_QUESTION_BANK = [
  {
    "id": "ING001",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (Telling the Time)",
    "source": "2025–2026 ASÜ Final (A Grubu S.1)",
    "question": "A: What time is it?   B: It is ________. (09:15)",
    "options": [
      "half past nine",
      "quarter to nine",
      "nine o'clock",
      "quarter past nine"
    ],
    "answer": "D",
    "explanation": "09:15 saat dokuzu çeyrek geçiyor demektir: çeyrek geçe için 'quarter past' kullanılır → quarter past nine."
  },
  {
    "id": "ING002",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman İpucu",
    "source": "2025–2026 ASÜ Final (A Grubu S.2)",
    "question": "Shh! Be quiet. The baby ________.",
    "options": [
      "sleep",
      "is sleeping",
      "sleeps",
      "are sleeping"
    ],
    "answer": "B",
    "explanation": "'Shh! Be quiet.' ünlemi konuşma anında süren eylemi (Present Continuous) gösterir; 'The baby' tekil olduğu için 'is sleeping' gelir."
  },
  {
    "id": "ING003",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Film Türleri",
    "source": "2025–2026 ASÜ Final (A Grubu S.3)",
    "question": "Children like to watch ________ such as Rafadan Tayfa, Tom and Jerry.",
    "options": [
      "documentaries",
      "action films",
      "cartoons",
      "thrillers"
    ],
    "answer": "C",
    "explanation": "Rafadan Tayfa ve Tom and Jerry çizgi filmdir: 'cartoons'. (documentary=belgesel, thriller=gerilim)."
  },
  {
    "id": "ING004",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple vs. Continuous",
    "source": "2025–2026 ASÜ Final (A Grubu S.4)",
    "question": "My father usually ________ to work, but today he ________ the bus.",
    "options": [
      "drive – are taking",
      "are driving – take",
      "drives – is taking",
      "is driving – takes"
    ],
    "answer": "C",
    "explanation": "'usually' alışkanlık (Present Simple → He drives), 'but today' geçici/bugünkü durum (Present Continuous → he is taking)."
  },
  {
    "id": "ING005",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu",
    "source": "2025–2026 ASÜ Final (A Grubu S.5)",
    "question": "Please take your umbrella. It is ________ today.",
    "options": [
      "rainy",
      "freezing",
      "foggy",
      "windy"
    ],
    "answer": "A",
    "explanation": "Şemsiye (umbrella) yağmurlu havada alınır → rainy. (freezing=dondurucu, foggy=sisli, windy=rüzgârlı)."
  },
  {
    "id": "ING006",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri",
    "source": "2025–2026 ASÜ Final (A Grubu S.6)",
    "question": "I have a ________. I have a terrible headache and my nose is stuffy. I have a cough, too.",
    "options": [
      "sunburn",
      "broken leg",
      "cold",
      "toothache"
    ],
    "answer": "C",
    "explanation": "11. Hafta Jack & Nancy diyaloğundan birebir: baş ağrısı, tıkalı burun (stuffy nose) ve öksürük (cough) soğuk algınlığı belirtisidir → a cold."
  },
  {
    "id": "ING007",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Çoğul Özne)",
    "source": "2025–2026 ASÜ Final (A Grubu S.7)",
    "question": "Eymen and Çınar ________ a documentary on BBC World right now.",
    "options": [
      "watching",
      "are watching",
      "is watching",
      "watch"
    ],
    "answer": "B",
    "explanation": "'right now' Present Continuous ister; Eymen and Çınar iki kişi (They) olduğu için 'are watching' kullanılır."
  },
  {
    "id": "ING008",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Would like + to V1",
    "source": "2025–2026 ASÜ Final (A Grubu S.8)",
    "question": "I'm thirsty. I would like ________ a glass of water, please.",
    "options": [
      "drink",
      "drinks",
      "drinking",
      "to drink"
    ],
    "answer": "D",
    "explanation": "10. Hafta kuralı: 'would like' yapısından sonra fiil gelirse daima 'to + V1' alır → would like to drink."
  },
  {
    "id": "ING009",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Ev Odaları ve Eşyalar",
    "source": "2025–2026 ASÜ Final (A Grubu S.9)",
    "question": "A sofa, an armchair and a TV are in the ________.",
    "options": [
      "kitchen",
      "bedroom",
      "bathroom",
      "living room"
    ],
    "answer": "D",
    "explanation": "Kanepe (sofa), koltuk (armchair) ve televizyon oturma odasındadır → living room."
  },
  {
    "id": "ING010",
    "scope": "final",
    "category": "was_were",
    "topic": "To be: Present vs. Past",
    "source": "2025–2026 ASÜ Final (A Grubu S.10)",
    "question": "Today ________ Sunday. Yesterday ________ Saturday.",
    "options": [
      "were – are",
      "are – were",
      "is – was",
      "was – is"
    ],
    "answer": "C",
    "explanation": "'Today' şimdiki/bugünkü durum (tekil → is), 'Yesterday' geçmiş zaman (tekil → was) ister."
  },
  {
    "id": "ING011",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Film Türleri",
    "source": "2025–2026 ASÜ Final (A Grubu S.11)",
    "question": "I like ________ films because they make me laugh.",
    "options": [
      "comedy",
      "thriller",
      "war",
      "historical"
    ],
    "answer": "A",
    "explanation": "İnsanı güldüren (make me laugh) film türü komedidir → comedy."
  },
  {
    "id": "ING012",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Genel Doğrular (Present Simple)",
    "source": "2025–2026 ASÜ Final (A Grubu S.12)",
    "question": "It ________ a lot in Rize in fall.",
    "options": [
      "raining",
      "rains",
      "is raining",
      "rain"
    ],
    "answer": "B",
    "explanation": "Sonbaharda Rize'ye çok yağmur yağması genel iklim doğrusudur (Present Simple); 'It' öznesi -s alır → rains."
  },
  {
    "id": "ING013",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Aylar ve Sıra Sayıları",
    "source": "2025–2026 ASÜ Final (A Grubu S.13)",
    "question": "________ is the seventh month of the year.",
    "options": [
      "June",
      "May",
      "January",
      "July"
    ],
    "answer": "D",
    "explanation": "Yılın 7. (seventh) ayı Temmuz'dur → July. (May=5., June=6., January=1.)."
  },
  {
    "id": "ING014",
    "scope": "final",
    "category": "was_were",
    "topic": "Was / Were Soru ve Kısa Cevap",
    "source": "2025–2026 ASÜ Final (A Grubu S.14)",
    "question": "A: ________ your sons at home last Friday?   B: No, they ________.",
    "options": [
      "Were – weren't",
      "Was – were",
      "Weren't – were",
      "Was – wasn't"
    ],
    "answer": "A",
    "explanation": "'your sons' çoğuldur (They) ve 'last Friday' geçmiştir → Were; olumsuz kısa cevap 'No, they weren't'."
  },
  {
    "id": "ING015",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Zaman Zarfları",
    "source": "2025–2026 ASÜ Final (A Grubu S.15)",
    "question": "I am studying English ________.",
    "options": [
      "yesterday",
      "on Mondays",
      "at the moment",
      "last month"
    ],
    "answer": "C",
    "explanation": "'am studying' şimdiki zamandır (Present Continuous); yalnızca 'at the moment' (şu anda) buna uyar."
  },
  {
    "id": "ING016",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Sıra Sayıları (Ordinal Numbers)",
    "source": "2025–2026 ASÜ Final (A Grubu S.16)",
    "question": "February is the ________ month of the year.",
    "options": [
      "first",
      "third",
      "second",
      "eleventh"
    ],
    "answer": "C",
    "explanation": "Şubat (February) yılın ikinci ayıdır → second (2nd)."
  },
  {
    "id": "ING017",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (Telling the Time)",
    "source": "2025–2026 ASÜ Final (A Grubu S.17)",
    "question": "A: What time is it?   B: It is ________. (10:30)",
    "options": [
      "half past ten",
      "quarter to ten",
      "ten o'clock",
      "quarter past ten"
    ],
    "answer": "A",
    "explanation": "10:30 saat on buçuk demektir: buçuklu saatlerde 'half past' kullanılır → half past ten."
  },
  {
    "id": "ING018",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "How much / How many",
    "source": "2025–2026 ASÜ Final (A Grubu S.18)",
    "question": "How ________ money does he need to buy a new smart phone?",
    "options": [
      "much",
      "many",
      "some",
      "any"
    ],
    "answer": "A",
    "explanation": "'money' İngilizcede sayılamayan (uncountable) isimdir; miktar sormak için 'How much' kullanılır."
  },
  {
    "id": "ING019",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Dış Görünüş Sıfatları",
    "source": "2025–2026 ASÜ Final (A Grubu S.19)",
    "question": "Jack is 128 kilos, he is too ________.",
    "options": [
      "slim",
      "young",
      "old",
      "fat"
    ],
    "answer": "D",
    "explanation": "128 kilo olan kişi aşırı kiloludur → fat. (slim=ince/zayıf, young=genç, old=yaşlı)."
  },
  {
    "id": "ING020",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (was/were)",
    "source": "2025–2026 ASÜ Final (A Grubu S.20)",
    "question": "Mercan ________ very happy last night.",
    "options": [
      "is",
      "was",
      "were",
      "are"
    ],
    "answer": "B",
    "explanation": "'last night' geçmiş zaman gösterir; Mercan tekil özne (He/She) olduğu için 'was' kullanılır."
  },
  {
    "id": "ING021",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Çoğul Özne)",
    "source": "2025–2026 ASÜ Final (A Grubu S.21)",
    "question": "The students ________ basketball in the garden now.",
    "options": [
      "play",
      "is playing",
      "plays",
      "are playing"
    ],
    "answer": "D",
    "explanation": "'now' Present Continuous ister; 'The students' çoğul olduğu için 'are playing' doğrudur."
  },
  {
    "id": "ING022",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Mevsimler ve Aylar",
    "source": "2025–2026 ASÜ Final (A Grubu S.22)",
    "question": "March, April and May are the months of ________.",
    "options": [
      "spring",
      "summer",
      "fall",
      "winter"
    ],
    "answer": "A",
    "explanation": "Mart, Nisan ve Mayıs ilkbahar aylarıdır → spring."
  },
  {
    "id": "ING023",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri",
    "source": "2025–2026 ASÜ Final (A Grubu S.23)",
    "question": "I have a ________, so I can't eat anything. I should see a dentist.",
    "options": [
      "fever",
      "sunburn",
      "toothache",
      "backache"
    ],
    "answer": "C",
    "explanation": "Diş hekimine (dentist) diş ağrısı için gidilir → toothache."
  },
  {
    "id": "ING024",
    "scope": "final",
    "category": "was_were",
    "topic": "There were vs. There aren't",
    "source": "2025–2026 ASÜ Final (A Grubu S.24)",
    "question": "There ________ a lot of trees here years ago, but there ________ any now.",
    "options": [
      "were – aren't",
      "aren't – were",
      "wasn't – was",
      "weren't – were"
    ],
    "answer": "A",
    "explanation": "'years ago' geçmiş + çoğul (a lot of trees) → were; 'but ... any now' şimdiki olumsuz çoğul → aren't."
  },
  {
    "id": "ING025",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Mevsimler ve Hava",
    "source": "2025–2026 ASÜ Final (A Grubu S.25)",
    "question": "It is very cold and snowy. You can make a snowman because it is ________ time.",
    "options": [
      "fall",
      "spring",
      "winter",
      "summer"
    ],
    "answer": "C",
    "explanation": "Çok soğuk, karlı ve kardan adam (snowman) yapılan mevsim kıştır → winter."
  },
  {
    "id": "ING026",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (15. Hf. S.1)",
    "source": "15. Hafta Revision Slayt 4",
    "question": "What time is it? (08:15)",
    "options": [
      "It is a quarter past eight.",
      "It is fifteen to eight.",
      "It is a quarter to eight.",
      "It is half past eight."
    ],
    "answer": "A",
    "explanation": "08:15 sekizi çeyrek geçiyor → It is a quarter past eight."
  },
  {
    "id": "ING027",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (15. Hf. S.3)",
    "source": "15. Hafta Revision Slayt 4",
    "question": "What time is it? (02:20)",
    "options": [
      "It is twenty to three.",
      "It is twenty to two.",
      "It is twenty past two.",
      "It is twenty past three."
    ],
    "answer": "C",
    "explanation": "Önce dakika sonra saat söylenir; 02:20 ikiyi yirmi geçiyor → It is twenty past two."
  },
  {
    "id": "ING028",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (15. Hf. S.4)",
    "source": "15. Hafta Revision Slayt 4",
    "question": "What time is it? (05:02)",
    "options": [
      "It is five o'clock.",
      "It is five past two.",
      "It is two past five.",
      "It is two to five."
    ],
    "answer": "C",
    "explanation": "05:02 beşi iki geçiyor: önce geçen dakika (two), sonra 'past', sonra saat (five)."
  },
  {
    "id": "ING029",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (15. Hf. S.6)",
    "source": "15. Hafta Revision Slayt 4",
    "question": "What time is it? (03:45)",
    "options": [
      "It is a quarter past four.",
      "It is a quarter past three.",
      "It is a quarter to four.",
      "It is a quarter to two."
    ],
    "answer": "C",
    "explanation": "03:45 dörde çeyrek var: 45 geçe bir sonraki saate 'quarter to' ile söylenir → quarter to four."
  },
  {
    "id": "ING030",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (15. Hf. S.7)",
    "source": "15. Hafta Revision Slayt 5",
    "question": "What time is it? (10:37)",
    "options": [
      "It is twenty-three to ten.",
      "It is twenty-three past ten.",
      "It is twenty-three past eleven.",
      "It is twenty-three to eleven."
    ],
    "answer": "D",
    "explanation": "60 - 37 = 23 dakika kaldığı için bir sonraki saate (eleven) 'to' ile söylenir → twenty-three to eleven."
  },
  {
    "id": "ING031",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (15. Hf. S.9)",
    "source": "15. Hafta Revision Slayt 5",
    "question": "It is sixteen to eleven.",
    "options": [
      "10:16",
      "10:44",
      "11:44",
      "11:16"
    ],
    "answer": "B",
    "explanation": "On bire 16 dakika var: 60 - 16 = 44 → 10:44."
  },
  {
    "id": "ING032",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (15. Hf. S.10)",
    "source": "15. Hafta Revision Slayt 5",
    "question": "It is eight past ten.",
    "options": [
      "07:52",
      "10:08",
      "08:10",
      "08:52"
    ],
    "answer": "B",
    "explanation": "Onu sekiz geçiyor → 10:08. ('past' önce dakikayı sonra saati verir.)"
  },
  {
    "id": "ING033",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Would rather + V1",
    "source": "15. Hafta Revision Slayt 6",
    "question": "A: Would you like me to come with you to the meeting?   B: ________",
    "options": [
      "No, it's OK, I'd rather going alone.",
      "No, it's OK, I'd rather go alone.",
      "No, it's OK, I'd to rather go alone.",
      "No, it's OK, I'd rather to go alone."
    ],
    "answer": "B",
    "explanation": "'would rather' yapısından sonra 'to' veya '-ing' gelmez; fiil yalın (V1) kullanılır → I'd rather go alone."
  },
  {
    "id": "ING034",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Would like to + V1",
    "source": "15. Hafta Revision Slayt 6",
    "question": "A: Which would you prefer for dinner: pasta or soup?   B: ________",
    "options": [
      "I'd like to have pasta, please.",
      "I'd preferring pasta, please.",
      "I'd rather to having pasta, please.",
      "I'd rather having pasta, please."
    ],
    "answer": "A",
    "explanation": "Kibar istek/tercih kalıbı: 'I'd like to + V1' → I'd like to have pasta, please."
  },
  {
    "id": "ING035",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Fikir İfadeleri",
    "source": "15. Hafta Revision Slayt 6",
    "question": "\"Benim düşünceme göre\" anlamına gelen ifade hangisidir?",
    "options": [
      "I would rather",
      "I prefer",
      "In my opinion",
      "I believe"
    ],
    "answer": "C",
    "explanation": "In my opinion = benim düşünceme göre. (I believe = öyle inanıyorum ki, I prefer/would rather = tercih ederim)."
  },
  {
    "id": "ING036",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Fikir İfadeleri",
    "source": "15. Hafta Revision Slayt 6",
    "question": "\"Öyle inanıyorum ki\" anlamına gelen ifade hangisidir?",
    "options": [
      "I prefer",
      "I would rather",
      "I believe",
      "In my opinion"
    ],
    "answer": "C",
    "explanation": "I believe = öyle inanıyorum ki / inanıyorum ki."
  },
  {
    "id": "ING037",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "What do you think of + V-ing",
    "source": "15. Hafta Revision Slayt 7",
    "question": "\"What do you think of ________?\" sorusu hangi seçenekle doğru tamamlanır?",
    "options": [
      "go out",
      "going out",
      "to go out",
      "to going out"
    ],
    "answer": "B",
    "explanation": "'of' bir edattır (preposition); edatlardan sonra fiil gelirse '-ing' (gerund) alır → What do you think of going out?"
  },
  {
    "id": "ING038",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Wouldn't like to + V1",
    "source": "15. Hafta Revision Slayt 7",
    "question": "Aşağıdaki cümlelerden hangisi dilbilgisi bakımından doğrudur?",
    "options": [
      "I wouldn't like watch that movie.",
      "I wouldn't like to watching that movie.",
      "I wouldn't like watching that movie.",
      "I wouldn't like to watch that movie."
    ],
    "answer": "D",
    "explanation": "Olumsuz kural: Özne + wouldn't like + to + V1 → I wouldn't like to watch that movie."
  },
  {
    "id": "ING039",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Would like to + V1",
    "source": "15. Hafta Revision Slayt 7",
    "question": "Aşağıdaki cümlelerden hangisi doğru kurulmuştur?",
    "options": [
      "She would like to going on a picnic.",
      "She would like going on a picnic.",
      "She would like go on a picnic.",
      "She would like to go on a picnic."
    ],
    "answer": "D",
    "explanation": "Kural: would like + to + V1 → She would like to go on a picnic."
  },
  {
    "id": "ING040",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Prefer V-ing to V-ing",
    "source": "15. Hafta Revision Slayt 8",
    "question": "I prefer ________ in the bed to ________ to work.",
    "options": [
      "sleeping – going",
      "sleep – going",
      "sleep – go",
      "sleeping – go"
    ],
    "answer": "A",
    "explanation": "İki fiil 'prefer ... to ...' ile kıyaslanırken her iki fiil de '-ing' alır → prefer sleeping ... to going."
  },
  {
    "id": "ING041",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Would rather V1 than V1 (Errata)",
    "source": "15. Hafta Revision Slayt 8 (Düzeltilmiş)",
    "question": "I'd rather ________ than ________ in the lesson.",
    "options": [
      "speaking – write",
      "speak – write",
      "speaking – writing",
      "speak – writing"
    ],
    "answer": "B",
    "explanation": "Kural (10. Hf. Slayt 16 & 15. Hf. Slayt 6): 'would rather + V1 + than + V1' yalın fiil alır → speak – write. (Not: 15. Hafta slaytında kırmızı renk hatayla C'ye kaymıştır.)"
  },
  {
    "id": "ING042",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (I)",
    "source": "15. Hafta Revision Slayt 10",
    "question": "I ________ an e-mail now.",
    "options": [
      "is writing",
      "writing",
      "are writing",
      "am writing"
    ],
    "answer": "D",
    "explanation": "I öznesi + am + V-ing → I am writing. ('write' sonundaki -e düşer.)"
  },
  {
    "id": "ING043",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous Zaman Zarfı",
    "source": "15. Hafta Revision Slayt 10",
    "question": "I'm staying in London ________.",
    "options": [
      "now",
      "yesterday",
      "never",
      "every day"
    ],
    "answer": "A",
    "explanation": "Present Continuous ('am staying') şimdiki/geçici zaman zarfı ister → now."
  },
  {
    "id": "ING044",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (Everybody)",
    "source": "15. Hafta Revision Slayt 10",
    "question": "Everybody ________ at us.",
    "options": [
      "is looking",
      "is look",
      "am looking",
      "are looking"
    ],
    "answer": "A",
    "explanation": "'Everybody' (herkes) anlamca çoğul görünse de dilbilgisinde TEKİL (He/She/It) kabul edilir → is looking."
  },
  {
    "id": "ING045",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (Olumsuz)",
    "source": "15. Hafta Revision Slayt 13",
    "question": "I ________ a sandwich now.",
    "options": [
      "am not eating",
      "do not eating",
      "are not eating",
      "is not eating"
    ],
    "answer": "A",
    "explanation": "Present Continuous olumsuzda 'do/does' değil 'am not / isn't / aren't + V-ing' kullanılır → am not eating."
  },
  {
    "id": "ING046",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (Olumsuz)",
    "source": "15. Hafta Revision Slayt 13",
    "question": "His sister ________ studying at Aksaray University.",
    "options": [
      "aren't",
      "is not",
      "don't",
      "does not"
    ],
    "answer": "B",
    "explanation": "'studying' (-ing) olduğu için yardımcı fiil to be'dir; 'His sister' tekil → is not."
  },
  {
    "id": "ING047",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (Soru)",
    "source": "15. Hafta Revision Slayt 13",
    "question": "What ________? It looks awful.",
    "options": [
      "you drink",
      "do you drink",
      "are you drink",
      "are you drinking"
    ],
    "answer": "D",
    "explanation": "'It looks awful' (berbat görünüyor) şu an içilen şeyi sorar → What are you drinking?"
  },
  {
    "id": "ING048",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (Olumsuz)",
    "source": "15. Hafta Revision Slayt 13",
    "question": "We ________ our holiday here so much.",
    "options": [
      "aren't enjoy",
      "aren't enjoying",
      "aren't enjoyed",
      "aren't enjoys"
    ],
    "answer": "B",
    "explanation": "'enjoy' duygusal fiil olmasına rağmen Present Continuous ile kullanılabilir (12. Hf. Slayt 21) → aren't enjoying."
  },
  {
    "id": "ING049",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (Wh- Soru)",
    "source": "15. Hafta Revision Slayt 13",
    "question": "What ________ John ________ at the moment?",
    "options": [
      "are – doing",
      "is – do",
      "is – doing",
      "does – do"
    ],
    "answer": "C",
    "explanation": "'at the moment' + John (tekil) → What is John doing?"
  },
  {
    "id": "ING050",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (Soru)",
    "source": "15. Hafta Revision Slayt 14",
    "question": "What ________ she ________? It smells really delicious.",
    "options": [
      "are – cooking",
      "do – cooking",
      "am – cooking",
      "is – cooking"
    ],
    "answer": "D",
    "explanation": "Şu an nefis kokuyor → konuşma anında pişirilen yemek: What is she cooking?"
  },
  {
    "id": "ING051",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Meslek Sorusu vs. Şu Anki İş",
    "source": "15. Hafta Revision Slayt 16",
    "question": "A: What ________?   B: He's an engineer.",
    "options": [
      "does your father do",
      "is your father do",
      "is your father doing",
      "does your father doing"
    ],
    "answer": "A",
    "explanation": "Cevap meslek (engineer) olduğu için 'Ne iş yapar?' sorusu Present Simple ile sorulur → What does your father do?"
  },
  {
    "id": "ING052",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Şimdiki Zaman (Görünür Durum)",
    "source": "15. Hafta Revision Slayt 16",
    "question": "Why ________ sunglasses? It's cloudy today.",
    "options": [
      "are you wear",
      "do you wear",
      "do you wearing",
      "are you wearing"
    ],
    "answer": "D",
    "explanation": "'It's cloudy today' (bugün hava bulutlu) şu an takılan gözlüğü sorgular → Why are you wearing...?"
  },
  {
    "id": "ING053",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Stative Verb: have (sahiplik)",
    "source": "15. Hafta Revision Slayt 16",
    "question": "He ________ an iPhone, an iPad and a computer. He's so lucky!",
    "options": [
      "have",
      "are having",
      "has",
      "is having"
    ],
    "answer": "C",
    "explanation": "Sahiplik anlamındaki 'have' durum fiilidir (stative), -ing almaz → He has."
  },
  {
    "id": "ING054",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "How often (Sıklık Sorusu)",
    "source": "15. Hafta Revision Slayt 16",
    "question": "A: How often ________ to the cinema?   B: About once a month.",
    "options": [
      "do you going",
      "are you go",
      "are you going",
      "do you go"
    ],
    "answer": "D",
    "explanation": "'How often' (ne sıklıkla) alışkanlık sorar → Present Simple: How often do you go?"
  },
  {
    "id": "ING055",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (Şu An)",
    "source": "15. Hafta Revision Slayt 16",
    "question": "A: What ________?   B: I'm looking for my glasses.",
    "options": [
      "do you do",
      "are you doing",
      "is doing",
      "you are doing"
    ],
    "answer": "B",
    "explanation": "Cevap şimdiki zaman ('I'm looking for...') olduğu için soru da Present Continuous olur → What are you doing?"
  },
  {
    "id": "ING056",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (Geçici Yoğunluk)",
    "source": "15. Hafta Revision Slayt 17",
    "question": "Bill ________ really hard at the moment because his company has a big order.",
    "options": [
      "is work",
      "work",
      "works",
      "is working"
    ],
    "answer": "D",
    "explanation": "'at the moment' geçici/şu anki yoğunluğu belirtir → is working."
  },
  {
    "id": "ING057",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Eylem Anlamında 'have a shower'",
    "source": "15. Hafta Revision Slayt 17",
    "question": "A: Where's John?   B: He's in the bathroom. He ________ a shower.",
    "options": [
      "has",
      "is doing",
      "is making",
      "is having"
    ],
    "answer": "D",
    "explanation": "Duş almak ('have a shower') bir eylemdir, sahiplik değildir; şu an banyoda olduğu için 'is having' olur."
  },
  {
    "id": "ING058",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Sıklık Zarfı (Errata Düzeltilmiş)",
    "source": "15. Hafta Revision Slayt 17 (Düzeltilmiş)",
    "question": "My wife and I ________ 3 km twice a week.",
    "options": [
      "are running",
      "is running",
      "am running",
      "run"
    ],
    "answer": "D",
    "explanation": "'twice a week' (haftada iki kez) düzenli alışkanlıktır → Present Simple, çoğul özne → run. (Not: 15. Hf. slaytında A hatayla kırmızı işaretlenmiştir.)"
  },
  {
    "id": "ING059",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "'enjoy' İstisnası (12. Hf. Slayt 21)",
    "source": "15. Hafta Revision Slayt 17",
    "question": "A: ________ the party?   B: Yes, very much, thank you.",
    "options": [
      "Are you enjoying",
      "Do you enjoy",
      "Are you enjoy",
      "Do you enjoying"
    ],
    "answer": "A",
    "explanation": "Parti esnasında 'Eğleniyor musun?' diye sorulurken 'enjoy' fiili Present Continuous alabilir → Are you enjoying?"
  },
  {
    "id": "ING060",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Genel İklim Doğrusu",
    "source": "15. Hafta Revision Slayt 11",
    "question": "It ________ a lot in Tibet in winter.",
    "options": [
      "snow",
      "snows",
      "snowing",
      "is snowing"
    ],
    "answer": "B",
    "explanation": "Kışın Tibet'te çok kar yağması genel doğa gerçeğidir → Present Simple: It snows."
  },
  {
    "id": "ING061",
    "scope": "final",
    "category": "was_were",
    "topic": "Past to be (Belirli Yıl)",
    "source": "15. Hafta Revision Slayt 19",
    "question": "In summer 2019, I ________ in Brazil.",
    "options": [
      "was",
      "were",
      "did",
      "am"
    ],
    "answer": "A",
    "explanation": "2019 geçmiş yıldır; durum cümlesinde 'I' öznesi 'was' alır. ('did' eylem fiiliyle kullanılır.)"
  },
  {
    "id": "ING062",
    "scope": "final",
    "category": "was_were",
    "topic": "Past to be (Çoğul Özne)",
    "source": "15. Hafta Revision Slayt 19",
    "question": "I can't find my keys. They ________ here this morning.",
    "options": [
      "do",
      "was",
      "are",
      "were"
    ],
    "answer": "D",
    "explanation": "Anahtarlar sabah buradaydı (geçmiş) ve 'They' çoğuldur → were."
  },
  {
    "id": "ING063",
    "scope": "final",
    "category": "was_were",
    "topic": "Past to be (Olumsuz / Olumlu)",
    "source": "15. Hafta Revision Slayt 19",
    "question": "The lesson ________ boring. It ________ interesting.",
    "options": [
      "weren't – were",
      "isn't – wasn't",
      "weren't – was",
      "wasn't – was"
    ],
    "answer": "D",
    "explanation": "'The lesson' ve 'It' tekildir; sıkıcı değildi, ilginçti → wasn't – was."
  },
  {
    "id": "ING064",
    "scope": "final",
    "category": "was_were",
    "topic": "Past to be (Soru & Cevap)",
    "source": "15. Hafta Revision Slayt 19",
    "question": "A: When ________ your exam?   B: It ________ yesterday.",
    "options": [
      "were – was",
      "was – was",
      "were – were",
      "was – were"
    ],
    "answer": "B",
    "explanation": "'your exam' tekil (It) ve 'yesterday' geçmiş zaman → When was your exam? It was yesterday."
  },
  {
    "id": "ING065",
    "scope": "final",
    "category": "was_were",
    "topic": "Past to be ('People' Çoğuldur)",
    "source": "15. Hafta Revision Slayt 19",
    "question": "People ________ more polite in the past.",
    "options": [
      "is",
      "did",
      "were",
      "was"
    ],
    "answer": "C",
    "explanation": "'People' (insanlar) düzensiz çoğuldur (They) ve 'in the past' geçmiş zamandır → were."
  },
  {
    "id": "ING066",
    "scope": "final",
    "category": "was_were",
    "topic": "Past to be ('Everybody' Tekildir)",
    "source": "15. Hafta Revision Slayt 20",
    "question": "Everybody ________ in the class yesterday.",
    "options": [
      "is",
      "do",
      "was",
      "are"
    ],
    "answer": "C",
    "explanation": "'Everybody' tekil kabul edilir ve 'yesterday' geçmiş zamandır → was."
  },
  {
    "id": "ING067",
    "scope": "final",
    "category": "was_were",
    "topic": "There were vs. There aren't",
    "source": "15. Hafta Revision Slayt 20",
    "question": "There ________ a lot of cowboys in America in the past, but there ________ any now.",
    "options": [
      "were – aren't",
      "aren't – were",
      "weren't – were",
      "wasn't – was"
    ],
    "answer": "A",
    "explanation": "Geçmişte vardı (çoğul → were), ama şimdi hiç yok (çoğul olumsuz → aren't)."
  },
  {
    "id": "ING068",
    "scope": "final",
    "category": "was_were",
    "topic": "Past to be (Bileşik Çoğul Özne)",
    "source": "15. Hafta Revision Slayt 20",
    "question": "The professor and my best friends ________ at the campus last Monday.",
    "options": [
      "is",
      "are",
      "were",
      "was"
    ],
    "answer": "C",
    "explanation": "'The professor and my best friends' çoğuldur ve 'last Monday' geçmiştir → were."
  },
  {
    "id": "ING069",
    "scope": "final",
    "category": "was_were",
    "topic": "Past to be (Soru + Zarf + Cevap)",
    "source": "15. Hafta Revision Slayt 20",
    "question": "A: ________ you ill ________?   B: Yes, I ________.",
    "options": [
      "Were – yesterday – were",
      "Were – yesterday – was",
      "Was – yesterday – was",
      "Was – yesterday – were"
    ],
    "answer": "B",
    "explanation": "You → Were; I → was. Kısa cevapta 'Yes, I was.' kullanılır."
  },
  {
    "id": "ING070",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Film Türleri (15. Hf. Vocab)",
    "source": "15. Hafta Revision Slayt 21",
    "question": "You scream when you watch ________ films.",
    "options": [
      "horror",
      "documentary",
      "comedy",
      "musical"
    ],
    "answer": "A",
    "explanation": "İzleyince çığlık attıran (scream) film türü korku filmidir → horror."
  },
  {
    "id": "ING071",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu (15. Hf. Vocab)",
    "source": "15. Hafta Revision Slayt 21",
    "question": "Children are playing snowball outside. It is ________ today.",
    "options": [
      "snowy",
      "cloudy",
      "foggy",
      "sunny"
    ],
    "answer": "A",
    "explanation": "Kartopu (snowball) karlı havada oynanır → snowy."
  },
  {
    "id": "ING072",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri (15. Hf. Vocab)",
    "source": "15. Hafta Revision Slayt 21",
    "question": "In the winter, people often have ________.",
    "options": [
      "broken legs",
      "the flu",
      "sunburn",
      "backache"
    ],
    "answer": "B",
    "explanation": "Kışın insanların sık yakalandığı hastalık griptir → the flu. (sunburn=güneş yanığı)."
  },
  {
    "id": "ING073",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Sıra Sayıları & Günler",
    "source": "15. Hafta Revision Slayt 22",
    "question": "The seventh day of the week is ________.",
    "options": [
      "Monday",
      "Thursday",
      "Sunday",
      "Friday"
    ],
    "answer": "C",
    "explanation": "Haftanın 1. günü Monday (Pazartesi), 7. (seventh) günü Sunday (Pazar)'dır."
  },
  {
    "id": "ING074",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Sıra Sayıları & Aylar",
    "source": "15. Hafta Revision Slayt 22",
    "question": "The ________ month of the year is May.",
    "options": [
      "first",
      "sixth",
      "fifth",
      "tenth"
    ],
    "answer": "C",
    "explanation": "Mayıs (May) yılın 5. ayıdır → fifth (5th)."
  },
  {
    "id": "ING075",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Dış Görünüş Sıfatları",
    "source": "15. Hafta Revision Slayt 22",
    "question": "She can't reach the books on that shelf. She is ________.",
    "options": [
      "slim",
      "short",
      "strong",
      "tall"
    ],
    "answer": "B",
    "explanation": "Üst raftaki kitaplara yetişemeyen (can't reach) kişi kısa boyludur → short."
  },
  {
    "id": "ING076",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (quarter to)",
    "source": "10. Hafta Slayt 6",
    "question": "A: What time is it?   B: It is ________. (08:45)",
    "options": [
      "quarter past nine",
      "quarter to eight",
      "quarter to nine",
      "quarter past eight"
    ],
    "answer": "C",
    "explanation": "08:45 dokuza çeyrek var demektir → quarter to nine. (45 geçe bir sonraki saate bağlanır!)"
  },
  {
    "id": "ING077",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (past / to)",
    "source": "10. Hafta Slayt 7",
    "question": "A: What's the time?   B: It is ________. (11:55)",
    "options": [
      "five to twelve",
      "five past eleven",
      "five past twelve",
      "five to eleven"
    ],
    "answer": "A",
    "explanation": "11:55 on ikiye beş var → five to twelve."
  },
  {
    "id": "ING078",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Ünlem İpucu)",
    "source": "12. Hafta Slayt 6",
    "question": "Listen! Someone ________ on the door right now.",
    "options": [
      "knock",
      "are knocking",
      "knocks",
      "is knocking"
    ],
    "answer": "D",
    "explanation": "'Listen!' ve 'right now' şimdiki zaman ister; 'Someone' tekildir → is knocking."
  },
  {
    "id": "ING079",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Yazım Kuralı)",
    "source": "11. Hafta Slayt 13",
    "question": "Look! The cat ________ on the sofa at the moment.",
    "options": [
      "sits",
      "is sitting",
      "is siting",
      "are sitting"
    ],
    "answer": "B",
    "explanation": "Tek heceli + sesli + sessiz ile biten 'sit' fiilinde son harf çift yazılır → sitting."
  },
  {
    "id": "ING080",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Stative Verb: know",
    "source": "12. Hafta Slayt 20",
    "question": "Sorry, I ________ the answer to this question.",
    "options": [
      "not knowing",
      "am not knowing",
      "doesn't know",
      "don't know"
    ],
    "answer": "D",
    "explanation": "'know' (bilmek) durum fiilidir (stative), şimdiki zamanda kullanılmaz → I don't know."
  },
  {
    "id": "ING081",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple vs. Continuous",
    "source": "13. Hafta Slayt 15",
    "question": "I almost always ________ a suit to work, but today I ________ jeans.",
    "options": [
      "wear – am wearing",
      "wears – am wearing",
      "am wearing – wear",
      "wear – wearing"
    ],
    "answer": "A",
    "explanation": "'almost always' → Present Simple (wear); 'but today' → Present Continuous (am wearing)."
  },
  {
    "id": "ING082",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (Bilimsel Gerçek)",
    "source": "13. Hafta Slayt 21",
    "question": "The earth ________ around the sun.",
    "options": [
      "goes",
      "go",
      "is going",
      "going"
    ],
    "answer": "A",
    "explanation": "Bilimsel doğrular her zaman Present Simple ile söylenir; 'The earth' (It) → goes."
  },
  {
    "id": "ING083",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Tercih Kalıpları (prefer)",
    "source": "10. Hafta Slayt 19",
    "question": "A: What do you like for breakfast?   B: ________",
    "options": [
      "I prefer coffee to tea.",
      "I drive to work.",
      "I study in the library.",
      "I'd rather live alone."
    ],
    "answer": "A",
    "explanation": "Kahvaltıda ne sevildiği sorulduğunda uygun yanıt → I prefer coffee to tea."
  },
  {
    "id": "ING084",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Film Türleri",
    "source": "10. Hafta Slayt 21–31",
    "question": "Star Wars and The Matrix are famous ________ films.",
    "options": [
      "historical",
      "science-fiction",
      "musical",
      "romance"
    ],
    "answer": "B",
    "explanation": "Uzay, gelecek ve teknoloji konulu filmler bilim kurgudur → science-fiction."
  },
  {
    "id": "ING085",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Film Türleri",
    "source": "10. Hafta Slayt 25–31",
    "question": "A ________ gives real facts and information about nature, history or people.",
    "options": [
      "documentary",
      "horror",
      "cartoon",
      "fantasy"
    ],
    "answer": "A",
    "explanation": "Gerçek bilgi veren belgesel film türü → documentary."
  },
  {
    "id": "ING086",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu (Sıcaklık)",
    "source": "11. Hafta Slayt 25",
    "question": "I can't see the road ahead at all. It is very ________ this morning.",
    "options": [
      "sunny",
      "warm",
      "foggy",
      "windy"
    ],
    "answer": "C",
    "explanation": "Yolu görememe (can't see the way) sisli havanın özelliğidir → foggy."
  },
  {
    "id": "ING087",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu Sorma Kalıbı",
    "source": "11. Hafta Slayt 22 & 33",
    "question": "________ is the weather like in Aksaray today?",
    "options": [
      "Where",
      "When",
      "How",
      "What"
    ],
    "answer": "D",
    "explanation": "İki doğru kalıp vardır: 'What is the weather like?' (like varsa What!) veya 'How is the weather?' (like yoksa How)."
  },
  {
    "id": "ING088",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri",
    "source": "11. Hafta Slayt 32",
    "question": "You have ________. Don't go to work, take some aspirin and stay in bed.",
    "options": [
      "a fever",
      "a sunburn",
      "a broken leg",
      "a cut finger"
    ],
    "answer": "A",
    "explanation": "Aspirin alıp yatakta dinlenmek yüksek ateş (a fever) için verilir."
  },
  {
    "id": "ING089",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Sorusu Kalıbı",
    "source": "11. Hafta Slayt 26 & 33",
    "question": "A: ________?   B: I don't feel well. I have a terrible stomach ache.",
    "options": [
      "What's the weather like?",
      "What's wrong with you?",
      "Where are you from?",
      "What time is it?"
    ],
    "answer": "B",
    "explanation": "İyi görünmeyen birine 'Neyin var?' diye sormak için 'What's wrong with you?' veya 'What's the matter?' kullanılır."
  },
  {
    "id": "ING090",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Sıra Sayıları ve Aylar",
    "source": "13. Hafta Slayt 38",
    "question": "The eleventh month of the year is ________.",
    "options": [
      "October",
      "September",
      "November",
      "December"
    ],
    "answer": "C",
    "explanation": "11. (eleventh) ay Kasım'dır → November. (October=10., December=12., September=9.)."
  },
  {
    "id": "ING091",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Günler Sıralaması",
    "source": "13. Hafta Slayt 35",
    "question": "What day comes before Thursday?",
    "options": [
      "Tuesday",
      "Friday",
      "Monday",
      "Wednesday"
    ],
    "answer": "D",
    "explanation": "Perşembe'den (Thursday) bir önceki (before) gün Çarşamba'dır → Wednesday."
  },
  {
    "id": "ING092",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Mevsimler ve Aylar",
    "source": "13. Hafta Slayt 32",
    "question": "September, October and November are the months of ________.",
    "options": [
      "summer",
      "winter",
      "spring",
      "autumn"
    ],
    "answer": "D",
    "explanation": "Eylül, Ekim ve Kasım sonbahar aylarıdır → autumn (fall)."
  },
  {
    "id": "ING093",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Sıra Sayısı Yazımı",
    "source": "13. Hafta Slayt 25 & 30",
    "question": "Which ordinal number is spelled CORRECTLY for 12th?",
    "options": [
      "twelvth",
      "twelfth",
      "twentyth",
      "twelveth"
    ],
    "answer": "B",
    "explanation": "12th = twelfth ('ve' harfleri 'f'ye dönüşür — 13. Hafta Slayt 25 tablosu)."
  },
  {
    "id": "ING094",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (was/were)",
    "source": "14. Hafta Slayt 18",
    "question": "I can't find my book. It ________ here five minutes ago.",
    "options": [
      "were",
      "was",
      "am",
      "is"
    ],
    "answer": "B",
    "explanation": "'five minutes ago' geçmiş zamandır; 'It' tekildir → was."
  },
  {
    "id": "ING095",
    "scope": "final",
    "category": "was_were",
    "topic": "Past vs. Present Karşılaştırması",
    "source": "14. Hafta Slayt 19",
    "question": "They ________ students ten years ago, but now they ________ teachers.",
    "options": [
      "was – are",
      "were – are",
      "are – were",
      "were – is"
    ],
    "answer": "B",
    "explanation": "'ten years ago' geçmiş çoğul → were; 'but now' şimdiki çoğul → are."
  },
  {
    "id": "ING096",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (Olumsuz)",
    "source": "14. Hafta Slayt 27",
    "question": "Turkey ________ the first in the World Cup in 2002; it ________ the third.",
    "options": [
      "was – wasn't",
      "isn't – was",
      "wasn't – was",
      "weren't – was"
    ],
    "answer": "C",
    "explanation": "2002 yılı geçmiştir: Türkiye 1. değildi (wasn't), 3. oldu (was)."
  },
  {
    "id": "ING097",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Dış Görünüş Sıfatları",
    "source": "14. Hafta Slayt 23",
    "question": "Fatma is only 40 kilos. She is very ________.",
    "options": [
      "plump",
      "old",
      "fat",
      "slim"
    ],
    "answer": "D",
    "explanation": "40 kilo olan kişi zayıf/incedir → slim."
  },
  {
    "id": "ING098",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Verb to be ('your' Tuzağı)",
    "source": "8. Hafta Revision Slayt 4",
    "question": "Who ________ your English teacher?",
    "options": [
      "am",
      "are",
      "is",
      "does"
    ],
    "answer": "C",
    "explanation": "'your' kelimesine değil yanındaki 'English teacher' ismine bakılır; tekil olduğu için 'is' gelir."
  },
  {
    "id": "ING099",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Articles (a / an Ses Kuralı)",
    "source": "2. Hafta Slayt 26 & 42",
    "question": "Mary is ________ university student and she waits for ________ hour.",
    "options": [
      "a – a",
      "an – a",
      "an – an",
      "a – an"
    ],
    "answer": "D",
    "explanation": "Yazılışa değil okunuşa bakılır: university (/yu/) → a; hour ('h' okunmaz) → an."
  },
  {
    "id": "ING100",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Mekanlar ve İhtiyaçlar",
    "source": "8. Hafta & Vize Tekrarı",
    "question": "When you need medicine or aspirin, you go to a ________.",
    "options": [
      "bakery",
      "pet shop",
      "pharmacy",
      "butcher's"
    ],
    "answer": "C",
    "explanation": "İlaç (medicine) almak için eczaneye gidilir → pharmacy / chemist's."
  },
  {
    "id": "ING101",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (quarter past)",
    "source": "10. Hafta Slayt 6",
    "question": "A: What time is it?   B: It is ________. (13:15)",
    "options": [
      "half past one",
      "quarter past two",
      "quarter past one",
      "quarter to one"
    ],
    "answer": "C",
    "explanation": "13:15 = öğleden sonra 1:15 → quarter past one."
  },
  {
    "id": "ING102",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (to Kuralı)",
    "source": "10. Hafta Slayt 7",
    "question": "A: What time is it?   B: It is ________. (10:47)",
    "options": [
      "thirteen past ten",
      "thirteen to ten",
      "thirteen to eleven",
      "forty-seven to eleven"
    ],
    "answer": "C",
    "explanation": "60 - 47 = 13 dakika var; bir sonraki saat 11 → thirteen to eleven."
  },
  {
    "id": "ING103",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Tercih Sorusu",
    "source": "10. Hafta Slayt 20",
    "question": "A: What is your opinion about extreme sports?   B: ________",
    "options": [
      "I would like to eat chicken for dinner.",
      "I prefer drinking coffee to hot tea.",
      "In my opinion, they are quite dangerous.",
      "I believe they are really very delicious."
    ],
    "answer": "C",
    "explanation": "Ekstrem sporlar hakkındaki görüşe mantıklı yanıt: 'In my opinion, they are quite dangerous.'"
  },
  {
    "id": "ING104",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Film Türleri",
    "source": "10. Hafta Slayt 27–31",
    "question": "A ________ film is mainly about love and relationships.",
    "options": [
      "horror",
      "war",
      "thriller",
      "romance"
    ],
    "answer": "D",
    "explanation": "Aşk ve ilişkiler üzerine kurulu film türü → romance."
  },
  {
    "id": "ING105",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Yazım: -e düşer)",
    "source": "11. Hafta Slayt 13",
    "question": "Look at the couple! They ________ together on the stage.",
    "options": [
      "is dancing",
      "are dancing",
      "dance",
      "are danceing"
    ],
    "answer": "B",
    "explanation": "Sonu '-e' ile biten fiillerde '-e' düşer: dance → dancing; They → are dancing."
  },
  {
    "id": "ING106",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Kısa Cevap)",
    "source": "12. Hafta Slayt 15",
    "question": "A: ________ his parents meeting you at the station?   B: No, they ________.",
    "options": [
      "Are – aren't",
      "Do – don't",
      "Is – isn't",
      "Are – isn't"
    ],
    "answer": "A",
    "explanation": "'his parents' çoğuldur ve fiilde '-ing' vardır → Are ...? No, they aren't."
  },
  {
    "id": "ING107",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Stative Verb: want",
    "source": "12. Hafta Slayt 19",
    "question": "Keimo ________ a new laptop for his university lessons.",
    "options": [
      "is wanting",
      "wanting",
      "want",
      "wants"
    ],
    "answer": "D",
    "explanation": "'want' (istemek) stative fiildir, Present Continuous almaz → Keimo wants."
  },
  {
    "id": "ING108",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple vs. Continuous",
    "source": "13. Hafta Slayt 8",
    "question": "I always ________ tea at breakfast, but this morning I ________ coffee.",
    "options": [
      "drinks – am drinking",
      "drink – am drinking",
      "drink – drinking",
      "am drinking – drink"
    ],
    "answer": "B",
    "explanation": "'always' alışkanlık (Present Simple → drink); 'but this morning' geçici durum (Present Continuous → am drinking)."
  },
  {
    "id": "ING109",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (Ders/Tren Tarifesi)",
    "source": "13. Hafta Slayt 10",
    "question": "The train ________ from the station at seven every morning.",
    "options": [
      "leave",
      "leaves",
      "is leaving",
      "leaving"
    ],
    "answer": "B",
    "explanation": "Tren, uçak ve ders tarifeleri Present Simple ile anlatılır; 'The train' tekil → leaves."
  },
  {
    "id": "ING110",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (Kesin Plan)",
    "source": "13. Hafta Slayt 10",
    "question": "I bought the tickets yesterday. We ________ to Izmir tomorrow.",
    "options": [
      "are flying",
      "fly",
      "flies",
      "is flying"
    ],
    "answer": "A",
    "explanation": "Bileti alınmış yakın gelecek planları Present Continuous ile ifade edilir → We are flying."
  },
  {
    "id": "ING111",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu (Sıcaklık)",
    "source": "11. Hafta Slayt 25",
    "question": "You can easily fly a kite in the park when it is ________.",
    "options": [
      "snowy",
      "windy",
      "rainy",
      "foggy"
    ],
    "answer": "B",
    "explanation": "Uçurtma (kite) rüzgârlı havada uçurulur → windy."
  },
  {
    "id": "ING112",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu (Termometre)",
    "source": "11. Hafta Slayt 23",
    "question": "The temperature is 0°C outside. The weather is ________.",
    "options": [
      "partly cloudy",
      "freezing",
      "below zero",
      "very humid"
    ],
    "answer": "B",
    "explanation": "11. Hafta Slayt 23 termometre tablosu: 0°C = freezing (dondurucu soğuk). (humid=nemli ve sıcak)."
  },
  {
    "id": "ING113",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri",
    "source": "11. Hafta Slayt 27",
    "question": "Don't stay under the hot sun for hours, or you will get ________.",
    "options": [
      "a sore throat",
      "a broken leg",
      "a toothache",
      "sunburn"
    ],
    "answer": "D",
    "explanation": "Güneş altında uzun süre kalmak güneş yanığına yol açar → sunburn."
  },
  {
    "id": "ING114",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri",
    "source": "11. Hafta Slayt 27",
    "question": "I can't talk easily because I have a ________.",
    "options": [
      "sore throat",
      "broken leg",
      "sunburn",
      "backache"
    ],
    "answer": "A",
    "explanation": "Konuşmayı zorlaştıran boğaz ağrısı/şişliği → a sore throat."
  },
  {
    "id": "ING115",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Mevsimler ve Aylar",
    "source": "13. Hafta Slayt 32",
    "question": "December, January and February are the months of ________.",
    "options": [
      "summer",
      "spring",
      "autumn",
      "winter"
    ],
    "answer": "D",
    "explanation": "Aralık, Ocak ve Şubat kış aylarıdır → winter."
  },
  {
    "id": "ING116",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Günler Sıralaması",
    "source": "13. Hafta Slayt 38",
    "question": "The start of the working week is ________.",
    "options": [
      "Friday",
      "Saturday",
      "Monday",
      "Sunday"
    ],
    "answer": "C",
    "explanation": "Çalışma haftasının başlangıcı Pazartesi'dir → Monday."
  },
  {
    "id": "ING117",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Sıra Sayıları",
    "source": "13. Hafta Slayt 34",
    "question": "September is the ________ month of the year.",
    "options": [
      "seventh",
      "eighth",
      "ninth",
      "tenth"
    ],
    "answer": "C",
    "explanation": "Eylül yılın 9. ayıdır → ninth (dikkat: 'nine'daki 'e' düşer, 'ninth' yazılır!)."
  },
  {
    "id": "ING118",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Özel Günler (13. Hf. Okuma)",
    "source": "13. Hafta Slayt 23–24",
    "question": "People dress up in costumes and children collect candy on ________.",
    "options": [
      "Halloween",
      "Monday",
      "New Year's Day",
      "Canada Day"
    ],
    "answer": "A",
    "explanation": "13. Hafta okuma parçası: Kostüm giymek ve 'trick or treat' ile şeker toplamak Halloween (31 Ekim) geleneğidir."
  },
  {
    "id": "ING119",
    "scope": "final",
    "category": "was_were",
    "topic": "Past vs. Present (Tekil İsim)",
    "source": "14. Hafta Slayt 19",
    "question": "Demet's hair ________ short last week, but now it ________ long.",
    "options": [
      "was – is",
      "is – are",
      "is – was",
      "were – are"
    ],
    "answer": "A",
    "explanation": "'hair' tekil/sayılamaz kabul edilir: 'last week' → was; 'now' → is."
  },
  {
    "id": "ING120",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (There were)",
    "source": "14. Hafta Slayt 18",
    "question": "In 2000, there ________ ten cinemas in my hometown.",
    "options": [
      "was",
      "am",
      "is",
      "were"
    ],
    "answer": "D",
    "explanation": "'In 2000' geçmiş zaman + 'ten cinemas' çoğul → there were."
  },
  {
    "id": "ING121",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (Soru: How old)",
    "source": "14. Hafta Slayt 19",
    "question": "How old ________ you last year?",
    "options": [
      "do",
      "were",
      "was",
      "are"
    ],
    "answer": "B",
    "explanation": "'last year' geçmiş zaman + 'you' öznesi daima 'were' alır → How old were you?"
  },
  {
    "id": "ING122",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Dış Görünüş Sıfatları",
    "source": "14. Hafta Slayt 23",
    "question": "Kerem exercises every day and is very sportive. He is ________.",
    "options": [
      "well-built",
      "middle-aged",
      "overweight",
      "very short"
    ],
    "answer": "A",
    "explanation": "Sportif ve yapılı vücut → well-built."
  },
  {
    "id": "ING123",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Present Simple (He/She/It)",
    "source": "8. Hafta Revision Slayt 13",
    "question": "My father ________ like fast food.",
    "options": [
      "don't",
      "isn't",
      "aren't",
      "doesn't"
    ],
    "answer": "D",
    "explanation": "'like' eylem/fiil cümlesidir, 'isn't' gelmez; 'My father' (He) olumsuzda → doesn't."
  },
  {
    "id": "ING124",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Düzensiz Çoğullar",
    "source": "2. Hafta Revision Slayt 42",
    "question": "Tigers have very sharp ________.",
    "options": [
      "tooths",
      "tooth",
      "teeth",
      "teeths"
    ],
    "answer": "C",
    "explanation": "'tooth' kelimesinin çoğulu düzensizdir → teeth ('teeths' veya 'tooths' yoktur)."
  },
  {
    "id": "ING125",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Aile Bireyleri",
    "source": "1. Hafta Slayt 37",
    "question": "My brother's daughter is my ________.",
    "options": [
      "cousin",
      "niece",
      "aunt",
      "nephew"
    ],
    "answer": "B",
    "explanation": "Erkek kardeşin kızı = kız yeğen → niece. (Erkek yeğen = nephew)."
  },
  {
    "id": "ING126",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (half past)",
    "source": "10. Hafta Slayt 6",
    "question": "A: What time is it?   B: It is ________. (17:30)",
    "options": [
      "quarter past five",
      "half to six",
      "five o'clock",
      "half past five"
    ],
    "answer": "D",
    "explanation": "17:30 öğleden sonra 5:30 demektir → half past five."
  },
  {
    "id": "ING127",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (Dijital Eşleştirme)",
    "source": "10. Hafta Slayt 6",
    "question": "\"It is quarter to twelve.\" saat kaçtır?",
    "options": [
      "11:45",
      "12:15",
      "12:45",
      "11:15"
    ],
    "answer": "A",
    "explanation": "On ikiye çeyrek var = 11:45."
  },
  {
    "id": "ING128",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Would rather vs. Prefer",
    "source": "10. Hafta Slayt 16",
    "question": "I'd rather go camping ________ go on a safari.",
    "options": [
      "than",
      "for",
      "with",
      "to"
    ],
    "answer": "A",
    "explanation": "Kalıp farkı: 'prefer ... TO ...', ama 'would rather ... THAN ...'!"
  },
  {
    "id": "ING129",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Film Türleri",
    "source": "10. Hafta Slayt 22–31",
    "question": "A ________ film is about soldiers, battles and history.",
    "options": [
      "war",
      "romance",
      "comedy",
      "musical"
    ],
    "answer": "A",
    "explanation": "Askerler ve muharebeleri anlatan film türü → war movie/film."
  },
  {
    "id": "ING130",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Bileşik Özne)",
    "source": "11. Hafta Revision Slayt 32",
    "question": "Oğuz and I ________ chess now.",
    "options": [
      "am playing",
      "play",
      "is playing",
      "are playing"
    ],
    "answer": "D",
    "explanation": "'Oğuz and I' = We (çoğul) ve 'now' → are playing. ('I' görünce sakın 'am' işaretleme!)"
  },
  {
    "id": "ING131",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Olumsuz/Soru)",
    "source": "11. Hafta Slayt 17",
    "question": "A: ________ you writing an e-mail to your sister?   B: No, I'm ________ to my boss.",
    "options": [
      "Do – write",
      "Is – writing",
      "Are – writing",
      "Don't – writing"
    ],
    "answer": "C",
    "explanation": "Soru fiilde '-ing' taşıdığı için 'Are' ile sorulur; cevap da 'I'm writing' olur."
  },
  {
    "id": "ING132",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Stative Verb: belong",
    "source": "12. Hafta Slayt 20",
    "question": "That red car ________ to my uncle.",
    "options": [
      "is belonging",
      "belong",
      "belonging",
      "belongs"
    ],
    "answer": "D",
    "explanation": "'belong' (ait olmak) stative fiildir, '-ing' almaz; 'That red car' tekil → belongs."
  },
  {
    "id": "ING133",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (Çoğul Rutin)",
    "source": "13. Hafta Revision Slayt 36",
    "question": "Mr. and Mrs. Bolt ________ to work together every day.",
    "options": [
      "is driving",
      "drives",
      "are driving",
      "drive"
    ],
    "answer": "D",
    "explanation": "'every day' Present Simple ister; Mr. and Mrs. Bolt (They) ek almaz → drive."
  },
  {
    "id": "ING134",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (Şu An)",
    "source": "13. Hafta Revision Slayt 36",
    "question": "I am busy right now. I ________ breakfast.",
    "options": [
      "having",
      "am have",
      "have",
      "am having"
    ],
    "answer": "D",
    "explanation": "'have breakfast' eylem fiilidir; 'right now' ile → am having."
  },
  {
    "id": "ING135",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (Soru: Çoğul)",
    "source": "13. Hafta Slayt 21",
    "question": "________ your sister and brother speak Turkish?",
    "options": [
      "Is",
      "Do",
      "Does",
      "Are"
    ],
    "answer": "B",
    "explanation": "'speak' yalın fiildir (am/is/are elenir); 'your sister and brother' çoğuldur → Do."
  },
  {
    "id": "ING136",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu (Sıcaklık)",
    "source": "11. Hafta Revision Slayt 32",
    "question": "It is -15 degrees outside. It is very ________ today.",
    "options": [
      "hot",
      "warm",
      "cold",
      "sunny"
    ],
    "answer": "C",
    "explanation": "-15 derece dışarısı çok soğuktur → cold."
  },
  {
    "id": "ING137",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu",
    "source": "11. Hafta Slayt 25",
    "question": "Wear your sunglasses! Today it is very ________.",
    "options": [
      "foggy",
      "rainy",
      "sunny",
      "cloudy"
    ],
    "answer": "C",
    "explanation": "Güneş gözlüğü (sunglasses) güneşli havada takılır → sunny."
  },
  {
    "id": "ING138",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri",
    "source": "11. Hafta Slayt 27",
    "question": "Ali fell down the stairs and now he has a ________. He can't walk.",
    "options": [
      "cough",
      "broken leg",
      "headache",
      "sunburn"
    ],
    "answer": "B",
    "explanation": "Merdivenden düşüp yürüyememek kırık bacak (broken leg) durumudur."
  },
  {
    "id": "ING139",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri",
    "source": "11. Hafta Slayt 27 & 32",
    "question": "I ate too much junk food, so I have a terrible ________.",
    "options": [
      "sore throat",
      "stomach ache",
      "broken leg",
      "toothache"
    ],
    "answer": "B",
    "explanation": "Çok abur cubur yemek karın/mide ağrısı yapar → stomach ache."
  },
  {
    "id": "ING140",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Mevsimler ve Aktiviteler",
    "source": "13. Hafta Revision Slayt 37",
    "question": "Polar bears sleep for months during ________.",
    "options": [
      "fall",
      "summer",
      "winter",
      "spring"
    ],
    "answer": "C",
    "explanation": "Kutup ayıları kış uykusuna kışın yatar → winter."
  },
  {
    "id": "ING141",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Günler Sıralaması",
    "source": "13. Hafta Revision Slayt 38",
    "question": "The day before Saturday is ________.",
    "options": [
      "Friday",
      "Thursday",
      "Sunday",
      "Monday"
    ],
    "answer": "A",
    "explanation": "Cumartesi'den (Saturday) önceki (before) gün Cuma'dır → Friday."
  },
  {
    "id": "ING142",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Günler Sıralaması",
    "source": "13. Hafta Revision Slayt 38",
    "question": "The weekend ends on ________.",
    "options": [
      "Saturday",
      "Friday",
      "Monday",
      "Sunday"
    ],
    "answer": "D",
    "explanation": "Hafta sonu (weekend) Pazar günü biter → Sunday."
  },
  {
    "id": "ING143",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Sıra Sayıları (Büyük Sayılar)",
    "source": "13. Hafta Slayt 29–30",
    "question": "How do we write '80th' in words?",
    "options": [
      "eighty-first",
      "eightieth",
      "eighth",
      "eightyth"
    ],
    "answer": "B",
    "explanation": "Sonu '-y' ile biten onluklarda '-y' düşer, '-ieth' gelir: eighty → eightieth."
  },
  {
    "id": "ING144",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (was/were)",
    "source": "14. Hafta Slayt 8",
    "question": "Meltem and Selma ________ best friends in high school.",
    "options": [
      "are",
      "were",
      "was",
      "is"
    ],
    "answer": "B",
    "explanation": "'in high school' geçmiş zamandır; iki kişi (They) → were."
  },
  {
    "id": "ING145",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (Soru: Where)",
    "source": "14. Hafta Revision Slayt 27",
    "question": "Where ________ your mother? ________ she at home in the morning?",
    "options": [
      "were – Is",
      "am – Was",
      "was – Was",
      "is – Was"
    ],
    "answer": "C",
    "explanation": "'in the morning' geçmişte kalan zaman; 'your mother' ve 'she' tekildir → was – Was."
  },
  {
    "id": "ING146",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (Olumsuz)",
    "source": "14. Hafta Revision Slayt 27",
    "question": "I ________ fond of going to school last year, but I miss it now.",
    "options": [
      "am not",
      "wasn't",
      "weren't",
      "isn't"
    ],
    "answer": "B",
    "explanation": "'last year' + 'I' + 'but I miss it now' (zıtlık) → wasn't."
  },
  {
    "id": "ING147",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Dış Görünüş Sıfatları",
    "source": "14. Hafta Slayt 22–23",
    "question": "Hande is neither fat nor slim. She is ________.",
    "options": [
      "plump",
      "tall",
      "young",
      "short"
    ],
    "answer": "A",
    "explanation": "Ne şişman ne de zayıf, balık etli/tombul → plump."
  },
  {
    "id": "ING148",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Modal Verb: Can + V1",
    "source": "4. Hafta & 8. Hafta Slayt 16",
    "question": "His sister can ________ seventy words in a minute.",
    "options": [
      "types",
      "type",
      "is typing",
      "typed"
    ],
    "answer": "B",
    "explanation": "'can / can't' sonrası fiil tüm öznelerde daima yalın (V1) kalır → type."
  },
  {
    "id": "ING149",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Countable / Uncountable (bread)",
    "source": "8. Hafta Revision Slayt 19",
    "question": "Have you got ________ bread at home?",
    "options": [
      "an",
      "many",
      "any",
      "a"
    ],
    "answer": "C",
    "explanation": "'bread' (ekmek) İngilizcede sayılamaz (a/many almaz); soru cümlesinde → any."
  },
  {
    "id": "ING150",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Ülke vs. Milliyet",
    "source": "1. Hafta & Vize Tekrarı",
    "question": "Taco and guacamole are ________ food, and coffee is produced in ________.",
    "options": [
      "Mexican – Brazil",
      "Mexico – Brazilian",
      "Mexico – Brazil",
      "Mexican – Brazilian"
    ],
    "answer": "A",
    "explanation": "İsimden önce milliyet sıfatı (Mexican food), 'in' edatından sonra ülke adı (in Brazil) gelir."
  },
  {
    "id": "ING151",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Rob's Day (10. Hf.)",
    "source": "10. Hafta Slayt 3–4",
    "question": "(Rob's Day) Rob has breakfast at 6:45 a.m. and arrives home at 6:15 p.m. Which statement is TRUE?",
    "options": [
      "Rob arrives home at quarter past six.",
      "Rob always drinks orange juice.",
      "Rob has breakfast at quarter past six.",
      "Rob wakes up at half past six."
    ],
    "answer": "A",
    "explanation": "6:15 p.m. = quarter past six (doğru). 6:45 = quarter to seven'dır; bazen kahve tercih ettiği için 'always orange juice' yanlıştır."
  },
  {
    "id": "ING152",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Diyalog: Betty & Tom (10. Hf.)",
    "source": "10. Hafta Slayt 32–33",
    "question": "(Betty & Tom) Tom says: \"I prefer lying on a beach to paragliding.\" What does Tom want?",
    "options": [
      "A very active adventure holiday",
      "A crowded city tour",
      "Climbing mountains in Canada",
      "A quiet and relaxing holiday"
    ],
    "answer": "D",
    "explanation": "Tom kumsalda uzanmayı tercih ediyor ve 'I don't fancy anything too active' diyor → sakin/dinlendirici tatil."
  },
  {
    "id": "ING153",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Fikir Sorma (10. Hf.)",
    "source": "10. Hafta Slayt 19",
    "question": "A: ________?   B: I think tennis is a great sport.",
    "options": [
      "Can you play tennis?",
      "What do you think about tennis?",
      "Where do you play tennis?",
      "Who do you play with?"
    ],
    "answer": "B",
    "explanation": "'I think...' ile başlayan fikir cümlesinin sorusu → What do you think about tennis?"
  },
  {
    "id": "ING154",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Fikir Sorma (10. Hf.)",
    "source": "10. Hafta Slayt 20",
    "question": "A: ________?   B: I think English is easy, but Japanese is very hard to learn.",
    "options": [
      "What do you like doing at weekends?",
      "What is your opinion about foreign languages?",
      "What do you think about going abroad?",
      "What do you prefer for dinner?"
    ],
    "answer": "B",
    "explanation": "İngilizce ve Japonca yabancı dillerdir → What is your opinion about foreign languages?"
  },
  {
    "id": "ING155",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Leyla & Friends (11. Hf.)",
    "source": "11. Hafta Slayt 3–5",
    "question": "(11. Hafta Okuma) Ayla and Bahar are in Uludağ today. What are they doing?",
    "options": [
      "They are skiing in the snow.",
      "They are playing tennis.",
      "They are working in the office.",
      "They are swimming at the beach."
    ],
    "answer": "A",
    "explanation": "Ayla mesajında: 'Bahar and I are skiing today. It's snowing here.' diyor."
  },
  {
    "id": "ING156",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Selena in New York (11. Hf.)",
    "source": "11. Hafta Slayt 20–21",
    "question": "(Selena's E-mail) Where is Selena sitting while writing to Sydney?",
    "options": [
      "In a café with her cousin",
      "At a museum in Paris",
      "On a bus in London",
      "Under a tree in Central Park"
    ],
    "answer": "D",
    "explanation": "Selena: 'We are in Central Park. I am sitting under a tree, listening to my radio and writing to you.'"
  },
  {
    "id": "ING157",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Selena in New York (11. Hf.)",
    "source": "11. Hafta Slayt 20–21",
    "question": "(Selena's E-mail) What is Selena's mother doing in Central Park?",
    "options": [
      "She is playing with Linda and eating popcorn on the grass.",
      "She is jogging around the park with two Canadian friends.",
      "She is walking two dogs along the sunny park path.",
      "She is reading The New York Post under a big tree."
    ],
    "answer": "A",
    "explanation": "Metinde: 'My mother is playing with my little sister Linda on the grass and they are eating popcorn.'"
  },
  {
    "id": "ING158",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Diyalog: Jack & Nancy (11. Hf.)",
    "source": "11. Hafta Slayt 30–31",
    "question": "(Jack & Nancy) Where is Nancy going to buy some real medicine for Jack?",
    "options": [
      "To the library",
      "To the chemist's",
      "To the supermarket",
      "To the bakery"
    ],
    "answer": "B",
    "explanation": "Nancy: 'I can go to the chemist's.' (chemist's = pharmacy = eczane)."
  },
  {
    "id": "ING159",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "11. Hafta Revision Testi",
    "source": "11. Hafta Slayt 32",
    "question": "Ahmet ________ a talk show at the moment.",
    "options": [
      "are watching",
      "is watches",
      "is watch",
      "is watching"
    ],
    "answer": "D",
    "explanation": "Ahmet (He) + 'at the moment' → is watching."
  },
  {
    "id": "ING160",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "11. Hafta Revision Testi",
    "source": "11. Hafta Slayt 17",
    "question": "Oh no! Ron ________. He is allergic to cats.",
    "options": [
      "sneezes",
      "doesn't sneeze",
      "sneezing",
      "is sneezing"
    ],
    "answer": "D",
    "explanation": "'Oh no!' şu an gerçekleşen eylemi gösterir → is sneezing (hapşırıyor)."
  },
  {
    "id": "ING161",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Diyalog: At Home (12. Hf.)",
    "source": "12. Hafta Slayt 3–4",
    "question": "(Atticus & Scout) Why isn't Scout helping her mum in the kitchen?",
    "options": [
      "Because she is talking on the mobile phone.",
      "Because she is studying for a school exam.",
      "Because she is walking her dog in the park.",
      "Because her mum doesn't want her help right now."
    ],
    "answer": "D",
    "explanation": "Scout: 'No, I am not. Because she doesn't want my help.'"
  },
  {
    "id": "ING162",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Diyalog: Kelly & Gweyne (12. Hf.)",
    "source": "12. Hafta Slayt 16",
    "question": "Kelly: ________ Brad washing the dishes?   Gweyne: No, he ________. He ________ talking on the phone.",
    "options": [
      "Is – doesn't – are",
      "Does – doesn't – is",
      "Is – isn't – is",
      "Are – aren't – is"
    ],
    "answer": "C",
    "explanation": "Present Continuous soru ve kısa cevap → Is Brad...? No, he isn't. He is talking..."
  },
  {
    "id": "ING163",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Ural & Miss Tomkins (12. Hf.)",
    "source": "12. Hafta Slayt 32–33",
    "question": "(Ural's Story) Why can't Ural go into the classroom at 09:15?",
    "options": [
      "Because he is ill.",
      "Because there is no teacher.",
      "Because he is late.",
      "Because he is talking on the phone."
    ],
    "answer": "C",
    "explanation": "Ural: 'I can't go into the class because I am late. Miss Tomkins gets angry with me when I'm late.'"
  },
  {
    "id": "ING164",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Okuma: Ural & Miss Tomkins (12. Hf.)",
    "source": "12. Hafta Slayt 32",
    "question": "There are tests every week, and my friends often ________ about them, but Miss Tomkins ________.",
    "options": [
      "complain – isn't agree",
      "complain – doesn't agree",
      "are complaining – isn't agreeing",
      "complains – don't agree"
    ],
    "answer": "B",
    "explanation": "'every week' & 'often' → Present Simple (complain); 'agree' stative fiildir → doesn't agree."
  },
  {
    "id": "ING165",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Diyalog: Jan & Luke (13. Hf.)",
    "source": "13. Hafta Slayt 3–4",
    "question": "(Jan & Luke) Why are lots of people staying at home in London today?",
    "options": [
      "Because it is raining heavily all over the city.",
      "Because everyone is watching a football match on TV.",
      "Because it is snowing heavily and trains aren't running.",
      "Because it is a national holiday across the country."
    ],
    "answer": "C",
    "explanation": "Luke: 'It's really snowing a lot. So the trains and buses aren't running. Lots of people are staying at home.'"
  },
  {
    "id": "ING166",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Diyalog: Jan & Luke (13. Hf.)",
    "source": "13. Hafta Slayt 5",
    "question": "Luke: The underground ________ today, and the trains and buses ________.",
    "options": [
      "aren't working – isn't running",
      "isn't working – aren't running",
      "isn't work – aren't run",
      "doesn't work – don't run"
    ],
    "answer": "B",
    "explanation": "'today' bugüne özgü geçici durumdur → Present Continuous: isn't working / aren't running."
  },
  {
    "id": "ING167",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Canada Day (13. Hf.)",
    "source": "13. Hafta Slayt 23–24",
    "question": "(Canada Day) When do Canadians celebrate Canada Day?",
    "options": [
      "On May the first",
      "On July the first",
      "On January the first",
      "On October the thirty-first"
    ],
    "answer": "B",
    "explanation": "Metinde: 'In Canada we celebrate Canada Day on July the first.' (1 Temmuz)."
  },
  {
    "id": "ING168",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "13. Hafta Odd One Out",
    "source": "13. Hafta Slayt 35",
    "question": "Choose the odd one out (farklı olanı seçiniz): AUTUMN — OCTOBER — WINTER — SUMMER",
    "options": [
      "OCTOBER",
      "AUTUMN",
      "SUMMER",
      "WINTER"
    ],
    "answer": "A",
    "explanation": "Autumn, winter ve summer mevsimdir; OCTOBER (Ekim) bir aydır."
  },
  {
    "id": "ING169",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "13. Hafta Revision Testi",
    "source": "13. Hafta Slayt 38",
    "question": "A cup of hot chocolate is very popular in ________ to stay warm.",
    "options": [
      "winter",
      "summer",
      "Tuesday",
      "spring"
    ],
    "answer": "A",
    "explanation": "Sıcak kalmak için sıcak çikolata kışın (winter) popülerdir."
  },
  {
    "id": "ING170",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Metin at ASÜ (14. Hf.)",
    "source": "14. Hafta Slayt 3",
    "question": "(Metin's Text) Where was Metin last year, and where is he studying now?",
    "options": [
      "He was in Izmir last year; now he is in Istanbul.",
      "He was in Aksaray last year; now he is in Sakarya.",
      "He was in Sakarya last year; now at Aksaray University.",
      "He was in Ankara last year; now he is in Sakarya."
    ],
    "answer": "C",
    "explanation": "Metin: 'I am studying at the University of Aksaray... Last year, I was with my family in Sakarya.'"
  },
  {
    "id": "ING171",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Cold Monday (14. Hf.)",
    "source": "14. Hafta Slayt 24–25",
    "question": "(Cold Monday) Why were the classrooms freezing on Monday?",
    "options": [
      "Because the classroom windows were left wide open.",
      "Because the teacher was absent and sick in bed.",
      "Because the heat in the school was completely broken.",
      "Because there were twenty-five students in the yard."
    ],
    "answer": "C",
    "explanation": "Metinde: 'the classrooms were cold because the heat in the school was broken.'"
  },
  {
    "id": "ING172",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Okuma: Cold Monday (14. Hf.)",
    "source": "14. Hafta Slayt 24–25",
    "question": "(Cold Monday) What happened on Tuesday?",
    "options": [
      "The weather outside became much colder than on Monday.",
      "The school remained completely closed for a whole week.",
      "The heat was fixed, but the teacher was sick in bed.",
      "There weren't any students in the cold classroom at all."
    ],
    "answer": "C",
    "explanation": "Metinde: 'The heat was fixed on Tuesday... There were 25 students, but the teacher was not there. He was sick in bed!'"
  },
  {
    "id": "ING173",
    "scope": "final",
    "category": "was_were",
    "topic": "14. Hafta Revision Testi",
    "source": "14. Hafta Slayt 27",
    "question": "How ________ your school life last year?",
    "options": [
      "were",
      "is",
      "was",
      "am"
    ],
    "answer": "C",
    "explanation": "'your school life' tekildir (It) ve 'last year' geçmiştir → was."
  },
  {
    "id": "ING174",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Dış Görünüş Zıt Anlam",
    "source": "14. Hafta Slayt 22",
    "question": "Which pair of opposite appearance adjectives is CORRECT?",
    "options": [
      "young × slim",
      "plump × short",
      "fat × old",
      "tall × short"
    ],
    "answer": "D",
    "explanation": "Zıt çiftler: tall × short, young × old, plump × slim, well-built × fat."
  },
  {
    "id": "ING175",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "11. Hafta Revision Testi",
    "source": "11. Hafta Slayt 33",
    "question": "I don't like winter. I hate ________ weather.",
    "options": [
      "cold",
      "hot",
      "sunny",
      "warm"
    ],
    "answer": "A",
    "explanation": "Kışı sevmeyen kişi soğuk (cold) havadan nefret eder."
  },
  {
    "id": "ING176",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (every day)",
    "source": "12. Hafta Slayt 34",
    "question": "Every day he ________ two glasses of orange juice.",
    "options": [
      "are drinking",
      "drinks",
      "drink",
      "is drinking"
    ],
    "answer": "B",
    "explanation": "'Every day' düzenli alışkanlık → Present Simple; He → drinks."
  },
  {
    "id": "ING177",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (at present)",
    "source": "12. Hafta Slayt 34",
    "question": "She ________ a good novel at present.",
    "options": [
      "reads",
      "are reading",
      "is reading",
      "read"
    ],
    "answer": "C",
    "explanation": "'at present' (şu sıralar) Present Continuous ister → is reading."
  },
  {
    "id": "ING178",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (usually)",
    "source": "12. Hafta Slayt 34",
    "question": "They usually ________ a party on Saturdays.",
    "options": [
      "has",
      "have",
      "is having",
      "are having"
    ],
    "answer": "B",
    "explanation": "'usually' ve 'on Saturdays' alışkanlık → They have."
  },
  {
    "id": "ING179",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (right now)",
    "source": "12. Hafta Slayt 35",
    "question": "We ________ pizza right now.",
    "options": [
      "eats",
      "are eating",
      "eat",
      "is eating"
    ],
    "answer": "B",
    "explanation": "'right now' + We → are eating."
  },
  {
    "id": "ING180",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (every year)",
    "source": "12. Hafta Slayt 35",
    "question": "He has so much money that he ________ a new car every year.",
    "options": [
      "buy",
      "is buying",
      "are buying",
      "buys"
    ],
    "answer": "D",
    "explanation": "'every year' tekrarlanan eylem → He buys."
  },
  {
    "id": "ING181",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (Soru: Does)",
    "source": "12. Hafta Slayt 36",
    "question": "________ she often ________ juice for breakfast?",
    "options": [
      "Do – drinks",
      "Is – drinking",
      "Is – drinks",
      "Does – drink"
    ],
    "answer": "D",
    "explanation": "'often' geniş zaman zarfıdır; She öznesiyle soru → Does she often drink?"
  },
  {
    "id": "ING182",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (Wh- Soru)",
    "source": "12. Hafta Slayt 36",
    "question": "A: David, what ________ you ________?   B: I am reading a book.",
    "options": [
      "are – do",
      "does – doing",
      "are – doing",
      "do – do"
    ],
    "answer": "C",
    "explanation": "Cevap şimdiki zaman ('I am reading') → What are you doing?"
  },
  {
    "id": "ING183",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (never)",
    "source": "12. Hafta Slayt 37",
    "question": "I never ________ letters in my office, but I ________ all the letters at the moment.",
    "options": [
      "type – am typing",
      "am typing – type",
      "type – is typing",
      "types – am typing"
    ],
    "answer": "A",
    "explanation": "'never' → Present Simple (type); 'at the moment' → Present Continuous (am typing)."
  },
  {
    "id": "ING184",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (Anlık Hava)",
    "source": "12. Hafta Slayt 37",
    "question": "The weather is fantastic! It's warm and the sun ________. Let's have a picnic!",
    "options": [
      "shine",
      "are shining",
      "shines",
      "is shining"
    ],
    "answer": "D",
    "explanation": "'Let's have a picnic!' şu anki güneşli durumu anlatır; 'the sun' tekil → is shining."
  },
  {
    "id": "ING185",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (just now)",
    "source": "12. Hafta Slayt 38",
    "question": "They ________ a party just now.",
    "options": [
      "are having",
      "is having",
      "have",
      "has"
    ],
    "answer": "A",
    "explanation": "'just now' (şu an) + They → are having."
  },
  {
    "id": "ING186",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (3 times a day)",
    "source": "12. Hafta Slayt 38",
    "question": "He ________ his dog for a walk three times a day.",
    "options": [
      "are taking",
      "is taking",
      "take",
      "takes"
    ],
    "answer": "D",
    "explanation": "'three times a day' (günde üç kez) düzenli alışkanlıktır → He takes."
  },
  {
    "id": "ING187",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (rarely)",
    "source": "12. Hafta Slayt 38",
    "question": "I rarely ________ junk food.",
    "options": [
      "eat",
      "eats",
      "is eating",
      "am eating"
    ],
    "answer": "A",
    "explanation": "'rarely' (nadiren) geniş zaman zarfıdır; I → eat."
  },
  {
    "id": "ING188",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (Program/Tarife)",
    "source": "12. Hafta Slayt 38",
    "question": "My ballet lessons ________ at 5 o'clock every day.",
    "options": [
      "start",
      "is starting",
      "are starting",
      "starts"
    ],
    "answer": "A",
    "explanation": "'every day' + 'My ballet lessons' çoğul özne (They) → start (-s almaz!)."
  },
  {
    "id": "ING189",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple (Çoğul + often)",
    "source": "13. Hafta Slayt 20",
    "question": "My mother and I often ________ TV in the evening.",
    "options": [
      "am watching",
      "are watching",
      "watch",
      "watches"
    ],
    "answer": "C",
    "explanation": "'often' geniş zaman + 'My mother and I' (We) → watch."
  },
  {
    "id": "ING190",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Continuous (Olumsuz)",
    "source": "13. Hafta Slayt 21",
    "question": "I ________ my glasses right now, so I can't read that sign.",
    "options": [
      "am not wearing",
      "do not wearing",
      "aren't wearing",
      "isn't wearing"
    ],
    "answer": "A",
    "explanation": "'right now' + okuyamama nedeni → olumsuz Present Continuous: am not wearing."
  },
  {
    "id": "ING191",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Stative Verb: need",
    "source": "12. Hafta Slayt 19",
    "question": "Samara ________ an umbrella because it is raining outside.",
    "options": [
      "need",
      "is needing",
      "needing",
      "needs"
    ],
    "answer": "D",
    "explanation": "'need' (ihtiyaç duymak) stative fiildir, '-ing' almaz → Samara needs."
  },
  {
    "id": "ING192",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Stative Verb: understand",
    "source": "12. Hafta Slayt 20",
    "question": "Julien ________ the poem very well.",
    "options": [
      "understanding",
      "are understanding",
      "understands",
      "is understanding"
    ],
    "answer": "C",
    "explanation": "'understand' (anlamak) stative fiildir, Present Continuous almaz → understands."
  },
  {
    "id": "ING193",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (-ing Yazımı)",
    "source": "11. Hafta Slayt 13 & 18",
    "question": "My brother ________ the table for dinner now.",
    "options": [
      "sets",
      "are setting",
      "is seting",
      "is setting"
    ],
    "answer": "D",
    "explanation": "Tek heceli + sesli + sessiz ('set') çift 't' alır → is setting."
  },
  {
    "id": "ING194",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Present Continuous (Gelecek Plan)",
    "source": "11. Hafta Slayt 10 & 18",
    "question": "Our grandparents ________ to see us this week.",
    "options": [
      "comes",
      "are coming",
      "comeing",
      "is coming"
    ],
    "answer": "B",
    "explanation": "'come' sonundaki '-e' düşer (coming); 'grandparents' çoğul → are coming."
  },
  {
    "id": "ING195",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (was/were)",
    "source": "14. Hafta Slayt 8",
    "question": "The museums ________ very cheap in Cappadocia last summer.",
    "options": [
      "are",
      "is",
      "were",
      "was"
    ],
    "answer": "C",
    "explanation": "'The museums' çoğul ve 'last summer' geçmiş zaman → were."
  },
  {
    "id": "ING196",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (was/were)",
    "source": "14. Hafta Slayt 8",
    "question": "The movie on TV yesterday night ________ awful.",
    "options": [
      "are",
      "were",
      "is",
      "was"
    ],
    "answer": "D",
    "explanation": "'The movie' tekil ve 'yesterday night' geçmiş zaman → was."
  },
  {
    "id": "ING197",
    "scope": "final",
    "category": "was_were",
    "topic": "Past vs. Present",
    "source": "14. Hafta Slayt 11",
    "question": "I ________ good at chess when I ________ young.",
    "options": [
      "am – was",
      "was – was",
      "were – were",
      "was – am"
    ],
    "answer": "B",
    "explanation": "'when I was young' geçmiş dönemi anlatır; iki boşluk da 'I' öznesiyle 'was' alır."
  },
  {
    "id": "ING198",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (Soru & Kısa Cevap)",
    "source": "14. Hafta Slayt 14",
    "question": "A: Were there some people outside?   B: ________",
    "options": [
      "Yes, there weren't.",
      "Yes, there was.",
      "Yes, there were.",
      "No, there wasn't."
    ],
    "answer": "C",
    "explanation": "'Were there...?' sorusuna olumlu kısa cevap 'Yes, there were.' olur. ('Yes' olumsuzla kullanılmaz!)"
  },
  {
    "id": "ING199",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (was/were)",
    "source": "14. Hafta Slayt 16",
    "question": "She ________ in London in 2015, so she ________ excited to go again now.",
    "options": [
      "was – is",
      "is – was",
      "were – is",
      "was – was"
    ],
    "answer": "A",
    "explanation": "'in 2015' geçmiş → was; 'now' şimdiki zaman → is."
  },
  {
    "id": "ING200",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (was/were)",
    "source": "14. Hafta Slayt 7",
    "question": "There ________ only two students in the class now, but there ________ ten students five minutes ago.",
    "options": [
      "were – are",
      "are – were",
      "is – was",
      "are – was"
    ],
    "answer": "B",
    "explanation": "'now' + çoğul → are; 'five minutes ago' + çoğul → were."
  },
  {
    "id": "ING201",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Verb to be ('My brother and I')",
    "source": "8. Hafta Revision Slayt 5",
    "question": "My brother and I ________ in the classroom now.",
    "options": [
      "are",
      "am",
      "was",
      "is"
    ],
    "answer": "A",
    "explanation": "Boşluktan önce 'I' olsa da özne 'My brother and I' (We = 2 kişi) olduğu için 'are' kullanılır."
  },
  {
    "id": "ING202",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Verb to be (Kısa Cevap Kuralı)",
    "source": "1. Hafta Slayt 17",
    "question": "A: Is Rosa from Germany?   B: ________",
    "options": [
      "Yes, she is.",
      "Yes, he is.",
      "Yes, she's.",
      "Yes, she does."
    ],
    "answer": "A",
    "explanation": "'Yes' ile olumlu kısa cevapta 'am/is/are' ASLA kısaltılmaz → Yes, she is."
  },
  {
    "id": "ING203",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Verb to be ('your shoes')",
    "source": "8. Hafta Revision Slayt 4",
    "question": "What size ________ your shoes?",
    "options": [
      "does",
      "are",
      "is",
      "am"
    ],
    "answer": "B",
    "explanation": "'your' kelimesinin yanındaki 'shoes' çoğul olduğu için → are."
  },
  {
    "id": "ING204",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Possessive Adjectives ('belongs to')",
    "source": "8. Hafta Revision Slayt 6",
    "question": "The bike belongs to us. It is ________ bike.",
    "options": [
      "we",
      "our",
      "their",
      "my"
    ],
    "answer": "B",
    "explanation": "'belongs to us' (bize ait) → our bike."
  },
  {
    "id": "ING205",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Possessive 's (Çoğul Sahiplik)",
    "source": "1. Hafta Slayt 34",
    "question": "My ________ favourite food is pizza. They like it.",
    "options": [
      "brothers",
      "brothers'",
      "brother's",
      "brother"
    ],
    "answer": "B",
    "explanation": "'They like it' kardeşlerin çoğul olduğunu gösterir; -s ile biten çoğulda sahiplik sadece kesme (') ile yapılır → brothers'."
  },
  {
    "id": "ING206",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Possessive Adjectives (its vs it's)",
    "source": "1. Hafta Slayt 23",
    "question": "My cat is very lovely. ________ fur is so soft.",
    "options": [
      "Its",
      "Their",
      "His",
      "It's"
    ],
    "answer": "A",
    "explanation": "İyelik sıfatı 'Its'tir; kesmeli 'It's' = 'It is' demektir."
  },
  {
    "id": "ING207",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Demonstratives (FAR + Çoğul)",
    "source": "2. Hafta Revision Slayt 43",
    "question": "FAR (Uzak): ________ my sisters.",
    "options": [
      "These are",
      "That is",
      "Those are",
      "This is"
    ],
    "answer": "C",
    "explanation": "Uzak + çoğul → Those are. (Yakın tekil: This is, uzak tekil: That is, yakın çoğul: These are)."
  },
  {
    "id": "ING208",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Düzensiz Çoğullar",
    "source": "2. Hafta Revision Slayt 42",
    "question": "My grandmother has four ________.",
    "options": [
      "childrens",
      "childs",
      "child",
      "children"
    ],
    "answer": "D",
    "explanation": "'child' kelimesinin çoğulu 'children'dır; sonuna tekrar '-s' gelmez."
  },
  {
    "id": "ING209",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Düzensiz Çoğullar (Değişmeyen)",
    "source": "2. Hafta Slayt 32",
    "question": "There are twenty ________ on my uncle's farm.",
    "options": [
      "sheepies",
      "sheep",
      "sheepes",
      "sheeps"
    ],
    "answer": "B",
    "explanation": "'sheep, fish, deer' kelimelerinin tekili ve çoğulu aynıdır → sheep."
  },
  {
    "id": "ING210",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Düzensiz Çoğullar",
    "source": "2. Hafta Revision Slayt 42",
    "question": "Cats like to catch ________.",
    "options": [
      "mice",
      "mouse",
      "mices",
      "mouses"
    ],
    "answer": "A",
    "explanation": "'mouse' kelimesinin düzensiz çoğulu → mice."
  },
  {
    "id": "ING211",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Present Simple (He/She/It -es)",
    "source": "8. Hafta Revision Slayt 13",
    "question": "Jennifer ________ her hair every day.",
    "options": [
      "is washing",
      "washing",
      "wash",
      "washes"
    ],
    "answer": "D",
    "explanation": "'every day' geniş zamandır; 'She' öznesiyle sonu '-sh' biten fiil '-es' alır → washes."
  },
  {
    "id": "ING212",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Present Simple (Soru: Does)",
    "source": "8. Hafta Revision Slayt 13",
    "question": "________ Sarah want to come with us?",
    "options": [
      "Do",
      "Are",
      "Is",
      "Does"
    ],
    "answer": "D",
    "explanation": "'want' yalın fiil ve 'Sarah' tekil (She) → Does."
  },
  {
    "id": "ING213",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Modal Verb: Can / Can't",
    "source": "4. Hafta & 8. Hafta Slayt 17",
    "question": "I ________ carry these bags. Please ________ you help me?",
    "options": [
      "can – can",
      "can't – can't",
      "can – can't",
      "can't – can"
    ],
    "answer": "D",
    "explanation": "Taşıyamıyorum (can't) + rica (can you help me?) → can't – can."
  },
  {
    "id": "ING214",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Modal Verb: Can't (Çıkarım)",
    "source": "4. Hafta & 8. Hafta Slayt 17",
    "question": "You have just eaten. You ________ be hungry.",
    "options": [
      "are",
      "can",
      "can't",
      "is"
    ],
    "answer": "C",
    "explanation": "Daha yeni yedin, aç olamazsın → can't."
  },
  {
    "id": "ING215",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "How much / How many ('times')",
    "source": "8. Hafta Revision Slayt 21",
    "question": "How ________ times a day do you brush your teeth?",
    "options": [
      "any",
      "many",
      "much",
      "some"
    ],
    "answer": "B",
    "explanation": "'time' (zaman) sayılamaz ama 'times' (kez/defa) sayılabilir çoğuldur → How many times."
  },
  {
    "id": "ING216",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "How much (Fiyat / Maliyet)",
    "source": "8. Hafta Revision Slayt 21",
    "question": "How ________ does it cost to fly to America?",
    "options": [
      "many",
      "some",
      "much",
      "any"
    ],
    "answer": "C",
    "explanation": "Fiyat ve maliyet soruları daima 'How much' ile sorulur."
  },
  {
    "id": "ING217",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Some vs. Any (never tuzağı)",
    "source": "8. Hafta Revision Slayt 22",
    "question": "Nick never does ________ work. He is a very lazy boy.",
    "options": [
      "some",
      "many",
      "any",
      "a"
    ],
    "answer": "C",
    "explanation": "'never' cümleye olumsuz anlam katar; olumsuzda 'any' kullanılır."
  },
  {
    "id": "ING218",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Some vs. Any",
    "source": "8. Hafta Revision Slayt 22",
    "question": "I bought ________ bread, but I didn't buy ________ butter.",
    "options": [
      "any – some",
      "a – any",
      "some – any",
      "many – much"
    ],
    "answer": "C",
    "explanation": "Olumlu cümlede 'some bread', olumsuz cümlede 'any butter' kullanılır."
  },
  {
    "id": "ING219",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "There is / There are",
    "source": "8. Hafta Revision Slayt 24",
    "question": "Susan, ________ a chair in the garden?",
    "options": [
      "is there",
      "there is",
      "are there",
      "there are"
    ],
    "answer": "A",
    "explanation": "Soru cümlesi + tekil isim (a chair) → is there."
  },
  {
    "id": "ING220",
    "scope": "vize",
    "category": "vize_gramer",
    "topic": "Have got / Has got",
    "source": "8. Hafta Revision Slayt 26",
    "question": "________ your sister got a teddy bear?   — Yes, she ________.",
    "options": [
      "Have – have",
      "Is – is",
      "Does – has",
      "Has – has"
    ],
    "answer": "D",
    "explanation": "'your sister' tekil (She) → Has ... got? — Yes, she has."
  },
  {
    "id": "ING221",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Ülke vs. Milliyet",
    "source": "1. Hafta Revision Slayt 43",
    "question": "A: What is your nationality?   B: ________",
    "options": [
      "I'm from the USA.",
      "I'm American.",
      "I'm from American.",
      "I'm the USA."
    ],
    "answer": "B",
    "explanation": "'nationality' sorusunda 'from' kullanılmaz, doğrudan milliyet sıfatı söylenir → I'm American."
  },
  {
    "id": "ING222",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Meslekler",
    "source": "2. Hafta Revision Slayt 43",
    "question": "This person cuts people's hair for a living.",
    "options": [
      "driver",
      "waiter",
      "cook",
      "hairdresser"
    ],
    "answer": "D",
    "explanation": "Saç kesen meslek kuafördür → hairdresser."
  },
  {
    "id": "ING223",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Sporlar ve Aktiviteler",
    "source": "4. Hafta Revision Slayt 26",
    "question": "You can't do it on wheels: ________.",
    "options": [
      "high jump",
      "rollerskating",
      "skateboarding",
      "cycling"
    ],
    "answer": "A",
    "explanation": "Bisiklet, kaykay ve tekerlekli paten tekerleklidir; yüksek atlama (high jump) tekerlekle yapılmaz."
  },
  {
    "id": "ING224",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Ev Odaları & Eşyalar",
    "source": "Vize & 2025–2026 Final",
    "question": "A fridge, a cooker and a sink are in the ________.",
    "options": [
      "kitchen",
      "garden",
      "living room",
      "bedroom"
    ],
    "answer": "A",
    "explanation": "Buzdolabı (fridge), ocak (cooker) ve lavabo (sink) mutfaktadır → kitchen."
  },
  {
    "id": "ING225",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Kıyafetler (8. Hf. Slayt 33)",
    "source": "8. Hafta Revision Slayt 33",
    "question": "You wear ________ on your feet when you go running or play sports.",
    "options": [
      "a sweater",
      "a hat",
      "trainers",
      "glasses"
    ],
    "answer": "C",
    "explanation": "Spor ayakkabısı = trainers (8. Hafta Slayt 33 kıyafet tablosu)."
  },
  {
    "id": "ING226",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (quarter past)",
    "source": "10. Hafta Slayt 10",
    "question": "A: What time is it?   B: It is ________. (05:15)",
    "options": [
      "quarter past five",
      "five past fifteen",
      "half past five",
      "quarter to five"
    ],
    "answer": "A",
    "explanation": "05:15 beşi çeyrek geçiyor → quarter past five."
  },
  {
    "id": "ING227",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Saatler (to Kuralı)",
    "source": "10. Hafta Slayt 10",
    "question": "A: What time is it?   B: It is ________. (02:40)",
    "options": [
      "twenty past two",
      "forty to three",
      "twenty to three",
      "twenty to two"
    ],
    "answer": "C",
    "explanation": "02:40 üçe yirmi var → twenty to three."
  },
  {
    "id": "ING228",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Film Türleri",
    "source": "10. Hafta Slayt 21 & 37",
    "question": "Kung Fu Panda, Shrek and Toy Story are popular ________ films.",
    "options": [
      "animated",
      "war",
      "horror",
      "historical"
    ],
    "answer": "A",
    "explanation": "10. Hafta Slayt 21: Kung Fu Panda, Shrek, Toy Story, Finding Nemo → animated film."
  },
  {
    "id": "ING229",
    "scope": "final",
    "category": "saat_tercih",
    "topic": "Tercih Kalıpları",
    "source": "10. Hafta Slayt 33",
    "question": "________ to stay in a hotel or rent a cottage?",
    "options": [
      "Are you prefer",
      "Do you rather",
      "Would you prefer",
      "Would you liking"
    ],
    "answer": "C",
    "explanation": "Betty & Tom diyaloğu (10. Hf. Slayt 33): 'Would you prefer to stay in a hotel or rent a cottage?'"
  },
  {
    "id": "ING230",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Şimdiki Zaman (Yazım)",
    "source": "11. Hafta Slayt 13",
    "question": "Hurry up! The bus ________ right now.",
    "options": [
      "is arriving",
      "arrives",
      "are arriving",
      "is arriveing"
    ],
    "answer": "A",
    "explanation": "'arrive' sonundaki '-e' düşer → arriving; 'The bus' tekil → is arriving."
  },
  {
    "id": "ING231",
    "scope": "final",
    "category": "simdiki_zaman",
    "topic": "Stative Verb: hate",
    "source": "12. Hafta Slayt 19",
    "question": "Johny ________ tomatoes, so he never eats tomato soup.",
    "options": [
      "hates",
      "is hating",
      "hate",
      "hating"
    ],
    "answer": "A",
    "explanation": "'hate' (nefret etmek) stative fiildir, '-ing' almaz → Johny hates."
  },
  {
    "id": "ING232",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Hava Durumu (Sıcaklık)",
    "source": "11. Hafta Slayt 25",
    "question": "Today it is too ________. The temperature is 40°C.",
    "options": [
      "cool",
      "hot",
      "cold",
      "foggy"
    ],
    "answer": "B",
    "explanation": "40 derece çok sıcaktır → hot."
  },
  {
    "id": "ING233",
    "scope": "final",
    "category": "hava_saglik",
    "topic": "Sağlık Problemleri",
    "source": "11. Hafta Slayt 27",
    "question": "I lifted a very heavy box yesterday, and now I have a ________.",
    "options": [
      "cold",
      "backache",
      "sunburn",
      "toothache"
    ],
    "answer": "B",
    "explanation": "Ağır kutu kaldırmak sırt/bel ağrısı yapar → backache."
  },
  {
    "id": "ING234",
    "scope": "final",
    "category": "zaman_farki",
    "topic": "Present Simple vs. Continuous",
    "source": "13. Hafta Slayt 17",
    "question": "My parents are in the kitchen right now. They ________ dinner.",
    "options": [
      "have",
      "are having",
      "has",
      "is having"
    ],
    "answer": "B",
    "explanation": "'right now' + yemek yemek (eylem) + çoğul → are having."
  },
  {
    "id": "ING235",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Günler Sıralaması",
    "source": "13. Hafta Slayt 35",
    "question": "What day comes after Sunday?",
    "options": [
      "Saturday",
      "Monday",
      "Friday",
      "Tuesday"
    ],
    "answer": "B",
    "explanation": "Pazar'dan (Sunday) hemen sonra (after) gelen gün Pazartesi'dir → Monday."
  },
  {
    "id": "ING236",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Mevsimler ve Aylar",
    "source": "13. Hafta Slayt 32",
    "question": "June, July and August are the months of ________.",
    "options": [
      "autumn",
      "summer",
      "spring",
      "winter"
    ],
    "answer": "B",
    "explanation": "Haziran, Temmuz ve Ağustos yaz aylarıdır → summer."
  },
  {
    "id": "ING237",
    "scope": "final",
    "category": "takvim_sira",
    "topic": "Sıra Sayıları",
    "source": "13. Hafta Slayt 34",
    "question": "December is the ________ month of the year.",
    "options": [
      "eleventh",
      "ninth",
      "tenth",
      "twelfth"
    ],
    "answer": "D",
    "explanation": "Aralık yılın 12. ayıdır → twelfth."
  },
  {
    "id": "ING238",
    "scope": "final",
    "category": "was_were",
    "topic": "Simple Past (Olumsuz Çoğul)",
    "source": "14. Hafta Slayt 9",
    "question": "There ________ any good movies on TV last night.",
    "options": [
      "isn't",
      "wasn't",
      "aren't",
      "weren't"
    ],
    "answer": "D",
    "explanation": "'last night' geçmiş + 'any good movies' olumsuz çoğul → weren't."
  },
  {
    "id": "ING239",
    "scope": "final",
    "category": "gorunus_okuma",
    "topic": "Dış Görünüş Sıfatları",
    "source": "14. Hafta Slayt 23",
    "question": "Jackson is a very good basketball player. He is very ________.",
    "options": [
      "old",
      "plump",
      "tall",
      "short"
    ],
    "answer": "C",
    "explanation": "Basketbolcu uzun boyludur → tall."
  },
  {
    "id": "ING240",
    "scope": "vize",
    "category": "vize_kelime",
    "topic": "Yerler ve Mekanlar",
    "source": "8. Hafta Slayt 32",
    "question": "You can see sharks, fish and sea animals in an ________.",
    "options": [
      "bakery",
      "fire station",
      "pharmacy",
      "aquarium"
    ],
    "answer": "D",
    "explanation": "8. Hafta Slayt 32 görsel eşleştirme: köpekbalığı ve deniz canlılarının görüldüğü yer → aquarium."
  }
];

const FIXED_EXAMS = [
  {
    "id": 1,
    "badge": "2025–2026 Gerçek Final",
    "label": "Prova 1 — 2025–2026 ASÜ Gerçek Çıkmış Finali (A Grubu)",
    "desc": "Geçen yılın gerçek ASÜ Lisans Yabancı Dil I final sınavının birebir 25 sorusu (4 şıklı, 30 dk, 100 puan).",
    "ids": [
      "ING001",
      "ING002",
      "ING003",
      "ING004",
      "ING005",
      "ING006",
      "ING007",
      "ING008",
      "ING009",
      "ING010",
      "ING011",
      "ING012",
      "ING013",
      "ING014",
      "ING015",
      "ING016",
      "ING017",
      "ING018",
      "ING019",
      "ING020",
      "ING021",
      "ING022",
      "ING023",
      "ING024",
      "ING025"
    ]
  },
  {
    "id": 2,
    "badge": "15. Hafta Resmi Tekrar",
    "label": "Prova 2 — 15. Hafta Resmi Final Tekrarı (Bölüm 1)",
    "desc": "Saatler (o'clock/past/to), Tercihler (would like/prefer/rather) ve Present Continuous resmi tekrar soruları.",
    "ids": [
      "ING026",
      "ING027",
      "ING028",
      "ING029",
      "ING030",
      "ING031",
      "ING032",
      "ING033",
      "ING034",
      "ING035",
      "ING036",
      "ING037",
      "ING038",
      "ING039",
      "ING040",
      "ING041",
      "ING042",
      "ING043",
      "ING044",
      "ING045",
      "ING046",
      "ING047",
      "ING048",
      "ING049",
      "ING050"
    ]
  },
  {
    "id": 3,
    "badge": "15. Hafta Resmi Tekrar",
    "label": "Prova 3 — 15. Hafta Resmi Final Tekrarı (Bölüm 2)",
    "desc": "Simple vs. Continuous, Was/Were ve 15. hafta kelime/sağlık/film/takvim resmi tekrar soruları.",
    "ids": [
      "ING051",
      "ING052",
      "ING053",
      "ING054",
      "ING055",
      "ING056",
      "ING057",
      "ING058",
      "ING059",
      "ING060",
      "ING061",
      "ING062",
      "ING063",
      "ING064",
      "ING065",
      "ING066",
      "ING067",
      "ING068",
      "ING069",
      "ING070",
      "ING071",
      "ING072",
      "ING073",
      "ING074",
      "ING075"
    ]
  },
  {
    "id": 4,
    "badge": "Gerçek Final Mimarisi",
    "label": "Prova 4 — Gerçek Final Provası I (22 Final + 3 Vize)",
    "desc": "2025–2026 final soru dağılımıyla birebir: saat, şimdiki/geniş zaman, was/were, hava/sağlık/takvim + 3 vize köprü.",
    "ids": [
      "ING076",
      "ING077",
      "ING078",
      "ING079",
      "ING080",
      "ING081",
      "ING082",
      "ING083",
      "ING084",
      "ING085",
      "ING086",
      "ING087",
      "ING088",
      "ING089",
      "ING090",
      "ING091",
      "ING092",
      "ING093",
      "ING094",
      "ING095",
      "ING096",
      "ING097",
      "ING098",
      "ING099",
      "ING100"
    ]
  },
  {
    "id": 5,
    "badge": "Gerçek Final Mimarisi",
    "label": "Prova 5 — Gerçek Final Provası II (22 Final + 3 Vize)",
    "desc": "Farklı sorularla tam ölçekli 2. final provası (25 soru · 30 dk · sıfır tekrar).",
    "ids": [
      "ING101",
      "ING102",
      "ING103",
      "ING104",
      "ING105",
      "ING106",
      "ING107",
      "ING108",
      "ING109",
      "ING110",
      "ING111",
      "ING112",
      "ING113",
      "ING114",
      "ING115",
      "ING116",
      "ING117",
      "ING118",
      "ING119",
      "ING120",
      "ING121",
      "ING122",
      "ING123",
      "ING124",
      "ING125"
    ]
  },
  {
    "id": 6,
    "badge": "Gerçek Final Mimarisi",
    "label": "Prova 6 — Gerçek Final Provası III (22 Final + 3 Vize)",
    "desc": "Sınav öncesi son tam hız provası (25 soru · 30 dk · sıfır tekrar).",
    "ids": [
      "ING126",
      "ING127",
      "ING128",
      "ING129",
      "ING130",
      "ING131",
      "ING132",
      "ING133",
      "ING134",
      "ING135",
      "ING136",
      "ING137",
      "ING138",
      "ING139",
      "ING140",
      "ING141",
      "ING142",
      "ING143",
      "ING144",
      "ING145",
      "ING146",
      "ING147",
      "ING148",
      "ING149",
      "ING150"
    ]
  },
  {
    "id": 7,
    "badge": "PDF & Okuma Kampı",
    "label": "Prova 7 — 10–14. Hafta Okuma ve Revision Kampı",
    "desc": "Rob, Betty–Tom, Leyla, Selena, Jack–Nancy, Atticus–Scout, Ural, Jan–Luke, Canada Day, Metin ve Cold Monday soruları.",
    "ids": [
      "ING151",
      "ING152",
      "ING153",
      "ING154",
      "ING155",
      "ING156",
      "ING157",
      "ING158",
      "ING159",
      "ING160",
      "ING161",
      "ING162",
      "ING163",
      "ING164",
      "ING165",
      "ING166",
      "ING167",
      "ING168",
      "ING169",
      "ING170",
      "ING171",
      "ING172",
      "ING173",
      "ING174",
      "ING175"
    ]
  },
  {
    "id": 8,
    "badge": "Gramer Yoğun Kamp",
    "label": "Prova 8 — Simple vs. Continuous, Stative & Was/Were",
    "desc": "En çok soru gelen 3 zaman farkı, 11 durum fiili (stative verbs) ve -ing yazım kuralları kampı.",
    "ids": [
      "ING176",
      "ING177",
      "ING178",
      "ING179",
      "ING180",
      "ING181",
      "ING182",
      "ING183",
      "ING184",
      "ING185",
      "ING186",
      "ING187",
      "ING188",
      "ING189",
      "ING190",
      "ING191",
      "ING192",
      "ING193",
      "ING194",
      "ING195",
      "ING196",
      "ING197",
      "ING198",
      "ING199",
      "ING200"
    ]
  },
  {
    "id": 9,
    "badge": "Vize Köprü (1–8. Hf.)",
    "label": "Prova 9 — 1–8. Hafta Vize Köprü & Genel Tekrar",
    "desc": "Finalde köprü gelen How much/many, to be, zamirler, a/an, çoğullar, can/can't, there is/have got ve odalar/mekanlar.",
    "ids": [
      "ING201",
      "ING202",
      "ING203",
      "ING204",
      "ING205",
      "ING206",
      "ING207",
      "ING208",
      "ING209",
      "ING210",
      "ING211",
      "ING212",
      "ING213",
      "ING214",
      "ING215",
      "ING216",
      "ING217",
      "ING218",
      "ING219",
      "ING220",
      "ING221",
      "ING222",
      "ING223",
      "ING224",
      "ING225"
    ]
  }
];
