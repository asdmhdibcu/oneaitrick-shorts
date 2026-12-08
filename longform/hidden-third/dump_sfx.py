"""Dump each chapter's window.__SFX cue list to work/sfx_chKK.json (headless Chrome, no render)."""
import json, re, subprocess, html
CH = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
for k in range(10):
    s = open(f"ch{k:02d}.html").read()
    js = "<script>setTimeout(function(){var p=document.createElement('pre');p.id='sfxdump';p.textContent=JSON.stringify(window.__SFX||[]);document.body.appendChild(p);},800);</script></body>"
    open(f"work/sfxdump{k:02d}.html", "w").write(s.replace("</body>", js).replace('href="assets/', 'href="../assets/').replace('src="assets/', 'src="../assets/').replace('src="scenes/', 'src="../scenes/'))
    out = subprocess.run([CH, "--no-sandbox", "--headless", "--disable-gpu", "--allow-file-access-from-files", "--virtual-time-budget=4000", "--dump-dom", f"file://{__import__('os').getcwd()}/work/sfxdump{k:02d}.html"], capture_output=True, text=True, timeout=120).stdout
    m = re.search(r'<pre id="sfxdump">(.*?)</pre>', out, re.S)
    ev = json.loads(html.unescape(m.group(1)))
    json.dump(ev, open(f"work/sfx_ch{k:02d}.json", "w"))
    print(k, len(ev), sorted(set(e["type"] for e in ev)))
