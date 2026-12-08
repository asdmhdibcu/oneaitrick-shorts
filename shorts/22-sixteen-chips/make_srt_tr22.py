"""Short #22: tidy the English upload subtitles and write es, pt, hi, id on the same timings (worldwide rule).

English: digits for numbers, US/CNBC/A800 in capitals, the spoken repeats and "um" left out so they read cleanly,
the hearing's speakers named on their first line, the last cue ending with the video. Huang's and Banks' words are
kept as they said them.
Usage: python3 ../../tools/srt_from_words.py words.json short22-captions.srt && python3 make_srt_tr22.py
"""
import re

import edl22

EN = "short22-captions.srt"
blocks = open(EN).read().strip().split("\n\n")
cues = [[b.split("\n")[0], b.split("\n")[1], " ".join(b.split("\n")[2:]).strip()] for b in blocks]
assert len(cues) == 57, len(cues)


def ts(s):
    ms = int(round(s * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


cues[-1][1] = cues[-1][1].split(" --> ")[0] + " --> " + ts(edl22.DUR)
FIX = [(r"^Sixteen ", "16 "), (r"\bus\b", "US"), (r"\bcnbc\b", "CNBC"), (r"\ba800\b", "A800"), (r"A hundred and 50", "150"),
       (r"\band and\b", "and"), (r"\bthe the\b", "the"), (r"says, um, ", "says "), (r"\bfive US\b", "five US")]
SPEAKER = {28: "Banks: ", 32: "Huang: ", 33: "Banks: ", 34: "Huang: "}
for i, c in enumerate(cues, 1):
    t = c[2]
    for a, b in FIX:
        t = re.sub(a, b, t)
    c[2] = SPEAKER.get(i, "") + t
open(EN, "w").write("\n\n".join("\n".join(c) for c in cues) + "\n")

TR = {
 "es": ["16 chips de Nvidia entrenaron la IA de una empresa china.",
        "Y EE. UU. dice que esa empresa fotografió bases estadounidenses... para Irán.",
        "La empresa se llama Chang Guang.", "Tiene una enorme flota de satélites con cámara,", "y su IA lee sus fotos: edificios,",
        "grúas, lo que cambió.", "¿Y cómo sabemos que los chips de Nvidia la entrenaron?", "Lo dijo la propia empresa.",
        "Lo raro es esto: sus científicos publicaron un artículo en internet,", "y lo detallaron todo.", "16 chips Nvidia A800.",
        "150 días de entrenamiento.", "Y en un documento bursátil, la empresa dice que este tipo de IA ayuda",
        "a construir «una base de datos mundial de objetivos militares clave».", "Palabras suyas.",
        "En aquel momento, esos chips se podían vender legalmente en China,", "siempre que el comprador no fuera militar.",
        "Nvidia los fabricó para cumplir las reglas de EE. UU.", "Pero EE. UU. los bloqueó en 2023.", "Y luego empeora.",
        "Documentos iraníes filtrados, publicados por el Financial Times,",
        "dicen que la Guardia Revolucionaria de Irán compró un satélite chino y",
        "lo usó para vigilar bases de EE. UU. antes y después de los ataques.",
        "Un ataque en Arabia Saudita dañó cinco aviones cisterna de la Fuerza Aérea de EE. UU.",
        "Y CNBC dice que ese satélite salió de la red de Chang Guang.",
        "Esa misma mañana, un senador leyó la noticia en voz alta...", "ante el jefe de Nvidia.",
        "Banks: Esta mañana apareció un artículo en CNBC.", "«Los chips de Nvidia ayudaron a entrenar la IA de un satélite chino.",
        "Luego Irán lo usó para atacar a Estados Unidos y a nuestras tropas».", "¿Cómo se siente al respecto?",
        "Huang: Fatal, señor.", "Banks: ¿Cómo pasa algo así?", "Huang: No lo sé.", "Depende de qué chips se usen.",
        "NVIDIA lleva muchísimo tiempo enviando chips.", "Es posible que se usen chips antiguos en ciertas circunstancias",
        "que están disponibles en todo el mundo.", "Así que no sé exactamente cómo pasó,", "pero lo vamos a investigar y le responderé.",
        "Pero aquí está el detalle.", "El Financial Times dice que otra empresa,", "Earth Eye, construyó ese satélite.",
        "Ningún informe muestra que esta IA haya analizado esas fotos.", "Y nadie sabe cuándo se compraron los chips.",
        "Nvidia dice que llegaron a China de forma legal.", "Y China calificó de falsa la historia del satélite.",
        "¿Sinceramente?", "Esta me impactó.", "Una vez que se vende un chip, es muy, muy difícil seguir lo que entrena",
        "después, ¿sabes?", "Así que cuando una empresa dice «cumplimos las reglas»,", "ese no es el final de la historia.",
        "Es donde empieza.", "Envía esto a alguien que cree que un chip es solo un chip.", "Sígueme para más IA, explicada así.",
        "Porque todo empezó con..."],
 "pt": ["16 chips da Nvidia treinaram a IA de uma empresa chinesa.",
        "E os EUA dizem que essa empresa fotografou bases americanas... para o Irã.",
        "A empresa é a Chang Guang.", "Ela tem uma frota enorme de satélites com câmera,", "e a IA dela lê as fotos: prédios,",
        "guindastes, o que mudou.", "Então, como sabemos que os chips da Nvidia a treinaram?", "A própria empresa contou.",
        "O estranho é isto: os cientistas dela publicaram um artigo na internet,", "e listaram tudo.", "16 chips Nvidia A800.",
        "150 dias de treinamento.", "E num documento na bolsa, a empresa diz que esse tipo de IA ajuda",
        "a montar “um banco de dados global de alvos militares importantes”.", "Palavras dela.",
        "Na época, esses chips podiam ser vendidos legalmente na China,", "desde que o comprador não fosse militar.",
        "A Nvidia os fez para cumprir as regras dos EUA.", "Mas os EUA os bloquearam em 2023.", "E fica pior.",
        "Documentos iranianos vazados, publicados pelo Financial Times,",
        "dizem que a Guarda Revolucionária do Irã comprou um satélite chinês e",
        "o usou para vigiar bases dos EUA antes e depois de ataques.",
        "Um ataque na Arábia Saudita danificou cinco aviões-tanque da Força Aérea dos EUA.",
        "E a CNBC diz que esse satélite veio da rede da Chang Guang.",
        "Na mesma manhã, um senador leu a reportagem em voz alta...", "para o chefe da Nvidia.",
        "Banks: Hoje de manhã saiu um artigo na CNBC.", "“Os chips da Nvidia ajudaram a treinar a IA de um satélite chinês.",
        "Depois o Irã o usou para atacar os Estados Unidos e nossas tropas.”", "Como o senhor se sente com isso?",
        "Huang: Péssimo, senhor.", "Banks: Como isso acontece?", "Huang: Eu não sei.", "Depende de quais chips são usados.",
        "A NVIDIA envia chips há muito tempo.", "É possível que chips antigos sejam usados em certas circunstâncias",
        "que estão disponíveis no mundo todo.", "Então eu não sei exatamente como isso aconteceu,",
        "mas vamos investigar e eu volto a falar com o senhor.", "Mas tem um porém.", "O Financial Times diz que outra empresa,",
        "a Earth Eye, construiu esse satélite.", "Nenhuma reportagem mostra que essa IA chegou a analisar essas fotos.",
        "E ninguém sabe quando os chips foram comprados.", "A Nvidia diz que eles chegaram à China legalmente.",
        "E a China chamou a história do satélite de falsa.", "Sinceramente?", "Essa me marcou.",
        "Depois que um chip é vendido, é muito, muito difícil acompanhar o que ele treina", "em seguida, sabe?",
        "Então, quando uma empresa diz “seguimos as regras”,", "esse não é o fim da história.", "É onde ela começa.",
        "Mande isto para alguém que acha que um chip é só um chip.", "Siga para mais IA, explicada assim.", "Porque tudo começou com..."],
 "hi": ["Nvidia की 16 चिप्स ने एक चीनी कंपनी के AI को ट्रेन किया।",
        "और अमेरिका कहता है कि उस कंपनी ने अमेरिकी ठिकानों की तस्वीरें लीं... ईरान के लिए।",
        "कंपनी का नाम है चांग गुआंग।", "उसके पास कैमरा वाले सैटेलाइट्स का बहुत बड़ा बेड़ा है,", "और उसका AI उनकी तस्वीरें पढ़ता है: इमारतें,",
        "क्रेन, क्या बदला।", "तो हमें कैसे पता कि Nvidia की चिप्स ने इसे ट्रेन किया?", "कंपनी ने खुद बताया।",
        "अजीब बात यह है: उसके वैज्ञानिकों ने ऑनलाइन एक पेपर डाला,", "और सब कुछ लिख दिया।", "16 Nvidia A800 चिप्स।",
        "150 दिन की ट्रेनिंग।", "और शेयर बाज़ार की एक फाइलिंग में कंपनी कहती है कि ऐसा AI मदद करता है",
        "“अहम सैन्य ठिकानों का एक वैश्विक डेटाबेस” बनाने में।", "उसके अपने शब्द।",
        "उस समय, ये चिप्स चीन में बेचना कानूनी था,", "बशर्ते खरीदार सेना न हो।", "Nvidia ने इन्हें अमेरिकी नियमों के हिसाब से बनाया था।",
        "लेकिन 2023 में अमेरिका ने इन पर रोक लगा दी।", "फिर बात और बिगड़ती है।",
        "लीक हुए ईरानी दस्तावेज़, जिन्हें फाइनेंशियल टाइम्स ने छापा,", "कहते हैं कि ईरान के रिवोल्यूशनरी गार्ड ने एक चीनी सैटेलाइट खरीदा और",
        "हमलों से पहले और बाद में अमेरिकी ठिकानों पर नज़र रखने के लिए उसका इस्तेमाल किया।",
        "सऊदी अरब में एक हमले में अमेरिकी वायुसेना के पाँच ईंधन भरने वाले विमान क्षतिग्रस्त हुए।",
        "और CNBC कहता है कि वह सैटेलाइट चांग गुआंग के नेटवर्क से आया था।", "उसी सुबह, एक सीनेटर ने यह खबर ज़ोर से पढ़ी...",
        "Nvidia के बॉस के सामने।", "बैंक्स: आज सुबह CNBC पर एक लेख आया।",
        "“Nvidia की चिप्स ने एक चीनी सैटेलाइट के AI को ट्रेन करने में मदद की।", "फिर ईरान ने उससे अमेरिका और हमारे सैनिकों पर हमला किया।”",
        "आपको यह जानकर कैसा लगता है?", "हुआंग: बहुत बुरा, सर।", "बैंक्स: ऐसा होता कैसे है?", "हुआंग: मुझे नहीं पता।",
        "यह इस पर निर्भर करता है कि कौन सी चिप्स इस्तेमाल हुईं।", "NVIDIA बहुत लंबे समय से चिप्स भेज रही है।",
        "हो सकता है कि कुछ हालात में पुरानी चिप्स इस्तेमाल हुई हों", "जो दुनिया भर में मिलती हैं।",
        "इसलिए मुझे ठीक-ठीक नहीं पता कि यह कैसे हुआ,", "लेकिन हम इसकी जाँच करेंगे और मैं आपको जवाब दूँगा।",
        "लेकिन यहाँ एक पेच है।", "फाइनेंशियल टाइम्स कहता है कि एक दूसरी कंपनी,", "अर्थ आई, ने वह सैटेलाइट बनाया था।",
        "कोई रिपोर्ट नहीं दिखाती कि इस AI ने कभी वे तस्वीरें देखीं।", "और कोई नहीं जानता कि चिप्स कब खरीदी गईं।",
        "Nvidia कहती है कि वे कानूनी तरीके से चीन पहुँचीं।", "और चीन ने सैटेलाइट वाली खबर को झूठा बताया।", "सच कहूँ?",
        "यह बात मेरे मन में रह गई।", "एक बार चिप बिक जाए, तो यह पता लगाना बहुत, बहुत मुश्किल है कि वह आगे क्या ट्रेन करती है,",
        "समझे?", "तो जब कोई कंपनी कहे “हमने नियमों का पालन किया”,", "तो कहानी वहाँ खत्म नहीं होती।", "वहीं से शुरू होती है।",
        "इसे उस इंसान को भेजिए जो सोचता है कि चिप तो बस एक चिप है।", "ऐसे ही समझाए गए AI के लिए फॉलो करें।", "क्योंकि यह सब शुरू हुआ था..."],
 "id": ["16 chip Nvidia melatih AI sebuah perusahaan Tiongkok.",
        "Dan AS bilang perusahaan itu memotret pangkalan Amerika... untuk Iran.",
        "Perusahaannya bernama Chang Guang.", "Mereka punya armada besar satelit berkamera,", "dan AI-nya membaca foto-fotonya: gedung,",
        "derek, apa yang berubah.", "Jadi, dari mana kita tahu chip Nvidia yang melatihnya?", "Perusahaannya sendiri yang bilang.",
        "Anehnya begini: para ilmuwannya mengunggah makalah ke internet,", "dan mereka mencantumkan semuanya.", "16 chip Nvidia A800.",
        "150 hari pelatihan.", "Dan dalam dokumen bursa, perusahaan itu bilang AI seperti ini membantu",
        "membangun “basis data global target militer utama”.", "Kata-kata mereka sendiri.",
        "Waktu itu, chip itu legal dijual di Tiongkok,", "asalkan pembelinya bukan militer.", "Nvidia membuatnya agar sesuai aturan AS.",
        "Tapi AS memblokirnya pada 2023.", "Lalu makin buruk.", "Dokumen Iran yang bocor, diberitakan oleh Financial Times,",
        "menyebut Garda Revolusi Iran membeli satelit buatan Tiongkok dan",
        "memakainya untuk memantau pangkalan AS sebelum dan sesudah serangan.",
        "Satu serangan di Arab Saudi merusak lima pesawat tanker Angkatan Udara AS.",
        "Dan CNBC bilang satelit itu berasal dari jaringan Chang Guang.", "Pagi itu juga, seorang senator membacakan berita itu...",
        "di depan bos Nvidia.", "Banks: Pagi ini, ada artikel di CNBC.", "“Chip Nvidia membantu melatih AI sebuah satelit Tiongkok.",
        "Lalu Iran memakainya untuk menyerang Amerika Serikat dan pasukan kami.”", "Bagaimana perasaan Anda?",
        "Huang: Sangat buruk, Pak.", "Banks: Bagaimana itu bisa terjadi?", "Huang: Saya tidak tahu.", "Itu tergantung chip apa yang dipakai.",
        "NVIDIA sudah mengirim chip sejak lama sekali.", "Mungkin saja chip lama dipakai dalam kondisi tertentu",
        "yang tersedia di seluruh dunia.", "Jadi saya tidak tahu persis bagaimana itu terjadi,",
        "tapi kami akan menyelidikinya dan saya akan memberi kabar.", "Tapi ada satu hal.", "Financial Times bilang perusahaan lain,",
        "Earth Eye, yang membuat satelit itu.", "Tidak ada laporan yang menunjukkan AI ini pernah melihat foto-foto itu.",
        "Dan tidak ada yang tahu kapan chip itu dibeli.", "Nvidia bilang chip itu sampai di Tiongkok secara legal.",
        "Dan Tiongkok menyebut berita satelit itu tidak benar.", "Jujur?", "Yang ini membekas buat saya.",
        "Begitu chip terjual, sangat, sangat sulit melacak apa yang dilatihnya", "selanjutnya, tahu kan?",
        "Jadi saat perusahaan bilang “kami sudah ikut aturan”,", "itu bukan akhir ceritanya.", "Justru di situ ceritanya dimulai.",
        "Kirim ini ke orang yang mengira chip itu cuma chip.", "Ikuti untuk AI lainnya, dijelaskan seperti ini.", "Karena semuanya berawal dari..."],
}
for lang, lines in TR.items():
    assert len(lines) == len(cues), (lang, len(lines))
    open(f"short22-captions.{lang}.srt", "w").write("\n\n".join(f"{c[0]}\n{c[1]}\n{t}" for c, t in zip(cues, lines)) + "\n")
print("ok", len(cues), "cues x", 1 + len(TR))
