from pathlib import Path
import json, textwrap

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'utils/resume.json').read_text())
commands, links = [], []
y = 742
LEFT = 54
DARK = '0.12 0.16 0.21'
MUTED = '0.29 0.34 0.40'
ACCENT = '0.10 0.31 0.47'

def esc(t):
    return str(t).replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')

def line(text, size=10.5, bold=False, color=DARK, x=LEFT, gap=14):
    global y
    # Explicit line lengths below keep typography consistent with the page width.
    commands.append(f'{color} rg BT /{"F2" if bold else "F1"} {size} Tf {x} {y} Td ({esc(text)}) Tj ET')
    y -= gap

def paragraph(text):
    for row in textwrap.wrap(text, width=94, break_long_words=False, break_on_hyphens=False):
        line(row, 10.5, gap=14)

def hyperlink(label, url):
    global y
    links.append((LEFT, y-3, min(558, LEFT+len(label)*6), y+11, url))
    line(label, 10, color=ACCENT, gap=14)

def heading(label):
    global y
    y -= 13
    commands.append(f'0.77 0.81 0.85 RG 0.5 w {LEFT} {y+12} m 558 {y+12} l S')
    line(label.upper(), 10, bold=True, color=ACCENT, gap=20)

line(data['name'], 30, bold=True, gap=35)
line(data['headline'], 15, color=MUTED, gap=23)
for link in data['links']:
    hyperlink(link['label'], link['url'])
y -= 3

for section in data['sections']:
    heading(section['title'])
    for entry in section['entries']:
        if entry.get('title'):
            line(entry['title'], 11, bold=True, gap=15)
        if entry.get('description'):
            paragraph(entry['description'])
        if entry.get('url'):
            # Preserve meaningful link labels and make the PDF clickable.
            hyperlink(entry.get('linkLabel') or entry['url'], entry['url'])
        y -= 4

assert y > 42, f'Content overflow: {y}'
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
    offsets.append(len(pdf))
    pdf.extend(f'{i} 0 obj\n'.encode()+obj+b'\nendobj\n')
start=len(pdf)
pdf.extend(f'xref\n0 {len(objects)+1}\n0000000000 65535 f \n'.encode())
for offset in offsets: pdf.extend(f'{offset:010} 00000 n \n'.encode())
pdf.extend(f'trailer\n<< /Size {len(objects)+1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n{start}\n%%EOF\n'.encode())
(ROOT/'public/docs/resume.pdf').write_bytes(pdf)
print(f'Generated one-page PDF; content ends at {y}pt, {len(links)} links.')
