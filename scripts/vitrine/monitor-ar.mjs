#!/usr/bin/env node
/**
 * Monitor do AR: o que o visitante vê hoje nos três endereços.
 *
 * Nasceu no teste de 20/10/2026: com a loja fechada, o parity-variantes
 * conferia 0 produtos e o monitor diário ficava verde sem vigiar nada,
 * enquanto a loja mostrava "Produto de exemplo" com desconto falso e as
 * coleções vazias da vitrine seguiam no ar. Este portão confere o que importa
 * em qualquer estado da loja:
 *   1. landing e vitrine respondem 200;
 *   2. as páginas institucionais da vitrine respondem 200;
 *   3. com MODO_LOJA "fechada", /loja/c/* não tem coleção: só um
 *      redirecionamento sem índice para /loja/;
 *   4. com MODO_LOJA "exemplo" ou "aberta", /loja/c/* responde 200 (e, no
 *      exemplo, mostra a faixa "Loja em montagem").
 * A loja da Nuvemshop (loja.nimbuswear.com.br) saiu da conferência em
 * 14/12/2026: o domínio caiu em 13/11, quando a loja desceu para o Começo.
 *
 * Sai com código 1 se algo falhar. SKIP_REDE=1 pula (CI sem rede).
 */
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

if (process.env.SKIP_REDE === "1") {
  console.log("monitor-ar: SKIP_REDE=1, pulando.");
  process.exit(0);
}

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const gerador = readFileSync(join(RAIZ, "scripts/vitrine/build-paginas.mjs"), "utf8");
// O estado mora em MODO_LOJA ("fechada" | "exemplo" | "aberta") desde 26/11/2026.
const modo = (gerador.match(/const MODO_LOJA = "(\w+)"/) || [])[1];
if (!modo) throw new Error("monitor-ar: não achei MODO_LOJA em build-paginas.mjs");
const fechada = modo === "fechada";

const UA = { "user-agent": "Mozilla/5.0 (compatible; NimbusMonitor/1.0)" };
const pega = async (url) => {
  try {
    const r = await fetch(url, { headers: UA, redirect: "follow" });
    return { status: r.status, corpo: await r.text() };
  } catch (e) {
    return { status: 0, corpo: "", erro: String(e.message || e) };
  }
};

const falhas = [];
const ok = [];

for (const url of [
  "https://nimbuswear.com.br/",
  "https://nimbuswear.com.br/loja/",
  "https://nimbuswear.com.br/loja/manifesto/",
  "https://nimbuswear.com.br/loja/impacto/",
  "https://nimbuswear.com.br/loja/envios/",
  "https://nimbuswear.com.br/loja/trocas/",
  "https://nimbuswear.com.br/loja/privacidade/",
  // loja.nimbuswear.com.br saiu em 13/11/2026: a Nuvemshop foi para o plano
  // Começo e o domínio próprio caiu. Volta como redirecionamento para /loja/
  // no passo 8 do plano da loja própria; aí entra uma conferência de redirect.
]) {
  const r = await pega(url);
  (r.status === 200 ? ok : falhas).push(`${r.status} ${url}${r.erro ? ` (${r.erro})` : ""}`);
}

if (fechada) {
  for (const c of ["street", "reliquia", "nuvem"]) {
    const url = `https://nimbuswear.com.br/loja/c/${c}/`;
    const r = await pega(url);
    const redireciona = r.status === 200 && /noindex/.test(r.corpo) && /url=\/loja\//.test(r.corpo);
    if (redireciona) ok.push(`${url} redireciona para /loja/ (fechada, como deve)`);
    else if (r.status === 200) falhas.push(`${url}: coleção no ar com a vitrine fechada`);
    else falhas.push(`${r.status} ${url}: o menu da loja aponta para cá e dá erro`);
  }
} else {
  // Loja na tela (exemplo ou aberta): as coleções têm que estar no ar.
  for (const c of ["street", "reliquia", "nuvem"]) {
    const url = `https://nimbuswear.com.br/loja/c/${c}/`;
    const r = await pega(url);
    if (r.status !== 200) falhas.push(`${r.status} ${url}: coleção fora do ar${r.erro ? ` (${r.erro})` : ""}`);
    else if (modo === "exemplo" && !/Loja em montagem/.test(r.corpo)) falhas.push(`${url}: sem a faixa "Loja em montagem" com produtos de exemplo`);
    else ok.push(`${url} no ar (modo ${modo})`);
  }
}

console.log(`monitor-ar: ${ok.length} conferências ok, ${falhas.length} falha(s). Loja no modo ${modo}.`);
for (const f of falhas) console.log(`  FALHA  ${f}`);
process.exit(falhas.length ? 1 : 0);
