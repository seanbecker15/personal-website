from pathlib import Path
import json, textwrap

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'utils/resume.json').read_text())
commands, links = [], []
y = 746
LEFT = 48
DARK = '0.105 0.155 0.255'
MUTED = '0.29 0.34 0.42'
ACCENT = '0.16 0.33 0.66'

def esc(t):
    return str(t).replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')

def line(text, size=10.3, bold=False, color=DARK, x=LEFT, gap=13):
    global y
    commands.append(f'{color} rg BT /{"F2" if bold else "F1"} {size} Tf {x} {y} Td ({esc(text)}) Tj ET')
    y -= gap

def paragraph(text, indent=0, bullet=False):
    rows = textwrap.wrap(text, width=95 if not bullet else 91, break_long_words=False, break_on_hyphens=False)
    for i,row in enumerate(rows):
        if bullet and i == 0:
            line('- ' + row, x=LEFT+indent, gap=13)
        elif bullet:
            line(row, x=LEFT+indent+9, gap=13)
        else:
            line(row, x=LEFT+indent, gap=13)

def hyperlink(label, url, x=LEFT, gap=13):
    global y
    links.append((x, y-3, min(564, x+len(label)*5.6), y+11, url))
    line(label, 9.7, color=ACCENT, x=x, gap=gap)

def heading(label):
    global y
    y -= 6
    commands.append(f'0.78 0.82 0.89 RG 0.5 w {LEFT} {y+13} m 564 {y+13} l S')
    line(label, 12, bold=True, color=ACCENT, gap=19)

line(data['name'], 31, bold=True, gap=35)
line(data['headline'], 16, bold=True, gap=20)
line(data['tagline'] + ' | ' + data['location'], 12, color=ACCENT, gap=22)
# Two rows, no boxes or columns: the PDF reading order follows content order.
for row in ((data['links'][0], data['links'][3]), (data['links'][1], data['links'][2])):
    labels = [entry['label'] for entry in row]
    links.append((LEFT, y-3, LEFT+len(labels[0])*5.0, y+11, row[0]['url']))
    second = LEFT+len(labels[0])*5.0+15
    links.append((second, y-3, second+len(labels[1])*5.0, y+11, row[1]['url']))
    line('  |  '.join(labels), 9.7, color=ACCENT, gap=14)
y -= 4

for section in data['sections']:
    heading(section['title'])
    for entry in section['entries']:
        if entry.get('title'):
            line(entry['title'], 11, bold=True, gap=15)
        if entry.get('dates'):
            line(entry['dates'], 9.8, color=MUTED, gap=13)
        if entry.get('description'):
            paragraph(entry['description'])
        for bullet in entry.get('bullets', []):
            paragraph(bullet, indent=2, bullet=True)
            y -= 2
        if entry.get('url'):
            hyperlink(entry.get('linkLabel') or entry['url'], entry['url'])
        y -= 3

assert y > 26, f'Content overflow: {y}'
content = '\n'.join(commands).encode('ascii')
objects = [
    b'<< /Type /Catalog /Pages 2 0 R >>',
    b'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    b'',
    b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    (f'<< /Length {len(content)} >>\nstream\n'.encode() + content + b'\nendstream'),
    b'<< /Title (Sean Becker - Resume) /Author (Sean Becker) >>',
]
refs=[]
for x1,y1,x2,y2,url in links:
    refs.append(f'{len(objects)+1} 0 R')
    objects.append(f'<< /Type /Annot /Subtype /Link /Rect [{x1} {y1} {x2} {y2}] /Border [0 0 0] /A << /S /URI /URI ({esc(url)}) >> >>'.encode())
objects[2] = f'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R /Annots [{" ".join(refs)}] >>'.encode()
pdf = bytearray(b'%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')
offsets=[]
for i,obj in enumerate(objects,1):
    offsets.append(len(pdf)); pdf.extend(f'{i} 0 obj\n'.encode()+obj+b'\nendobj\n')
start=len(pdf)
pdf.extend(f'xref\n0 {len(objects)+1}\n0000000000 65535 f \n'.encode())
for offset in offsets: pdf.extend(f'{offset:010} 00000 n \n'.encode())
pdf.extend(f'trailer\n<< /Size {len(objects)+1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n{start}\n%%EOF\n'.encode())
(ROOT/'public/docs/resume.pdf').write_bytes(pdf)
print(f'Generated one-page PDF; content ends at {y}pt; {len(links)} links.')
