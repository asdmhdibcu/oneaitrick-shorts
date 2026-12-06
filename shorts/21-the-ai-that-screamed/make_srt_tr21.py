"""Short #21: tidy the English upload subtitles (numbers as digits, the spoken repeats and "um" left out so they read
cleanly, the last cue ending with the video) and write the translated ones on the same timings (worldwide rule).
Reads short21-captions.srt (tools/srt_from_words.py); rewrites it and writes short21-captions.{es,pt,hi,id}.srt.
No subtitle contains the hidden word.
Usage: python3 ../../tools/srt_from_words.py words.json short21-captions.srt && python3 make_srt_tr21.py
"""
import edl21

EN = "short21-captions.srt"
blocks = open(EN).read().strip().split("\n\n")
cues = [(b.split("\n")[0], b.split("\n")[1], " ".join(b.split("\n")[2:])) for b in blocks]
assert len(cues) == 36, len(cues)
FIX = [("one hundred", "100"), ("the the", "the"), ("and and", "and"), ("That's, that's", "That's"), ("feels, um, too", "feels too"),
       ("very, very", "very, very")]


def ts(s):
    ms = int(round(s * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


last_a = cues[-1][1].split(" --> ")[0]
cues[-1] = (cues[-1][0], f"{last_a} --> {ts(edl21.DUR)}", cues[-1][2])

TR = {
 "es": ["Alguien le pidió a una mujer de IA que dijera la letra A 100 veces...", "y empezó a gritar.",
        "Se llama Emma, una IA de videollamadas de Nuance Labs,", "y escucha y habla al mismo tiempo,", "como una persona real.",
        "Así que una mujer lo prueba.", "«Di A, 100 veces».", "Emma se resiste y luego lo intenta.", "Y a mitad de camino...",
        "su voz se desmorona.", "Luego, esta risa.", "¿Por qué una IA fallaría en la tarea más simple que existe?",
        "Aquí viene lo raro: sus creadores nos avisaron.", "Su propia página menciona errores dichos con total seguridad,",
        "como contar mal las letras.", "Y su cara es real.", "La actriz Courtney Goffney la cedió con licencia,",
        "y puso reglas: nada de raza, nada de religión, nada de política.", "Dijo que fue surrealista.", "Ah, y te puede ver.",
        "Le dijo al streamer Kai Cenat de qué color era su sudadera.", "Pero aquí está el detalle.", "Nuance no ha dicho por qué falló.",
        "¿Y sinceramente?", "Creo que el grito no es lo que da miedo.", "Emma está hecha para no decir nunca que es humana.",
        "Eso es una decisión, y no todas las caras la tomarán.", "Así que si una cara en una llamada parece demasiado perfecta,",
        "pregúntale: ¿eres una IA?", "Una pregunta muy, muy pequeña, ¿sabes?", "Hay una palabra en este video que nunca dije en voz alta.",
        "¿La viste?", "Escríbela en los comentarios.", "Sígueme para más IA, explicada así.", "O haz tú mismo la prueba de la A.",
        "Porque la semana pasada..."],
 "pt": ["Alguém pediu a uma mulher de IA para dizer a letra A 100 vezes...", "e ela começou a gritar.",
        "O nome dela é Emma, uma IA de videochamada da Nuance Labs,", "e ela ouve e fala ao mesmo tempo,", "como uma pessoa de verdade.",
        "Então uma mulher testa.", "«Diga A, 100 vezes.»", "Emma resiste, depois tenta.", "E no meio do caminho...",
        "a voz dela desmorona.", "Depois, essa risada.", "Por que uma IA falharia na tarefa mais simples que existe?",
        "Aqui vem a parte estranha: os criadores dela avisaram.", "A própria página deles fala de erros ditos com total confiança,",
        "como contar letras errado.", "E o rosto dela é real.", "A atriz Courtney Goffney licenciou o rosto,",
        "e criou regras: nada de raça, nada de religião, nada de política.", "Ela disse que foi surreal.", "Ah, e ela consegue te ver.",
        "Ela disse ao streamer Kai Cenat a cor do moletom dele.", "Mas aqui está o porém.", "A Nuance não disse por que ela falhou.",
        "E sinceramente?", "Acho que o grito não é a parte assustadora.", "A Emma foi feita para nunca dizer que é humana.",
        "Isso é uma escolha, e nem todo rosto vai fazer essa escolha.", "Então, se um rosto numa chamada parecer perfeito demais,",
        "pergunte: você é uma IA?", "Uma pergunta muito, muito pequena, sabe?", "Tem uma palavra neste vídeo que eu nunca disse em voz alta.",
        "Viu qual é?", "Escreve nos comentários.", "Siga para mais IA, explicada assim.", "Ou faça você mesmo o teste do A.",
        "Porque na semana passada..."],
 "hi": ["किसी ने एक AI महिला से अक्षर A 100 बार बोलने को कहा...", "और वह चीखने लगी।",
        "उसका नाम एमा है, Nuance Labs की एक वीडियो-कॉल AI,", "और वह एक ही समय पर सुनती भी है और बोलती भी है,", "बिल्कुल असली इंसान की तरह।",
        "तो एक महिला इसे आज़माती है।", "\"A बोलो, 100 बार।\"", "एमा पहले मना करती है, फिर कोशिश करती है।", "और बीच में ही...",
        "उसकी आवाज़ बिखर जाती है।", "फिर यह हँसी।", "तो एक AI सबसे आसान काम पर क्यों टूट जाएगी?",
        "अजीब बात यह है: उसे बनाने वालों ने पहले ही चेतावनी दी थी।", "उनके अपने पेज पर लिखा है कि वह पूरे भरोसे से गलतियाँ कर सकती है,",
        "जैसे अक्षर गलत गिनना।", "और उसका चेहरा असली है।", "अभिनेत्री कर्टनी गॉफ़नी ने इसका लाइसेंस दिया,",
        "और नियम बनाए: न नस्ल, न धर्म, न राजनीति।", "उन्होंने इसे अजीब-सा, सपने जैसा बताया।", "ओह, और वह आपको देख सकती है।",
        "उसने स्ट्रीमर काई सेनट को उनकी हुडी का रंग बता दिया।", "लेकिन पेच यह है।", "Nuance ने नहीं बताया कि वह क्यों टूटी।",
        "और सच कहूँ?", "मुझे लगता है चीख डरावनी बात नहीं है।", "एमा को ऐसे बनाया गया है कि वह कभी खुद को इंसान न बताए।",
        "यह एक फ़ैसला है, और हर चेहरा यह फ़ैसला नहीं करेगा।", "तो अगर कॉल पर कोई चेहरा ज़रूरत से ज़्यादा परफ़ेक्ट लगे,",
        "उससे पूछिए: क्या तुम AI हो?", "एक बहुत, बहुत छोटा सवाल, है ना?", "इस वीडियो में एक शब्द है जो मैंने कभी ज़ोर से नहीं बोला।",
        "देखा?", "कमेंट में लिखिए।", "ऐसे ही समझाए गए AI के लिए फ़ॉलो करें।", "या खुद A वाला टेस्ट करके देखिए।",
        "क्योंकि पिछले हफ़्ते..."],
 "id": ["Seseorang meminta seorang perempuan AI mengucapkan huruf A 100 kali...", "dan dia mulai berteriak.",
        "Namanya Emma, AI panggilan video dari Nuance Labs,", "dan dia mendengar dan berbicara pada saat yang sama,", "seperti orang sungguhan.",
        "Jadi seorang perempuan mencobanya.", "\"Ucapkan A, 100 kali.\"", "Emma menolak, lalu mencoba.", "Dan di tengah jalan...",
        "suaranya hancur.", "Lalu tawa ini.", "Jadi kenapa AI bisa rusak pada tugas paling sederhana?",
        "Ini bagian anehnya: pembuatnya sudah memperingatkan kita.", "Halaman mereka sendiri menyebut kesalahan yang diucapkan dengan yakin,",
        "seperti salah menghitung huruf.", "Dan wajahnya asli.", "Aktris Courtney Goffney melisensikannya,",
        "dan dia membuat aturan: tidak ada ras, tidak ada agama, tidak ada politik.", "Dia bilang rasanya tidak nyata.", "Oh, dan dia bisa melihatmu.",
        "Dia menyebut warna hoodie streamer Kai Cenat.", "Tapi ini masalahnya.", "Nuance belum menjelaskan kenapa dia rusak.",
        "Dan jujur?", "Menurut saya teriakannya bukan bagian yang menakutkan.", "Emma dibuat untuk tidak pernah mengaku sebagai manusia.",
        "Itu sebuah pilihan, dan tidak semua wajah akan memilihnya.", "Jadi kalau wajah di panggilan terasa terlalu sempurna,",
        "tanyakan: apakah kamu AI?", "Pertanyaan yang sangat, sangat kecil, kan?", "Ada satu kata di video ini yang tidak pernah saya ucapkan.",
        "Sudah lihat?", "Tulis di komentar.", "Ikuti untuk lebih banyak AI, dijelaskan seperti ini.", "Atau coba sendiri tes huruf A.",
        "Karena minggu lalu..."],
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
    assert len(texts) == 36, (lang, len(texts))
    assert not any("nuplex" in t.lower() for t in texts + en)
    write(f"short21-captions.{lang}.srt", texts)
print("wrote", EN, "and", ", ".join(f"short21-captions.{k}.srt" for k in TR))
