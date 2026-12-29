---
status: vigente
atualizado: 2026-12-24
---

# Os três repositórios

```
nimbus/          PÚBLICO   github.com/Movits/nimbus
nimbus-assets/   PRIVADO   github.com/Movits/nimbus-assets
nimbus-brain/    PRIVADO   github.com/Movits/nimbus-brain
```

**Na máquina do dono o brain NÃO é um clone irmão**: é o vault Obsidian
aninhado em `C:\Users\rober\Nimbus\Nimbus brain` (nome com espaço, gitignorado
do repo público), e `C:\Users\rober\nimbus-brain` é uma **junction** criada em
03/08 apontando para ele, para os scripts que esperam repos lado a lado.
⚠️ **Nunca apague a junction com `Remove-Item -Recurse`**: no PowerShell 5.1
isso pode apagar o conteúdo do vault. Para tirar a junction, `cmd /c rmdir
C:\Users\rober\nimbus-brain`. Não clone por cima dela. Correção de 26/10/2026:
o aviso antigo dizia que `git clean -fdx` no público apagaria o vault; não
apaga, porque o git se recusa a mexer em repositório aninhado sem um segundo
`-f` ([git-clean](https://git-scm.com/docs/git-clean), opção `--force`). E
`git clean` está bloqueado nas permissões do projeto (`.claude/settings.json`).

Numa máquina nova, clone os três **lado a lado**. Os scripts procuram os assets
em `../nimbus-assets` ou no caminho da variável `NIMBUS_ASSETS`, e o
`npm run docs:links` varre os três.

> [!info] Atualizado em 2026-08-03: o `nimbus-brain` passou a ser citado aqui.
> Ele existe desde julho, mas esta página só falava de dois repositórios, então
> uma sessão nova que seguisse o roteiro de leitura não descobria que o segundo
> cérebro do negócio existe.

## O que fica em cada um

**Público** — código, documentação, medições, auditorias, receitas de composição
(`*.receita.json`) e vereditos do gate (`qa-*.json`). Tudo que é texto e permite
reproduzir.

**`nimbus-brain`** — o segundo cérebro do **negócio**, não do código: wiki em
markdown com calendário comercial e devocional, personas, precificação,
concorrentes, decisões arquivadas e a pasta `financeiro/` com o dossiê do MEI.
Ele tem schema próprio e obrigatório no `CLAUDE.md` da raiz dele; leia antes de
escrever qualquer coisa lá. A divisão de trabalho é simples: **como se faz** mora
no `nimbus/docs/`, **por que se faz e quando** mora no brain.

**Privado** — o que é imagem e é a propriedade da marca:

| Caminho | O que é |
|---|---|
| `designs/acervo/**` | as 51 estampas do acervo (índice em `designs/LEIA-ME.md`), que o portão de 300 DPI confere |
| `designs/referencias/**` | as gravuras de origem da RELÍQUIA e o tratamento do dono |
| `designs/prontos/**` | o que resta das artes do catálogo YouDraw antigo; não usar em peça nova |
| `casting/`, `marketing/`, `amostras/` | fotos com modelo, campanhas e vídeos das amostras |
| `nuvemshop/tema-baires/` | o tema licenciado da loja, que nunca vai ao público |
| `documentos/` | o pedido de marca no INPI |

Saíram do disco e voltam só pelo histórico do git privado: `designs/originais/` (boa parte está em
`designs/_historico/catalogo-youdraw/originais/`), os blanks de `producao-capas/` (28/07) e os
49 mockups planos de `catalog/references/` (12/08).

## A chave da API

**Não está em repositório nenhum, e não deve estar.** `.env.example` lista as
variáveis; a chave real se cola na sessão. A chave usada até 26/07 rodou em
dezenas de sessões de agente — gere uma nova antes de continuar.

## Por que não Google Drive

Decisão do dono, 26/07. O conector do Drive entrega arquivo passando pelo
contexto da conversa, o que inviabiliza arte de 30 MB. E duas fontes
sincronizadas é exatamente como nasceram os dois CSV rivais de medidas que
sequestraram uma auditoria inteira.
