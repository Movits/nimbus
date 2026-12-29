// Portão da receita de export a 300 DPI (docs/verdades/receita-export-300dpi.md).
//
// Desde 29/12/2026 ele confere o ACERVO, no repositório privado:
// nimbus-assets/designs/acervo/<COLECAO>/<arte>.png contra o índice
// designs/acervo/LEIA-ME.md. Antes varria designs/prontos/, as artes do catálogo
// YouDraw antigo, que saíram do disco deste repositório.
//
// Falha quando:
//   - há PNG no acervo que não está no índice, ou linha do índice sem arquivo
//     (versão alternativa não mora no acervo: um arquivo por arte, o aprovado);
//   - os pixels do arquivo não são os do índice;
//   - os pixels não dão 300 DPI no tamanho em cm que o índice declara.
//
// Acha o privado em ../nimbus-assets ou em NIMBUS_ASSETS. SKIP_ASSETS=1 pula em
// ambiente declaradamente sem assets, como o CI do repositório público.
import fs from "node:fs";
import path from "node:path";

const RAIZ = path.resolve(import.meta.dirname, "..", "..");
const ACERVO = path.join(path.resolve(RAIZ, process.env.NIMBUS_ASSETS ?? "../nimbus-assets"), "designs", "acervo");
const DPI = 300;

if (process.env.SKIP_ASSETS) {
  console.log("lint-export-300dpi: SKIP_ASSETS=1, ambiente sem os assets privados; portão pulado DE PROPÓSITO");
  process.exit(0);
}
const indice = path.join(ACERVO, "LEIA-ME.md");
if (!fs.existsSync(indice)) {
  console.error(`LINT-EXPORT-300DPI FALHOU:\n  - índice do acervo não encontrado em ${indice}.\n    Clone o nimbus-assets ao lado deste repositório ou aponte NIMBUS_ASSETS.`);
  process.exit(1);
}

function dimsPng(p) {
  const b = Buffer.alloc(24), fd = fs.openSync(p, "r");
  try { fs.readSync(fd, b, 0, 24, 0); } finally { fs.closeSync(fd); }
  return b.toString("ascii", 12, 16) === "IHDR" ? { w: b.readUInt32BE(16), h: b.readUInt32BE(20) } : null;
}

// linhas "| ... | arte | ... | 3743×5906 | 32 × 50 cm | ..." das duas tabelas:
// na das coleções a arte é a 2ª coluna; na da RELÍQUIA, a 1ª
const COLECOES = new Set(["STREET", "NUVEM", "_marca"]);
const linhas = new Map();
for (const l of fs.readFileSync(indice, "utf-8").split(/\r?\n/)) {
  const c = l.split("|").map((x) => x.trim()).slice(1);
  const i = c.findIndex((x) => /^\d+×\d+$/.test(x));
  const cm = i > 0 && c[i + 1]?.match(/^(\d+) × (\d+) cm$/);
  if (!cm) continue;
  const chave = COLECOES.has(c[0]) ? `${c[0]}/${c[1]}` : `RELIQUIA/${c[0]}`;
  const [w, h] = c[i].split("×").map(Number);
  linhas.set(chave, { w, h, cmW: Number(cm[1]), cmH: Number(cm[2]) });
}

const erros = [], vistas = new Set();
const pngs = fs.readdirSync(ACERVO, { recursive: true }).map((f) => f.replaceAll("\\", "/")).filter((f) => /\.png$/i.test(f));
for (const f of pngs) {
  const chave = f.replace(/\.png$/i, ""), l = linhas.get(chave), d = dimsPng(path.join(ACERVO, f));
  if (!l) { erros.push(`${f}: não está no índice do acervo (só a versão aprovada mora ali)`); continue; }
  vistas.add(chave);
  if (!d) { erros.push(`${f}: PNG ilegível (IHDR não encontrado)`); continue; }
  if (d.w !== l.w || d.h !== l.h) erros.push(`${f}: tem ${d.w}×${d.h} px e o índice diz ${l.w}×${l.h}`);
  // o índice arredonda os cm; a comparação arredonda igual
  const cmW = Math.round((d.w / DPI) * 2.54), cmH = Math.round((d.h / DPI) * 2.54);
  if (cmW < l.cmW || cmH < l.cmH) erros.push(`${f}: a ${DPI} DPI imprime ${cmW} × ${cmH} cm e o índice promete ${l.cmW} × ${l.cmH}. Exporte da FONTE maior; ampliar não cria detalhe`);
}
for (const chave of linhas.keys()) if (!vistas.has(chave)) erros.push(`${chave}: está no índice e não tem arquivo`);
if (!pngs.length) erros.push("nenhum PNG no acervo");

if (erros.length) {
  console.error("LINT-EXPORT-300DPI FALHOU:\n" + erros.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
console.log(`lint-export-300dpi OK: ${pngs.length} artes do acervo batem com o índice e têm ${DPI} DPI no tamanho declarado`);
