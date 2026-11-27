"""Short #20: tidy the English upload subtitles (numbers as digits, US/UK/TV in capitals, the last cue ending with the
video) and write the translated ones on the same timings (worldwide rule). Reads short20-captions.srt
(tools/srt_from_words.py); rewrites it and writes short20-captions.{es,pt,hi,id}.srt. No translation contains the
hidden word. The last cue runs into the first one, as the voice does ("...and every year... The internet hates...").
Usage: python3 ../../tools/srt_from_words.py words.json short20-captions.srt && python3 make_srt_tr.py
"""
import edl20

EN = "short20-captions.srt"
blocks = open(EN).read().strip().split("\n\n")
cues = [(b.split("\n")[0], b.split("\n")[1], " ".join(b.split("\n")[2:])) for b in blocks]
assert len(cues) == 41, len(cues)
FIX = [("3 hundred", "300"), ("two in 3", "2 in 3"), ("the us,", "the US,"), ("on tv", "on TV"), ("the uk.", "the UK.")]


def ts(s):
    ms = int(round(s * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


last_a = cues[-1][1].split(" --> ")[0]
cues[-1] = (cues[-1][0], f"{last_a} --> {ts(edl20.DUR)}", cues[-1][2])

TR = {
 "es": ["Internet odia este anuncio de Navidad.", "Pero ¿en una prueba real?", "Al público le gustó.",
        "Es el famoso anuncio de los camiones de Coca-Cola.", "«Holidays are coming».", "Desde 2024, Coca-Cola lo rehace con IA.",
        "Las personas lo planean.", "La IA hace las tomas.", "¿En internet?", "La gente dijo que no tenía alma.",
        "Un directivo de Coca-Cola dijo que es uno de sus anuncios mejor evaluados de la historia.", "Aquí viene lo raro.",
        "Una empresa de pruebas mostró la versión de este año a 300 personas.", "Sacó 5,7 estrellas...", "de un máximo de 5,9.",
        "Cerca de 2 de cada 3 se sintieron felices.", "Es casi el doble que un anuncio normal.", "Andrew Tindall dirigió esa prueba.",
        "El primer anuncio con IA le arruinó la semana...", "hasta que la prueba de su propia empresa le demostró que se equivocaba.",
        "¿Y los camiones «reales» que la gente echa de menos?", "Tampoco eran reales.", "¿En 1995?", "Eran 3 camiones de utilería...",
        "más efectos especiales de la empresa de efectos de Star Wars.", "¿Y esta Navidad?",
        "En Estados Unidos, Coca-Cola volvió a usar personas reales.", "¿Los camiones de IA?",
        "Siguen en la tele en lugares como el Reino Unido.", "¿La trampa?",
        "Otra empresa de pruebas vio que el primer anuncio con IA transmitía menos calidez.", "Y Coca-Cola no ha dicho por qué cambió.",
        "Así que me sigo preguntando...", "si un anuncio se siente como Navidad, ¿importa quién lo hizo?",
        "¿Camiones reales... o camiones de IA?", "Hay una palabra en este video que nunca dije en voz alta.", "¿La viste?",
        "Escríbela en los comentarios.", "Sígueme para más IA, explicada así.", "Porque cada año, los camiones vuelven...", "y cada año..."],
 "pt": ["A internet odeia este comercial de Natal.", "Mas num teste de verdade?", "O público gostou.",
        "É o famoso comercial dos caminhões da Coca-Cola.", "«Holidays are coming.»", "Desde 2024, a Coca-Cola refaz o comercial com IA.",
        "Pessoas planejam.", "A IA faz as cenas.", "Na internet?", "Disseram que ele não tinha alma.",
        "Um executivo da Coca-Cola disse que é um dos comerciais mais bem avaliados da história da marca.", "Agora vem a parte estranha.",
        "Uma empresa de testes mostrou a versão deste ano para 300 pessoas.", "Ele tirou 5,7 estrelas...", "de um máximo de 5,9.",
        "Cerca de 2 em cada 3 ficaram felizes.", "É quase o dobro de um comercial normal.", "Andrew Tindall fez esse teste.",
        "O primeiro comercial com IA estragou a semana dele...", "até o teste da própria empresa mostrar que ele estava errado.",
        "E os caminhões «de verdade» de que as pessoas sentem falta?", "Também não eram de verdade.", "Em 1995?",
        "Eram 3 caminhões cenográficos...", "mais efeitos especiais da empresa de efeitos de Star Wars.", "E neste Natal?",
        "Nos Estados Unidos, a Coca-Cola voltou a usar pessoas reais.", "Os caminhões de IA?",
        "Continuam na TV em lugares como o Reino Unido.", "O porém?",
        "Outra empresa de testes viu que o primeiro comercial com IA passava menos calor humano.", "E a Coca-Cola não disse por que mudou.",
        "Então eu fico pensando...", "se um comercial tem cara de Natal, importa quem fez?", "Caminhões de verdade... ou caminhões de IA?",
        "Tem uma palavra neste vídeo que eu nunca falei em voz alta.", "Você viu?", "Escreva nos comentários.",
        "Siga para mais IA, explicada assim.", "Porque todo ano, os caminhões voltam...", "e todo ano..."],
 "hi": ["इंटरनेट इस क्रिसमस विज्ञापन से नफ़रत करता है।", "लेकिन एक असली टेस्ट में?", "दर्शकों को यह पसंद आया।",
        "यह कोका-कोला का मशहूर ट्रक वाला विज्ञापन है।", "«Holidays are coming»", "2024 से, कोका-कोला इसे AI से दोबारा बनाती है।",
        "योजना इंसान बनाते हैं।", "शॉट्स AI बनाता है।", "ऑनलाइन?", "लोगों ने इसे बेजान कहा।",
        "कोका-कोला के एक अधिकारी ने इसे अपने इतिहास के सबसे अच्छे टेस्ट वाले विज्ञापनों में से एक बताया।", "अब अजीब बात सुनिए।",
        "एक विज्ञापन-टेस्टिंग कंपनी ने इस साल का वर्ज़न 300 लोगों को दिखाया।", "इसे 5.7 स्टार मिले...", "5.9 में से।",
        "लगभग 3 में से 2 लोगों को खुशी महसूस हुई।", "यह एक आम विज्ञापन से लगभग दोगुना है।", "वह टेस्ट एंड्रयू टिंडल ने किया।",
        "पहले AI विज्ञापन ने उनका पूरा हफ़्ता खराब कर दिया था...", "जब तक उनकी अपनी कंपनी के टेस्ट ने उन्हें गलत साबित नहीं कर दिया।",
        "और वे 'असली' ट्रक, जिन्हें लोग याद करते हैं?", "वे भी असली नहीं थे।", "1995 में?", "3 नकली प्रॉप ट्रक...",
        "और स्टार वॉर्स वाली इफ़ेक्ट्स कंपनी के स्पेशल इफ़ेक्ट्स।", "और इस क्रिसमस?",
        "अमेरिका में, कोका-कोला फिर से असली लोगों पर लौट आई।", "AI वाले ट्रक?", "ब्रिटेन जैसी जगहों पर अब भी टीवी पर हैं।",
        "पेच क्या है?", "एक और टेस्टिंग कंपनी ने पाया कि पहले AI विज्ञापन में कम अपनापन महसूस हुआ।",
        "और कोका-कोला ने यह नहीं बताया कि उसने क्यों बदला।", "तो मैं सोचता रहता हूँ...",
        "अगर कोई विज्ञापन क्रिसमस जैसा महसूस हो, तो क्या फ़र्क पड़ता है कि उसे किसने बनाया?", "असली ट्रक... या AI ट्रक?",
        "इस वीडियो में एक शब्द है जो मैंने कभी ज़ोर से नहीं बोला।", "देखा?", "कमेंट में लिखिए।",
        "ऐसे ही समझाए गए AI के लिए फ़ॉलो करें।", "क्योंकि हर साल, ट्रक वापस आते हैं...", "और हर साल..."],
 "id": ["Internet membenci iklan Natal ini.", "Tapi dalam tes sungguhan?", "Penonton menyukainya.",
        "Ini iklan truk Coca-Cola yang terkenal.", "«Holidays are coming.»", "Sejak 2024, Coca-Cola membuatnya ulang dengan AI.",
        "Manusia yang merencanakannya.", "AI yang membuat gambarnya.", "Di internet?", "Orang-orang bilang iklan ini tidak punya jiwa.",
        "Seorang petinggi Coca-Cola menyebutnya salah satu iklan dengan hasil tes terbaik sepanjang sejarah mereka.", "Ini bagian anehnya.",
        "Sebuah perusahaan penguji iklan menunjukkan versi tahun ini kepada 300 orang.", "Nilainya 5,7 bintang...", "dari maksimal 5,9.",
        "Sekitar 2 dari 3 orang merasa senang.", "Itu hampir dua kali lipat iklan biasa.", "Andrew Tindall yang menjalankan tes itu.",
        "Iklan AI pertama merusak minggunya...", "sampai tes perusahaannya sendiri membuktikan dia salah.",
        "Lalu truk-truk \"asli\" yang dirindukan orang?", "Ternyata juga tidak asli.", "Tahun 1995?", "3 truk properti...",
        "plus efek khusus dari perusahaan efek Star Wars.", "Dan Natal tahun ini?",
        "Di Amerika Serikat, Coca-Cola kembali memakai orang sungguhan.", "Truk-truk AI?", "Masih tayang di TV di negara seperti Inggris.",
        "Masalahnya?", "Penguji lain menemukan iklan AI pertama terasa kurang hangat.", "Dan Coca-Cola belum menjelaskan kenapa mereka berubah.",
        "Jadi saya terus bertanya-tanya...", "kalau sebuah iklan terasa seperti Natal, apa penting siapa yang membuatnya?",
        "Truk asli... atau truk AI?", "Ada satu kata di video ini yang tidak pernah saya ucapkan.", "Sudah lihat?", "Tulis di komentar.",
        "Ikuti untuk lebih banyak AI, dijelaskan seperti ini.", "Karena setiap tahun, truk-truk itu kembali...", "dan setiap tahun..."],
}


def write(path, texts):
    out = []
    for (n, tm, _), tx in zip(cues, texts):
        out.append(f"{n}\n{tm}\n{tx}")
    open(path, "w").write("\n\n".join(out) + "\n")


en = []
for _, _, tx in cues:
    for a, b in FIX:
        tx = tx.replace(a, b)
    en.append(tx)
write(EN, en)
for lang, texts in TR.items():
    assert len(texts) == 41, (lang, len(texts))
    assert not any("fizz" in t.lower() for t in texts)
    write(f"short20-captions.{lang}.srt", texts)
print("wrote", EN, "and", ", ".join(f"short20-captions.{k}.srt" for k in TR))
