import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const ROOT = process.cwd();
const ASSETS_RESUME_DIR = resolve(ROOT, 'Assets', 'Resume');
const OUT_DIR = resolve(ROOT, 'public', 'resume');
const OUT_PDF = join(OUT_DIR, 'Matthews_Nickle_Resume.pdf');

function getNewestByExt(dir, ext) {
  if (!existsSync(dir)) return null;
  const files = readdirSync(dir)
    .filter((f) => f.toLowerCase().endsWith(ext) && !f.startsWith('~$'))
    .map((f) => {
      const fullPath = join(dir, f);
      return { name: f, path: fullPath, mtimeMs: statSync(fullPath).mtimeMs };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);
  return files[0] ?? null;
}

function findEdgeExecutable() {
  const candidates = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  return candidates.find((p) => existsSync(p)) ?? null;
}

function convertDocxViaPythonAndEdge(docxPath, outPdfPath) {
  const edgeExe = findEdgeExecutable();
  if (!edgeExe) {
    console.warn('[sync-resume] Microsoft Edge not found; keeping existing PDF.');
    return;
  }

  const tmpHtml = join(tmpdir(), 'matthews_resume_sync.html');
  const tmpProfile = join(tmpdir(), 'matthews_edge_pdf_profile');
  mkdirSync(tmpProfile, { recursive: true });

  const pyScript = `
import zipfile, xml.etree.ElementTree as ET, html, re, sys

docx_path, out_html = sys.argv[1], sys.argv[2]
z = zipfile.ZipFile(docx_path)
doc_xml = z.read('word/document.xml')
root = ET.fromstring(doc_xml)
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}

fonts = re.findall(r'w:(?:ascii|hAnsi)="([^"]+)"', doc_xml.decode('utf-8', 'ignore'))
primary_font = fonts[0] if fonts else 'Cambria'

sectPr = root.find('.//w:sectPr', ns)
pgSz = sectPr.find('w:pgSz', ns) if sectPr is not None else None
pgMar = sectPr.find('w:pgMar', ns) if sectPr is not None else None
w_attr = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'

page_w = int(pgSz.attrib.get(f'{w_attr}w', '12240')) / 1440.0 if pgSz is not None else 8.5
page_h = int(pgSz.attrib.get(f'{w_attr}h', '15840')) / 1440.0 if pgSz is not None else 11.0
mar_t = int(pgMar.attrib.get(f'{w_attr}top', '960')) / 1440.0 if pgMar is not None else 0.667
mar_r = int(pgMar.attrib.get(f'{w_attr}right', '360')) / 1440.0 if pgMar is not None else 0.25
mar_b = int(pgMar.attrib.get(f'{w_attr}bottom', '280')) / 1440.0 if pgMar is not None else 0.194
mar_l = int(pgMar.attrib.get(f'{w_attr}left', '360')) / 1440.0 if pgMar is not None else 0.25

body_html = []
in_list = False

def close_list():
    global in_list
    if in_list:
        body_html.append('</ul>')
        in_list = False

for p in root.findall('.//w:p', ns):
    runs_html = []
    plain_parts = []
    for r in p.findall('.//w:r', ns):
        txt = ''.join(t.text or '' for t in r.findall('.//w:t', ns))
        if not txt:
            continue
        plain_parts.append(txt)
        rPr = r.find('w:rPr', ns)
        b = rPr is not None and rPr.find('w:b', ns) is not None
        it = rPr is not None and rPr.find('w:i', ns) is not None
        sz_el = rPr.find('w:sz', ns) if rPr is not None else None
        sz_pt = int(sz_el.attrib.get('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val', '20')) / 2 if sz_el is not None else None
        if sz_pt and sz_pt >= 16:
            b = True
        style = f'font-size:{sz_pt}pt;' if sz_pt and sz_pt != 10 else ''
        frag = html.escape(txt)
        if b:
            frag = f'<strong>{frag}</strong>'
        if it:
            frag = f'<em>{frag}</em>'
        if style:
            frag = f'<span style="{style}">{frag}</span>'
        runs_html.append(frag)

    full_plain = ''.join(plain_parts).strip()
    if not full_plain:
        continue

    # Clean Word list/section artifact digits if present at start
    cleaned_plain = re.sub(r'^\\d{8,}', '', full_plain).strip()
    if not cleaned_plain:
        continue
    content = ''.join(runs_html)
    content = re.sub(r'^(?:<strong>)?\\d{8,}(?:</strong>)?\\s*', '', content).strip()

    pPr = p.find('w:pPr', ns)
    jc_el = pPr.find('w:jc', ns) if pPr is not None else None
    jc = jc_el.attrib.get('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}val', '') if jc_el is not None else ''
    has_num = pPr is not None and pPr.find('w:numPr', ns) is not None
    has_bdr = pPr is not None and pPr.find('w:pBdr', ns) is not None
    is_cert_line = cleaned_plain.startswith('Completed ')

    if has_num and not is_cert_line:
        if not in_list:
            body_html.append('<ul>')
            in_list = True
        body_html.append(f'<li>{content}</li>')
        continue

    if in_list and cleaned_plain[0].islower():
        # Continuation of previous bullet point
        body_html[-1] = body_html[-1][:-5] + ' ' + content + '</li>'
        continue

    close_list()
    if jc == 'center':
        body_html.append(f'<p class="center">{content}</p>')
    elif has_bdr or (cleaned_plain.isupper() and len(cleaned_plain) < 40 and '|' not in cleaned_plain and cleaned_plain != 'MATTHEWS NICKLE A'):
        body_html.append(f'<h2>{content}</h2>')
    else:
        # Preserve tab or 2+ spaces split as flex row (bold left title/company, right dates/GitHub)
        parts = re.split(r'(?:\\t|\\s{2,})', cleaned_plain, maxsplit=1)
        if len(parts) == 2 and parts[1].strip():
            left_html = html.escape(parts[0].strip())
            if not is_cert_line:
                left_html = f'<strong>{left_html}</strong>'
            body_html.append(f'<div class="row"><span>{left_html}</span><span>{html.escape(parts[1].strip())}</span></div>')
        else:
            body_html.append(f'<p>{content}</p>')

close_list()

doc_html = f"""<!doctype html>
<html lang="en"><head><meta charset="UTF-8" />
<style>
  @page {{ size: {page_w:.3f}in {page_h:.3f}in; margin: {mar_t:.3f}in {mar_r:.3f}in {mar_b:.3f}in {mar_l:.3f}in; }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{ font-family: '{primary_font}', Georgia, 'Times New Roman', serif; font-size: 10pt; line-height: 1.32; color: #000; background: #fff; }}
  p {{ margin-bottom: 2px; }}
  p.center {{ text-align: center; margin-bottom: 3px; }}
  h2 {{ font-size: 12pt; font-weight: 700; text-transform: uppercase; border-bottom: 1px solid #000; padding-bottom: 1.5px; margin: 8px 0 4px; }}
  .row {{ display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 2px; }}
  ul {{ margin: 2px 0 5px 18px; }}
  li {{ margin-bottom: 2px; }}
</style></head>
<body>{''.join(body_html)}</body></html>"""

with open(out_html, 'w', encoding='utf-8') as f:
    f.write(doc_html)
`;

  const tmpPy = join(tmpdir(), 'matthews_docx_to_html.py');
  writeFileSync(tmpPy, pyScript, 'utf-8');
  execFileSync('python', [tmpPy, docxPath, tmpHtml], { stdio: 'inherit' });

  if (existsSync(outPdfPath)) unlinkSync(outPdfPath);
  const fileUrl = `file:///${tmpHtml.replace(/\\/g, '/')}`;
  execFileSync(edgeExe, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--user-data-dir=${tmpProfile}`,
    '--no-pdf-header-footer',
    `--print-to-pdf=${outPdfPath}`,
    fileUrl,
  ]);
  console.log(`[sync-resume] Updated ${outPdfPath} from ${docxPath}`);
}

mkdirSync(OUT_DIR, { recursive: true });
const newestPdf = getNewestByExt(ASSETS_RESUME_DIR, '.pdf');
const newestDocx = getNewestByExt(ASSETS_RESUME_DIR, '.docx');
const existingOutMtime = existsSync(OUT_PDF) ? statSync(OUT_PDF).mtimeMs : 0;

if (newestPdf && (!newestDocx || newestPdf.mtimeMs >= newestDocx.mtimeMs)) {
  if (newestPdf.mtimeMs > existingOutMtime) {
    copyFileSync(newestPdf.path, OUT_PDF);
    console.log(`[sync-resume] Copied exact PDF ${newestPdf.name} -> public/resume/Matthews_Nickle_Resume.pdf`);
  }
} else if (newestDocx && (process.argv.includes('--force') || newestDocx.mtimeMs > existingOutMtime)) {
  convertDocxViaPythonAndEdge(newestDocx.path, OUT_PDF);
}
