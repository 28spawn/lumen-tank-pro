"""Builds the Spanish and Portuguese pages from the English ones.

Edit index.html, features.html, midi.html or app.js in English, add any new text to
strings.txt (English, Spanish and Portuguese on three lines), then run:

    python i18n/build.py

It stops with a list if any English text has no translation.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://28spawn.github.io/lumen-tank-pro/'
LANGS = {'es': 1, 'pt': 2}
CODES = {'es': 'es', 'pt': 'pt-BR'}
# Names and terms that stay the same in every language.
SAME = {'Lumen', 'TANK PRO', 'Companion', 'NAM A2-Lite', 'GitHub', 'Discord', 'Ko-fi', '64 presets', '104', '0%', 'Swing',
        'Tank Pro', 'Pocket Amp', 'USB', 'Bluetooth MIDI', 'Follow', 'Send', 'Program Change', 'Program Change 0–63', '0, 1, 2, 3',
        'English', 'Español', 'Português', 'EN', '12', '8', '4', '64'}

page_part, app_part = (ROOT / 'i18n/strings.txt').read_text(encoding='utf-8').split('# app.js\n')
def rows(part):
    out = []
    for block in re.split(r'\n\n+', part.strip('\n')):
        lines = block.split('\n')
        if len(lines) != 3:
            sys.exit(f'strings.txt: expected three lines, got {len(lines)}:\n{block}')
        out.append(lines)
    return out
PAGE, APP = rows(page_part), rows(app_part)

missing = []
for lang, col in LANGS.items():
    out = ROOT / lang
    out.mkdir(exist_ok=True)
    for name in ('index.html', 'features.html', 'midi.html'):
        html = (ROOT / name).read_text(encoding='utf-8')
        done = []
        for row in sorted(PAGE + APP, key=lambda r: -len(r[0])):
            for left, right in (('>', '<'), ('="', '"')):
                if left == '="' and '<' in row[0]:
                    continue
                find = left + row[0] + right
                if find in html:
                    html = html.replace(find, f'{left}\x00{len(done)}\x00{right}')
                    done.append(row[col])
        left_over = re.findall(r'>([^<\x00]*\w[^<\x00]*)<', re.sub(r'<script.*?</script>', '', html, flags=re.S))
        left_over += re.findall(r'(?:aria-label|alt|content)="([^"\x00]*[a-z] [^"\x00]*)"', html)
        missing += [f'{name}: {t.strip()}' for t in left_over
                    if t.strip() not in SAME and not re.fullmatch(r'\d+%|(CC )?\d+(–\d+)?', t.strip()) and 'width=device' not in t]
        html = re.sub('\x00(\\d+)\x00', lambda m: done[int(m[1])], html)

        # Shared files sit one folder up; links between pages stay in this language.
        html = re.sub(r'((?:src|href|poster)=")(assets/|styles\.css|app\.js|lumen-tank-pro)', r'\1../\2', html)
        html = html.replace('<html lang="en">', f'<html lang="{CODES[lang]}">')
        html = html.replace(f'property="og:url" content="{SITE}"', f'property="og:url" content="{SITE}{lang}/"')
        html = re.sub(r'<script src="../app.js(\?v=\d+)?">', r'<script src="strings.js\1"></script>\n  <script src="../app.js\1">', html)
        # Language menu
        html = html.replace('<span>EN</span>', f'<span>{lang.upper()}</span>').replace(' aria-current="true"', '')
        tail = '' if name == 'index.html' else name
        for other in ('en', *LANGS):
            here = ' aria-current="true"' if other == lang else ''
            href = '../' + ('' if other == 'en' else other + '/') + tail
            html = re.sub(rf'<a data-lang="{other}" href="[^"]*"', f'<a data-lang="{other}" href="{href}"{here}', html)
        (out / name).write_text(html, encoding='utf-8', newline='\n')
    # app.js also reuses some page text, such as Drums and Play.
    text = {r[0]: r[col] for r in PAGE if len(r[0]) < 12} | {r[0]: r[col] for r in APP}
    (out / 'strings.js').write_text('window.LUMEN_TEXT = ' + json.dumps(text, ensure_ascii=False, indent=1) + ';\n',
                                    encoding='utf-8', newline='\n')

known = {r[0] for r in PAGE + APP}
js = (ROOT / 'app.js').read_text(encoding='utf-8')
missing += [f'app.js: {t}' for t in re.findall(r"'([A-Z][^'\n]* [^'\n]*\.)'", js) if t not in known]
if missing:
    sys.exit('No translation for:\n  ' + '\n  '.join(sorted(set(missing))))
print('Built', ', '.join(f'{l}/' for l in LANGS))
