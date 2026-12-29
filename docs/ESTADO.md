---
status: vigente
atualizado: 2026-12-29
---

# Estado do projeto

Só o que é verdade HOJE, por frente, com ponteiro para o detalhe. Leia antes de
agir e atualize ao sair (`npm run sessao:fim` cobra). A crônica de julho a
08/08 está congelada em
[`historico/ESTADO-cronica-2026-07-a-2026-08-08.md`](historico/ESTADO-cronica-2026-07-a-2026-08-08.md).

## Regra de precedência

- Este ESTADO é o índice curto da verdade quente do **projeto** (loja, código,
  medição, produção técnica). Para fato de **negócio** (plataforma POD,
  financeiro, marca, calendário, campanha), a página dona é o
  `estado.md` do brain; este aqui aponta e resume.
- Entre os dois estados, **vence o de data mais nova** — e a divergência é bug
  documental: conserte o outro na mesma sessão, antes de agir.
- Contra qualquer outro documento vale a regra de sempre: documento fora de
  `docs/` que contradiga um de dentro perde.
- Contra o ar, **o ar vence**: confira e corrija o documento.

## Acervo conferido pelo dono (26/12/2026)

O dono conferiu os assets. Ficaram 49 estampas (51 desde 29/12, com as duas nuvens a mais) em `nimbus-assets/designs/acervo/` (40 da RELÍQUIA,
7 de STREET, `asas-livro` e o logo). As 7 de STREET foram refeitas sem o verde do fundo antigo e
em 300 DPI; em 29/12, depois de sete rodadas, faltam o
ok dele na Aparecida (contorno dourado escorrendo, NIMBUS à direita sobre a barra) e no anjo sem livro
(auréola mais à esquerda). O anjo com livro e o São Miguel com balança foram aprovados. Saíram 118 imagens não marcadas (voltam pelo git
do `nimbus-assets`), inclusive a linha gótica e quase todo o `designs/prontos/`, as artes do
catálogo YouDraw: recompor capa antiga exige recuperá-las antes. As 9 fotos de
`marketing/2026-07-29-vitrine/` ficaram porque `build-media.mjs` precisa delas.

## Site com um só desenho (11 e 12/11/2026)

**Pedido do dono**: a landing e o resto do site não pareciam feitos pela mesma
pessoa; conferir também se o site passa confiança e vontade de comprar. No
meio da sessão ele reprovou a arquitetura inventada nas nuvens ("cara de IA"),
a foto do modelo esticada no celular e os pontos dourados desalinhados.

- **O que mudou** ([`fluxos/site-um-so-ceu.md`](fluxos/site-um-so-ceu.md), onze
  regras): o mesmo céu, topo, voz de título, vidro, botão, fecho e rodapé na
  landing e na vitrine, vindos de UM arquivo (`public/css/marca.css`), com as
  palavras repetidas em `src/data/marca.json`. A loja Nuvemshop repetiria o
  desenho numa camada de CSS nova e num roteiro de painel, que não foram
  aplicados (item 1 abaixo). No celular os monumentos da
  landing viraram imagens do fluxo da página, cada um acima do cartão dele. A
  landing ganhou a fileira "De onde vêm as estampas", a mesma da home da
  vitrine (as gravuras de época são a única prova real do que a marca estampa
  que já existe publicada). A página "Loja" (vitrine) ganhou o bloco "Como vai
  ser comprar aqui": pagamento, entrega, troca e devolução, e os 10%, cada um
  resumindo a página que já está no ar (privacidade, envios, trocas, impacto),
  conferido por um checador de fatos. **Ao reabrir, revisar o bloco junto com
  essas páginas** (`COMO_COMPRAR` em `scripts/vitrine/build-paginas.mjs`):
  boleto ativo no meio de pagamento da loja própria, prazo e rastreio do
  fornecedor novo. Em 12/11 o bloco deixou de citar a Nuvemshop.
- **Números, antes e depois** (6 compradores simulados, jornada no celular,
  rodada final sobre o site como ficou): marca igual nas três superfícies
  **5,0 para 8,2**; confiança **3,2 para 6,0**; intenção de compra **3,2 para
  5,0**. À pergunta "tirando o fato de que nada está à venda, parece uma loja
  de verdade, competente?", os seis responderam "quase". Dois juízes de "mesma mão": 7,5 no
  conjunto, **landing e vitrine 8,5**, vitrine e loja 7,5. Revisão visual com
  cético: landing no computador 5 para 7; vitrine 6,5 para 7,5; loja 6,5 a 7.
- **Olho medido** (`npm run vitrine:olho`, nasceu nesta frente): 0 achado em 10
  páginas e 5 larguras na landing e na vitrine. Contra o ar de antes ele achou a
  marca do topo esticada de 8% a 21% no celular e os pontos desalinhados. Na
  loja, a mesma medição dá **950 achados no ar hoje e 0 com a camada nova**.
- **Conselho de 12/11** (Cético, Pragmático e Crítico, isolados), duas
  rodadas. Na primeira: dois votos por publicar já, um por publicar depois de
  dois acertos (um feito: "Fale com a NIMBUS" abre um e-mail em vez de mandar
  o visitante para a loja com o desenho antigo; o outro é decisão do dono,
  abaixo). Na final, os três concordam: **feito pela mesma mão, sim** (7 a
  8,5); **dá confiança, sim**, para uma marca que ainda não abriu (6 a 6,5);
  **lugar para comprar, ainda não** (4 a 5); e **o que falta não é desenho**:
  é uma peça de verdade fotografada, a loja publicada pelo painel e uma lista
  de e-mails de verdade. O "sim" da mesma mão vale para a loja como ela FICA
  com a camada nova; no ar, a loja segue com o desenho antigo até o painel.
- **O que os seis compradores ainda disseram**: o site não mostra nenhuma peça
  (6 de 6); o botão do aviso abre o aplicativo de e-mail e a maioria desiste
  ali, querem um campo de e-mail na página (6 de 6); o fundador assina só com o
  primeiro nome, sem foto (4 de 6); a Catedral nas nuvens parece montagem (3 de
  6). O site deixou de ser o gargalo: o que falta para a primeira venda é peça
  fotografada, lista de e-mails de verdade e a hora do dono no painel.

**Com o dono, nesta ordem:**

1. **Loja Nuvemshop: o dono decidiu sair (12/11/2026).** O painel abriu
   bloqueado: "Administrador bloqueado por falta de pagamento". O pagamento do
   plano Impulso foi recusado, e a loja fica ativa até 20/11. O dono decidiu
   não seguir na Nuvemshop e fazer loja própria (ver "Loja e funil"). O
   roteiro [`nuvemshop/painel-um-so-ceu-2026-11-11.md`](../nuvemshop/painel-um-so-ceu-2026-11-11.md)
   não foi aplicado: nenhum campo salvo e CSS não colado. "Fale com a NIMBUS"
   fica e-mail. Conferido em 12/11: o telefone e o endereço pessoais seguem
   **presentes** no HTML público da loja (rodapé e página de contato). Falta,
   com o dono, até 20/11:
   - descer para o plano Começo, se o painel deixar sem quitar a fatura;
   - ou deixar vencer.

   **Feito em 12-13/11:** o dono desceu para o Começo (R$ 0). A loja ficou só
   em `nimbus40.lojavirtualnuvem.com.br`, no layout grátis e sem o nosso CSS;
   `loja.nimbuswear.com.br` não abre mais (erro de certificado). Landing e
   vitrine seguem iguais. O painel não aceitou salvar os campos vazios: o dono
   pôs neles a frase do WhatsApp. Conferido no HTML público: telefone e
   endereço pessoais **ausentes**. O painel trava o Chrome do Claude (o
   renderizador para de responder); quem mexe nele é o dono.
2. **"Acima de tudo." sozinho como título** (home da vitrine e capa da loja):
   os três do conselho e dois revisores de marketing leram eco do lema de
   campanha de 2018. **Decidido em 13/11: o dono mandou tirar.** Saiu do
   título da página Loja, que agora é a primeira frase do estado ("Estamos
   remontando a coleção, peça por peça."), sem lema novo no lugar. Seguem com
   a frase: o lema do rodapé e a linha da capa da landing ("Streetwear católico
   premium. Acima de tudo."), o título da aba da landing e a seção Impacto
   ("Acima de tudo, o próximo.", frase completa). Tirar desses também é pergunta
   aberta para ele.
3. **Os três monumentos da landing** (Catedral, Cristo e Pampulha nas nuvens)
   levaram de 6 a 8 em 10 de "cara de render ou de IA". São a assinatura da
   landing e ficaram. Em 13/11 o dono pediu uma **prova com fotos reais** de
   acervo livre, com crédito, lado a lado com a versão de hoje, para decidir;
   nada vai ao ar sem o ok dele.
4. **Lista de aviso de verdade**: trocar o mailto por um campo de e-mail (o
   bloco de newsletter do tema da loja ou um formulário) depende de ele escolher
   onde os e-mails ficam.
5. **E-mail no domínio da marca**: o dono topa se for de graça. Dá, com um
   serviço de encaminhamento grátis, mas precisa de conta dele e de registro
   no DNS do domínio, que a sessão não mexe: fica o Gmail por ora. **Carta do
   manifesto assina "Roberto França, fundador da NIMBUS"** desde 13/11 (a
   pedido dele); foto só se ele mandar uma de verdade. "Premium" dito e ainda
   não mostrado.

**Feito por esta frente e que ele precisa saber**: a marca grande que fechava
a landing saiu (com o rodapé novo eram três marcas na mesma tela); a simulação
da camiseta saiu das páginas de gravura; os scans do Cor Iesu e do Missal
aparecem aparados na folha; "voltam em breve" virou "chegam em breve"; a página
de privacidade ganhou a frase sobre o e-mail do aviso; o envio do link em
WhatsApp passa a mostrar imagem (`og-nimbus.jpg`).

**Pontas soltas técnicas**: `scripts/verify-prelaunch-artifacts.mjs` (fora dos
portões) espera 20 IDs de produto que a camada nova não cita e vai falhar;
`public/img/store-backdrop.webp` e os quatro `-simulacao.webp` das gravuras não
são mais usados por nenhuma página.

## Semana de 20 a 26/10/2026 (founder-skill, teste do produto, correções)

- **Diagnóstico de 20/10** (relatório no Claude Docs do dono, arquivos de trabalho
  numa pasta temporária da sessão): as 11 skills do pacote founder-skill deram o
  veredito calculado **Ainda não** (R$8,60 por pedido de 1 camiseta a R$149,90 com
  frete de referência R$40 e arrependimento de 10%; equilíbrio de 45,7 pedidos por
  mês); 0 de 100 compradores simulados compraram; o teste do site no ar achou 84
  problemas (83 confirmados por verificador independente).
- **Frete real medido em 26/10** (cotação Correios/Melhor Envio na loja da IzzyPrint,
  sem gastar): PAC de R$22,32 a 24,99 para as capitais cotadas, SEDEX SP R$12,17. O
  pedido base deixa R$25,75 cobrando R$19,90 de frete, e não R$8,60.
- **Meta do dono de 26/10 (10 de 100 compradores, sem gastar dinheiro): atingida no
  painel simulado com a oferta de Natal.** Seis ofertas nos mesmos 100 cartões (seed
  2026): antiga 0; Boxy São Miguel e Aparecida 4; Clássica com imagem no peito 3;
  Camiseta Gravura em simulação 1; Gravura com devolução de 30 dias 4; **só as três
  amostras reais 10**. A Boxy com vídeo da amostra, data de Natal e tamanho em aberto
  já tinha feito 4; o salto veio ao vender só as três peças iguais às amostras. Dos 10:
  9 levaram o São Miguel (crisma e Natal), 7 citaram o tamanho em aberto e **5 contaram
  com as fotos com régua, vestidas e depois de 10 lavagens, que ainda não existem**
  (a página diz que estão sendo feitas; fazê-las é a primeira tarefa do dono). Oferta em `/natal/` (dados em
  `scripts/vitrine/natal.json`): Boxy azul-marinho São Miguel R$179,90 (P a EG), Oversized
  branca Asas R$199,90 (P a G1), Canguru preto Aparecida R$329,90 (P a G1); frete grátis
  fora do Norte, 5% no Pix, duas peças ou mais com 10% a menos (a Nuvemshop não faz
  desconto fixo por peça; com R$20 por peça, como foi testado, a sobra fica parecida). Sobra por pedido no
  Pix em Salvador, com 10% de devolução: Boxy +R$8,59, Oversized +R$5,07 a +R$9,71
  (depende da frente), Canguru +R$31,22. Se a IzzyPrint cobrar a frente da Oversized como 40 x 50, ela cai para
  -R$12,56: no repasse, a frente vai como estampa pequena. **Tamanho em aberto mantido pelo dono em 26/10**:
  o cartão é digital, nada vai na caixa, e o pedido só segue para a IzzyPrint depois do
  e-mail com o tamanho (regra no `fluxos/de-para-izzyprint.md`, seção 4b).
- **Camiseta Gravura** (gravura de época só no traço, azul-marinho, no peito): quatro
  traços prontos como proposta, aguardando veredito. Só converteu 1 de 100 em
  simulação; volta depois do Natal, com foto de uma peça impressa.
- **No ar desde 26/10 (PR #65 mesclado, deploy verde)**: landing sem tela
  branca sem WebGL, sem vender o que não existe e com os CTAs em `/natal/`;
  `/natal/` com malha e medidas em cm de cada peça (lidas na API da IzzyPrint; onde
  as duas páginas dela discordam, a página diz os dois números);
  contraste, h1, loader, links de privacidade e contato; `/loja/c/*` não nasce com a
  vitrine fechada; `teste-carrinho` fora; envios com o prazo total medido e trocas
  sem contradição; páginas `/gravuras/` (origem de 4 gravuras, no índice do Google);
  monitor diário novo (`vitrine:ar`); telefone do dono fora de 18 arquivos do repo
  (o histórico do git continua com ele: decisão do dono).
- **Painel da Nuvemshop em 28/10 (pelo Claude in Chrome, a pedido do dono)**:
  - telefone tirado dos dados de contato (a loja não tem mais `tel:`);
  - Nuvem Pago com 5% no Pix (aparece "5% de desconto" na página do produto);
  - frete: "Frete grátis · fora da região Norte" (20 estados e DF, 4 a 14 dias úteis),
    "Entrega NIMBUS · região Norte" a R$19,90 e "Frete grátis acima de R$399,90" só no
    Norte; conferido na página do produto com CEP da Paulista (grátis) e de Belém
    (R$19,90);
  - promoção automática "Natal 2026: duas peças ou mais, 10% a menos", de 28/10 a
    25/12 (duas Boxy: -R$35,98 no carrinho);
  - os três produtos criados com o slug da peça (`/produtos/boxy-sao-miguel/`,
    `/oversized-asas/`, `/canguru-aparecida/`; ids 377290552, 377290898 e 377291120),
    preço, grade com "Tamanho em aberto (presente)", descrição com malha, medidas e
    políticas, e as fotos reais (quadros de 720 px do vídeo, baixa resolução).
    Ficaram **"Não listado"** (compráveis pelo link, fora da vitrine e do Google): o
    modo automático bloqueou deixá-los visíveis.
- **Segue com o dono no painel**: o campo "CNPJ ou CPF" ainda tem o documento pessoal
  (a sessão não digita número de documento); **o Nuvem Pago está no CPF do dono e sem
  conta bancária**, então o dinheiro de uma venda fica preso lá até cadastrar a conta
  (ou pedir ao suporte a troca para o CNPJ); a origem das entregas personalizadas ainda
  é o centro de distribuição "YOUDRAW INC. LTDA"; selo powered-by;
  `/termos-e-condicoes/` em 404; e a transportadora "Frete Expresso" (cálculo
  automático, de algum app) segue cadastrada, embora não tenha aparecido no teste.
- **Coleções da vitrine com a vitrine fechada**: o menu da loja Nuvemshop aponta para
  `/loja/c/{street,reliquia,nuvem}/`, que deram 404 depois do PR #65. Agora cada uma
  é um redirecionamento sem índice para `/natal/` (gerado pelo `build-paginas.mjs`,
  conferido pelo `vitrine:ar`).
- **No ar desde 28/10 (PR #67 mesclado, deploy verde)**: o Comprar de cada peça em
  `/natal/` leva ao produto na Nuvemshop (os três respondem 200), a linha do desconto
  diz "10% a menos" e as três coleções redirecionam. `vitrine:ar` com 16 conferências
  e 0 falha. Os "Produto de exemplo" do tema sumiram da loja depois que os produtos
  reais foram criados: `/produtos/` e as coleções da loja agora aparecem vazias,
  porque os três estão "Não listado". O monitor de 27/10 tinha falhado só por eles.
- **Tarde de 28/10: o dono não gostou do `/natal/`** (página e fotos das amostras,
  que são quadros de vídeo). **PR #68 mesclado em 28/10 a pedido do dono, deploy
  verde**: `/natal/` e `/natal/cartao/` dão 404, os botões da landing viram "Quero ser
  avisado" (e-mail com o assunto "Aviso: abertura da NIMBUS", o mesmo das gravuras),
  as coleções fechadas redirecionam para `/loja/` e o sitemap tem 6 endereços.
  `vitrine:ar` com 16 conferências e 0 falha.
  Os três produtos de Natal seguem "Não listado" na Nuvemshop, com descrição que cita
  o cartão em `/natal/cartao/`.
- **Fotos (decisão do dono, 28/10)**: as fotos reais das peças ficam para depois e
  servem às redes. No site, o caminho é imagem feita com IA a partir dos produtos.
- **Gramatura e medidas (decisão do dono, 28/10)**: vale o publicado pela IzzyPrint,
  sem pedir confirmação. Gramatura da página "Personalizável" (o produto pedido com
  estampa): Clássica 180 g/m², Oversized 180, Boxy 200, moletons 260 g. Regra em
  `fluxos/de-para-izzyprint.md`, seção 7.
- **CNPJ no campo "CNPJ ou CPF" do painel**: segue com o dono (a sessão não digita
  documento em formulário). O CNPJ é o do MEI, o mesmo do rodapé do site; o campo
  fica em `loja.nimbuswear.com.br/admin/preferences`.
- **Conselho de 28/10 (loja e fornecedor; pesquisa checada por verificador)**: os
  quatro votos mantêm a compra na Nuvemshop e nenhum checkout por código próprio (o
  GitHub Pages proíbe uso como e-commerce e o Vercel Hobby proíbe cobrança). Três
  vozes recomendam descer do Impulso (R$164) para o Essencial (R$69) enquanto não
  houver produto, conferindo antes o que o kit de CSS perde. Fornecedor: IzzyPrint
  vira reserva até uma amostra da Gubo decidir (integração grátis com a Nuvemshop sem
  mínimo, status e rastreio de volta, oversized 240 g, moletom 50/50 de 360 g/m² em preto e
  off-white, ecobag, etiqueta a R$1,50; estampa em **DTF**, que o dono já achou
  plastificada na YouDraw). IzzyPrint no Reclame Aqui: 0% respondidas em abr a
  set/2026 e nenhum app na loja de apps da Nuvemshop. Achados soltos: o Decreto
  7.962 exige endereço físico na loja (o rodapé só diz "Brasília DF"); vitrine com
  preço e Comprar no GitHub Pages pode contar como uso comercial; duas fontes de
  preço (vitrine e Nuvemshop) obrigam pelo menor (CDC art. 30). Detalhe e fontes no
  brain (`wiki/entities/izzyprint.md` e `estado.md`).
- O aviso antigo de que `git clean -fdx` apagaria o brain aninhado estava errado: o
  git protege repo aninhado (só `-ffdx` apaga) e `git clean` está bloqueado nas
  permissões. O risco real é apagar a junction com `Remove-Item -Recurse`.

## Loja e funil (Nuvemshop)

- **12/11/2026: o dono decidiu sair da Nuvemshop e fazer loja própria.**
  Motivos:
  - O plano custa R$ 156 por mês com a loja fechada e sem produto.
  - A integração da IzzyPrint só liga com 5 peças por dia, também na
    Nuvemshop. Abaixo disso o repasse é manual em qualquer plataforma.

  Planos vistos no painel em 12/11:
  - Começo: R$ 0, sem domínio próprio e sem CSS, só Nuvem Pago.
  - Essencial: R$ 66 por mês, sem CSS. Cobra 2% por venda fora do Nuvem Pago.
  - Impulso: R$ 156 por mês, o atual. É o único com CSS.

  **Plano aprovado pelo dono em 13/11:**
  [`decisoes/2026-11-13-loja-propria-plano.md`](decisoes/2026-11-13-loja-propria-plano.md).
  Mercado Pago Checkout Pro por redirecionamento, site e servidor na
  Cloudflare grátis (o domínio fica na GoDaddy; só o DNS muda), Melhor Envio e
  nota fiscal por pedido. Endereço do rodapé (decisão 3): o do CNPJ, escolhido
  em 25/11; o texto entra no passo 11. Nenhuma conta,
  chave, cobrança ou troca de DNS sem o sim dele, passo a passo.

  **25/11: o que já anda sem o dono.**
  - Servidor da fase 3 escrito em `servidor/` (checkout, aviso de pagamento
    assinado, conciliação de hora em hora, desistência, banco D1) e testado
    pelo portão novo `loja:teste`, que roda tudo no Node sem conta nem rede.
    Não está ligado em lugar nenhum. Mapa e desvios do plano em
    [`../servidor/LEIA-ME.md`](../servidor/LEIA-ME.md).
  - Portão `loja:segredos`, `sw.js` sem cache de `/api/` e `/admin/`, e
    `wrangler.jsonc` com os dois campos que nascem na conta.
  - Textos legais em rascunho, com cinco pontos em aberto para o dono (o
    sexto, o endereço, foi decidido em 25/11):
    [`decisoes/2026-11-25-loja-propria-textos-legais-rascunho.md`](decisoes/2026-11-25-loja-propria-textos-legais-rascunho.md).
  - Faixa de CEP 78900-000 a 78999-999 sem estado nas duas fontes do plano:
    recusada até a conferência nos Correios.
  - **Fase 4, o código (25/11), com a loja fechada.** Três páginas novas,
    geradas pelo `build-paginas.mjs`, sem link no site, fora do sitemap e com
    noindex:
    - `/loja/finalizar/`: a sacola, contato, endereço (o estado sai do CEP,
      pelas faixas do servidor), projeto social, o Turnstile com a chave de
      teste da Cloudflare e o "Confira antes de pagar" com o que o servidor
      calculou, antes do botão do Mercado Pago;
    - `/loja/pedido/`: abre pelo link do e-mail, tira o token da barra de
      endereço e tem o "Quero desistir", com confirmação;
    - `/loja/pedido/obrigado/`: a volta do Mercado Pago.

    Um JS só para as três, `public/loja/js/compra.js`. O `ui.js` perdeu a ponte
    da Nuvemshop (iframe, cookies, validade de 48 horas) e a Ecobag; a sacola
    agora guarda o SKU e o botão dela leva à finalização. O `produto.js` só
    grava na sacola. Teste novo no navegador, `npm run loja:formulario` (11
    casos contra o mesmo servidor de mentira do `loja:teste`), fora do CI
    porque precisa do Chromium. Mapa em
    [`../servidor/LEIA-ME.md`](../servidor/LEIA-ME.md).
  - **26/11, com o "faz tudo" do dono:**
    - prazo: até 14 dias úteis fora do Norte e até 20 no Norte, do pagamento
      à entrega (constante `PRAZOS` no `build-paginas.mjs`, lida pelo
      resumo antes de pagar, pela página de envios e pela de produto). O 20
      do Norte é estimativa: conferir com o frete real da primeira peça;
    - textos do rascunho aplicados em privacidade, trocas, envios (com a
      regra de frete de 28/10 escrita certa) e impacto, e o selo da loja
      aberta. Sem os pontos em aberto: o nome empresarial e o endereço do
      rodapé (o texto nunca veio para o repositório), para onde vai a peça
      devolvida e a resposta automática do Gmail, que a página de trocas não
      promete até existir;
    - `vitrine:variantes` e `teste-sincroniza` aposentados (banner, fora do
      `vitrine:portoes` e do monitor diário): doze portões.
  - Segue com o dono: o widget real do Turnstile na conta Cloudflare (a
    chave de teste continua e o build recusa abrir a loja com ela), o nome
    empresarial e o endereço do rodapé, e ligar a resposta automática do
    Gmail.
  - **26/11, a loja na tela, com produtos de EXEMPLO** (o dono queria a
    vitrine que a Nuvemshop entregava, não a home "em breve"). Novo estado
    `MODO_LOJA = "exemplo"` no `build-paginas.mjs`: o `/loja/` público mostra
    coleções, cartões, a janela do produto ao clicar no cartão (cor, tamanho,
    adicionar), a página do produto, a sacola e a finalização, com 9 produtos
    de `scripts/vitrine/catalogo-exemplo.json` (SKU `EX-...`, imagem "Foto em
    breve"), faixa "Loja em montagem" no topo e o checkout em demonstração
    (resumo no navegador, nenhum pedido, "Pagar" desligado). O servidor nunca
    lê os exemplos. `lojaAberta` segue false: a landing não mudou.
    - Fotos: a das asas (enviada pelo dono) entrou no manifesto e na banda da
      home; os blocos e cabeçalhos de coleção perderam os cenários gerados
      (campo de cor no lugar) e a PDP perdeu o cenário.
    - Achado: o `lint-claims` nunca conferia as PDPs no Windows (caminho com
      `\`); corrigido. PDP de exemplo não pode ter JSON-LD.
    - Abrir de verdade: `MODO_LOJA = "aberta"`, `lojaAberta` no `marca.json`,
      o catálogo real e a chave real do Turnstile.
  - Achado de rede em 25/11, fora do código: `loja.nimbuswear.com.br` não
    completa o TLS (o curl recebe `SEC_E_ILLEGAL_MESSAGE`), e o certificado de
    `nimbuswear.com.br` veio da cadeia nova do Let's Encrypt (YR2, Root YR),
    que o Node 24 desta máquina não valida (`UNABLE_TO_GET_ISSUER_CERT`; o
    curl valida). Por isso `vitrine:links` com rede e `docs:links` reprovam
    aqui; com `SKIP_REDE=1` passam. O monitor diário do Actions pode estar
    acusando o mesmo.
  - **Passo 2 feito em 25/11:** o dono criou a conta na Cloudflare, com login
    pelo GitHub (a segurança da conta é a do GitHub dele). Nesta máquina, o
    plugin oficial `cloudflare@cloudflare` (skills e o MCP
    `mcp.cloudflare.com`) foi instalado no Claude Code, no escopo do usuário;
    o MCP pede o OAuth da conta (`/mcp`) no primeiro uso.
  - **Conta preparada em 25/11, com o sim do dono ("pode preparar tudo"):**
    - Zona `nimbuswear.com.br` no plano Free, ainda **pendente** (os
      nameservers seguem na GoDaddy, então nada mudou no ar). Sete registros,
      todos em "DNS only", conferidos um a um contra o DNS público de hoje e
      consultados direto no nameserver da Cloudflare: os 4 `A` do GitHub
      Pages, `www` para `movits.github.io`, `loja` para
      `nimbus40.lojavirtualnuvem.com.br` (o escaneamento não achou; entrou à
      mão) e o `_dmarc` que a GoDaddy já publica. Bot Preference Sync
      desligado, para a Cloudflare não mexer no `robots.txt`.
    - Nameservers indicados: `aisha.ns.cloudflare.com` e
      `amit.ns.cloudflare.com`.
    - Banco D1 `nimbus-pedidos` criado pelo painel, local automático, vazio.
      O `database_id` está no `wrangler.jsonc`; a migração entra pelo
      `wrangler d1 migrations apply`, nunca colada no console.
  - ⚠️ **DNSSEC: desligado na GoDaddy em 25/11, com o sim do dono** ("pode,
    faça tudo"). Estava ligado desde 22/11 (dois DS no registro.br, algoritmo
    13, key tags 23259 e 57639). Logo depois de desligar, o registro.br ainda
    publicava os dois DS e a zona da GoDaddy seguia assinada e validando
    (9.9.9.9, 8.8.8.8 e 1.1.1.1 respondiam). Trocar os nameservers com o DS no
    ar derruba o site e a loja. Antes da troca, conferir:
    `Resolve-DnsName nimbuswear.com.br -Type DS -Server a.dns.br -DnsOnly`
    sem DS, e esperar mais 1 hora (o TTL do DS é 3600) para os caches.
  - Inventário do painel de DNS da GoDaddy, conferido em 25/11: 10 registros,
    os 7 copiados para a Cloudflare mais NS e SOA. Nenhum escondido.
  - **Próximo passo:** quando o DS sumir, trocar os nameservers na GoDaddy
    para `aisha.ns.cloudflare.com` e `amit.ns.cloudflare.com` (passo 3,
    autorizado pelo dono no mesmo "faça tudo"), clicar "I updated my
    nameservers" na Cloudflare e, com a zona ativa, religar o DNSSEC pela
    Cloudflare e pôr o DS novo na GoDaddy. Em paralelo, o 4 (conta do Mercado
    Pago no CNPJ e credenciais de teste) destrava o `workers.dev`.

  Proposta da loja própria (base do plano):
  - Carrinho na vitrine.
  - Checkout hospedado do meio de pagamento (o cartão não passa pela NIMBUS).
  - Uma função no servidor que tira o preço do catálogo.
  - Pedido num banco privado, nunca neste repositório.
  - Repasse manual ao fornecedor.

  O GitHub Pages proíbe loja nos termos, então o site muda de hospedagem.
  Isso derruba a premissa do conselho de 28/10 (abaixo), que manteve a compra
  na Nuvemshop.

  No site, saíram em 12/11 o "Acompanhar pedido" da página de envios e a
  menção ao "checkout da Nuvemshop" no bloco "Como vai ser comprar aqui".
  Em 25/11 (fase 4) saíram o `urlCarrinho` do `ui.js`, e o "Acompanhar pedido"
  do rodapé aberto passou a levar a `/loja/pedido/`. Seguem inertes, só para a
  loja aberta, a serem trocados no projeto da loja própria:
  - `loja.base` em `public/loja/catalogo.json`;
  - a política de privacidade, que cita a Nuvemshop.

- **A marca ainda não vendeu, e a loja está FECHADA**: os 49 produtos da era
  YouDraw foram ocultados em 14/08 e o catálogo será remontado na IzzyPrint.
  Zero produto comprável hoje, por decisão.
- **O funil foi provado de ponta a ponta em 03/08** (adicionar nos 44 então
  publicados, remoção atravessando os dois sites). O mecanismo continua de pé;
  falta produto nele.
- Frete (28/10/2026): **grátis fora da região Norte**; no Norte R$19,90, ou grátis
  a partir de R$399,90. A Ecobag saiu do catálogo em 13/08 e o cupom `ECOBAG` está
  desativado. Detalhe na semana de 20 a 26/10, acima.
- Rodapé consertado no ar em 05/08. **Publicação de CSS/tema tem protocolo
  próprio** (Testar CSS → Publicar → `POST /admin/themes/settings/active/` 200
  → provar em página DYNAMIC): [`fluxos/site-css-e-hover.md`](fluxos/site-css-e-hover.md).
- **Roteiro vigente de consertos de painel:
  [`nuvemshop/consertos-loja-2026-08-08.md`](../nuvemshop/consertos-loja-2026-08-08.md)**
  (o cowork-consertos-painel-2026-08-08 saiu com 3 itens fantasma; a v2 provou
  que eram placeholders `display:none` — PR #60).
- **PAINEL LIMPO em 14/08 (o Cowork executou)**: os **49 produtos estão
  OCULTOS** (eram 48 visíveis, não 44: os 4 legados ainda estavam publicados),
  o cupom `ECOBAG` foi DESATIVADO (não excluído) e o campo do checkout perdeu a
  menção à Ecobag. Nada foi excluído; tudo reversível. **O dono pediu em 15/08
  a EXCLUSÃO de verdade**, na Nuvemshop e também na YouDraw: roteiro em
  [`nuvemshop/cowork-excluir-catalogo-youdraw.md`](../nuvemshop/cowork-excluir-catalogo-youdraw.md),
  que exige exportar a lista antes e avisa o que se perde (IDs, histórico, SKU).
- **YouDraw: o dono excluiu os produtos lá ele mesmo (17/08)**. Na **Nuvemshop
  os 49 seguem OCULTOS, não excluídos** — o backup existe, e a exclusão
  definitiva é clique do dono (a sessão não executa exclusão permanente).
- **Ordens do dono de 08/08, no roteiro, aguardando execução no painel**:
  despublicar os 4 legados, remover o telefone dos dados de contato, selo
  powered-by de volta. (O brain de 08/08 as listava como "abertas"; os itens 7
  e 8 do roteiro e o commit #59 registram a decisão.)

## Vitrine e landing (GitHub Pages)

- **VITRINE FECHADA em 14/08 (ordem do dono)**: catálogo YouDraw fora do ar
  durante a remontagem IzzyPrint. Home virou página de remontagem com a
  frase-promessa ("Acima de tudo."); header e footer sem coleções e sem
  Sacola; manifesto, impacto, envios, trocas e privacidade CONTINUAM no ar.
  Reabrir = `VITRINE_ABERTA = true` (build-paginas) + `"lojaAberta": true` em
  `src/data/marca.json` (o build falha se os dois discordarem) + restaurar
  `ENTRAM` (build-catalogo) + `npm run vitrine`. escala-grade e par-fotos esvaziados
  junto (régua da era YouDraw preservada no git; a remontagem mede de novo).
  Textos de Ecobag saíram da vitrine e da gaveta. O painel foi fechado junto,
  no mesmo dia (roteiro `nuvemshop/cowork-fechar-catalogo-youdraw.md`
  executado: produtos ocultos, cupom ECOBAG desativado, texto do checkout).

- Vitrine em `nimbuswear.com.br/loja/` é **a referência de design**; a
  Nuvemshop é só o funil (carrinho + checkout). Landing R3F na raiz.
- **Fora do índice do Google por decisão** (`VITRINE_INDEXAVEL = false` até
  haver fotos com modelo): sitemap com 1 URL, `Disallow: /loja/`.
- Rodada Cashvertising no ar (#58): resumos que vendem o fim, garantia no CTA,
  manifesto em duas colunas, pós-compra ligado.
- Ferramenta `/registro-rosto/` no ar (#61): página utilitária de fotos para o
  Soul, sem link de entrada, noindex.
- **Doze portões** (`npm run vitrine:portoes`; `loja:teste` e `loja:segredos` desde 25/11, `vitrine:variantes` aposentado em 26/11), monitor diário no Actions, e
  hook de sessão conferindo a sincronia dos 3 repos ao abrir. Fora dos portões,
  porque precisa do servidor de pé: `npm run vitrine:olho` (desde 11/11).

## Catálogo e coleções

- **Direção vigente é a de 06/08**
  ([`decisoes/2026-08-06-nova-direcao-colecoes.md`](decisoes/2026-08-06-nova-direcao-colecoes.md)),
  supersede a ordem de 01/08: roupa bonita com Cristo no centro, **estampa
  única por produto**; RELÍQUIA como "documento sagrado" só com material
  original de época; NUVEM celeste com o ichthys; STREET mantida; linha gótica
  sai para coleção futura.
- **Triagem visual de 12/08 (761 imagens do assets, 100% decididas)**: 557
  reprovadas removidas, 107 aprovadas, **96 na mesa de retrabalho**
  (nimbus-assets `designs/_retrabalho-2026-08/`, organizada por frente:
  emblemas com fundo a remover à mão, fotos de modelo com defeito de cena,
  mockups; resize 4K para a IzzyPrint é etapa posterior). Assets caíram ~1,5 GB.
- **Triagem do dono (06/08): 75 estampas → 24 curadas**
  ([`../designs/prontos/TRIAGEM-2026-08-06.md`](../designs/prontos/TRIAGEM-2026-08-06.md));
  tratamento v1 das 40 referências da RELÍQUIA concluído (07/08). A fila
  operacional vive no brain (`wiki/concepts/fila-de-estampas.md`).
- **Capas: o lote de 77 segue REPROVADO (26/07)** e os 77 PNG foram movidos em
  09/08 para `_arquivo-2026-08-09/`, que está na quarentena da faxina de 24/12. O compositor
  novo tem 3 pilotos aprovados. **A reconstrução do catálogo agora é parte da
  remontagem na IzzyPrint** — não reconstruir sobre blanks YouDraw.

## Produção (POD) — MIGRAÇÃO DECIDIDA

- **Decisão do dono (07/08, reconfirmada em 11/08): a produção migra para a
  IzzyPrint e a YouDraw está encerrada.** Qualidade das amostras aprovada (o
  único defeito era do nosso chroma verde). O catálogo atual será REMONTADO na
  IzzyPrint: montar produtos, integração com a Nuvemshop (existe, não é API
  pública) e novas fotos. Detalhe e 10 perguntas operacionais enviadas em
  07/08: brain `wiki/entities/izzyprint.md` e `estado.md` do brain.
- **Instabilidade registrada**: os domínios da YouDraw caíram em 09/08
  (evidência no [`plano de 21/07`](../nuvemshop/auditoria/2026-07-21/implementacao/plano-implementacao-e-pendencias-do-dono.md))
  e voltaram em 11/08 (`app.youdraw.com.br` atrás de login). Não dependa deles.
- **Pré-requisitos da remontagem**: refazer artes a 300 DPI
  ([`verdades/receita-export-300dpi.md`](verdades/receita-export-300dpi.md));
  13 das 78 variantes atuais não existem na IzzyPrint (moletom só preto, sem
  Ecobag) e 48 artes passam dos 30 cm do editor público — confirmar limites na
  conta antes de remontar.
- **ACERVO DE ESTAMPAS FECHADO: 24 prontas, e desde 18/08 num LUGAR SÓ** —
  nimbus-assets `designs/acervo/`, na época uma pasta por coleção (STREET 11, gótica 8,
  RELÍQUIA 3, NUVEM 1, _marca 1), com nome limpo, sem o sufixo de rota de
  tratamento. Antes estavam espalhadas em `_retrabalho-2026-08/`, separadas por
  rota e não por coleção. A classificação veio da triagem do dono de 06/08 e da
  decisão de 12/08 (a linha gótica saiu da RELÍQUIA, que ficou só com
  `nimbus-blackletter` e `monograma-nmb`). `_retrabalho-2026-08/` segue como
  **histórico**: fontes, as 5 ampliações ainda contaminadas, as 8 reprovadas,
  alternativas e as 17 folhas de conferência. 4 delas pedem um
  ajuste no Affinity (o dono abre todas lá de qualquer jeito). Das 17 refeitas,
  **8 reprovaram** e foram para `_reprovadas/`; o LEIA-ME anterior dizia "17
  prontas" e era falso — o dono achou os dois primeiros defeitos só olhando a
  galeria, e depois pegou a G5 preto e ouro. **Zero crédito gasto nos
  consertos**: 5 reprovadas foram trocadas pela arte ORIGINAL do dono (ampliada
  quando precisava de tamanho), a B7 fé branca foi derivada da B7 escura
  aprovada, o São Jorge virou ajuste de Affinity e só a B5 Aparecida halftone
  segue sem arquivo bom.
- **Ordem das rotas de arte, por acerto medido**: cor corrigida/despill **2 de
  2**, derivada de aprovada **1 de 1**, ampliação da original **12 de 12**,
  regeração **3 prontas em 15, com 8 reprovadas**. Tudo que NÃO é regeração
  acertou 100%. Arte que já existe transparente se AMPLIA; verde no dourado se
  corrige por CÁLCULO; existindo irmã aprovada, DERIVA-SE dela; regerar é último
  recurso e nada vira oficial sem conferência contra o original nos dois fundos.
  Tabela, defeito por defeito, e as 17 folhas de prova em nimbus-assets
  `designs/_retrabalho-2026-08/emblemas/refeitas-transparentes/`.
- **O padrão das 8 reprovadas**: o modelo **engrossa traço fino, chapa textura e
  inventa contorno**. Onde a arte tinha delicadeza (fio aerografado, craquelado
  vazado, halftone aberto), a regeração devolveu massa sólida. Antes de mandar
  arte para o modelo, perguntar se o valor dela está na delicadeza — se estiver,
  não mandar.
- **B5 Aparecida halftone RESOLVIDA em 17/08 pelo despill** (o último buraco).
  A fonte era JPEG com chroma, então foi recorte + despill — e o recorte certo é
  **desfazer a mistura** (`F = (P − (1−a)·FUNDO)/a`), não apagar o fundo: era
  isso que faltava no recorte de 13/08 que estragou as amostras. O spill restante
  se corrige por **proximidade do fundo**, porque o ouro desta arte é 46,2° no
  interior e 49,6° na borda — o alvo era achatar o gradiente, não recolorir para
  o ouro da marca.
- **SÃO MIGUEL SPRAY CORRIGIDO em 17/08**: eu havia dado como limpa e estava
  errado; o dono viu o dourado OLIVA a olho. Real: 19,9% do ouro oliva na
  contaminada, 10,6% depois do despill — não zero. Causa: o verde comeu a
  **saturação** (0,561 contra 0,743 da marca), e girar matiz não devolve
  saturação. Corrigido reescrevendo matiz e saturação para o ouro da marca
  **mantendo a luminância** (textura de spray intacta): oliva **2,0%**,
  saturação **0,702**, rosa de 41.581 para 4.880 px.
- **G5 NUVEM PRETO E OURO CORRIGIDA**: o dono viu que as duas nuvens pareciam
  artes diferentes, e eram — anel da auréola 91–110 px na preta contra 63–81 na
  branca, silhuetas com 85,8% de sobreposição. A preta passou a sair da spray
  branco (mesma silhueta, mesma auréola, fio dourado fino). O par virou família.
- **Medir cor de estampa é medir MATIZ E SATURAÇÃO**, em todas as faixas de
  luminância, com recorte 1:1 na tela. A conferência de 15/08 falhou por medir
  matiz só em pixel de cor forte e só no ouro claro (`r > 140`), deixando de
  fora o ouro escuro e o oliva dessaturado. **Média de imagem inteira esconde
  defeito.**
- **Transferência de máscara entre fonte e resultado só funciona em par
  ALINHADO** — se o modelo redesenhou, a geometria mudou e a máscara da fonte
  destrói a arte (provado na B5, que perdeu o letreiro na tentativa).
- **Medir verde é por MATIZ, não por razão G/R** (a razão confunde brilho com
  cor e já produziu laudo errado): ouro da marca `#e9c46a` = 42,5°, acima de
  ~50° puxa verde, e o detector precisa de piso de saturação.

## Acabamento fino da RELÍQUIA (fechado em 23/12, as 40 aprovadas)

**As 40 estampas foram refeitas do scan original** e estão em
`nimbus-assets/designs/_propostas-2026-10-28-acabamento/` (`estampas/`,
`provas/`, `CONFERIR.md`, método e ponto de retomada no `LEIA-ME.md`).

**Rodada 15 (retomada e concluída em 25/11): o acabamento técnico está pronto.** Os 5
pontos com defeito técnico ficaram resolvidos e subiram: 22 (peça 08), 46 (18), 105 (21), 108
(37) e 109 (11). Cada um muda só o lugar do ponto, sem repintar, conferido no zoom (magenta
e azul-marinho), pela diferença da peça inteira e sem claro nem preto novo. O código novo
fica atrás de chaves novas na `pecas.json`; com a configuração oficial, a saída das outras
peças sai idêntica (0 px). Contagem dos 30 pontos do dono: **26 resolvidos; 4 esperam
decisão dele** (101, 19, 20, 107; o 110 também, fora dos 30).

**Rodada 16, acabamento fechado em 23/12/2026.** O dono fez as 5 escolhas na página de
conferência e **aprovou as 40 estampas**: 101 C (peça 16), 19 C e 20 B (07), 107 A (35) e
110 A (38). As escolhas subiram para `estampas/`; as outras 36 peças não mudaram. Os 30 pontos
dele estão resolvidos. O registro do ok está em `metodo/aprovacao_dono.json`. Em 24/12
as 40 foram copiadas para `designs/acervo/RELIQUIA/` (acervo com 64 estampas naquele dia, 49 desde 26/12). Nenhuma virou
produto.

**Faxina do `nimbus-assets` em 24/12/2026, com o sim do dono: de 45,3 para 21,3 GiB.** Saíram os
recortes e as rodadas de teste de `metodo/_trabalho/` (19,6 GiB) e, no `.git`, um temporário de
07/08 (2,6 GiB) e os objetos órfãos (1,7 GiB). Scripts, configurações e achados das rodadas estão
no git privado, em `metodo/essencial/`. O método montado só do git refez as 40 com 0 px de
diferença. **Regra: ao fechar uma rodada, apagar os recortes dela** (passos no `LEIA-ME.md` da
proposta).

**Faxina do projeto em 24/12/2026, com o sim do dono.** Saíram para uma quarentena fora do projeto,
de onde tudo volta, 530 arquivos (cerca de 270 MB): as pastas `_arquivo-*` do Nimbus, a
`_arquivo-2026-08-12-triagem` do `nimbus-assets`, `tmp_wf/` e os prints de `nuvemshop/qa/` de julho
(os `metrics.json` ficaram). Decisões do dono no mesmo dia:
- a estrutura atual das pastas fica. A reorganização em pastas numeradas (`01-estampas` a
  `06-documentos`), feita de 12 a 14/09 na branch `claude/adoring-dijkstra-ticzr8` dos três
  repositórios, não será juntada; ela tira as gravuras originais que o método da RELÍQUIA lê;
- o treino de edição de vídeo de 24/08 fica em `marketing/`;
- as 4 gravuras "só no traço" de 26/10 esperam o veredito dele.

**Só existem no disco do dono**, sem cópia em nenhum dos repositórios: cerca de 1,9 GB de fotos e
capas do catálogo YouDraw em `nuvemshop/assets/` (medido em 24/12/2026).

Em 10/11 o dono comentou a página de conferência ponto a ponto. Os pontos principais:
- borda pixelada em quase todas;
- pináculos e cornija da 07;
- carimbo da 11 fica;
- título da 16 com a letra impressa, sem retoque;
- linha de lápis da 30 inteira.

Rodada 8: borda antisserrilhada nas 40, zoom suave na página e as correções pontuais.

Em 11/11 a borda das 40 passou por revisão completa: 1.156 folhas, 114 revisores e
confirmação por zoom. Sobraram 129 achados (95 reais). A rodada 9 foi testada em
`metodo/_trabalho/r9/` (hoje em `metodo/essencial/r9/`, sem as imagens) e conferida de novo, achado por achado e na beira nova das molduras.
Subiu para o oficial em 19 peças:
- molduras retas como traço liso pela borda de fora da linha (`lados_retos`), com a quina ou o
  arco do desenho: 09, 11, 21, 25, 26, 30, 35 e 37;
- fiapos, mordidas e tinta escorrida (`fiapos_q` e correções locais): 04, 06, 07, 08, 13, 15,
  17, 20, 32, 33 e 34;
- o telhado da torre direita da 08 voltou;
- a aba de papel da 11 saiu;
- a faixa verde da 21 entrou inteira.

A 05, a 14, a 23, a 24 e a 38 ficaram como antes: nelas a correção automática piorava a peça.
O que sobra está como "Fica para você olhar" no `CONFERIR.md`. Detalhe e ponto de retomada no
`LEIA-ME.md` da proposta; os achados que sobraram estão em `metodo/_trabalho/`.

O vinco da 22 fica no pergaminho, à espera da decisão do dono.

A página tem 109 pontos (104 a 109 são desta rodada):
https://claude.ai/artifact/B5ha7WmaaTWm87TdPaNvrB

Os 30 pontos do dono foram conferidos de novo no zoom: 12 resolvidos, 9 parciais, 9 não. As
notas da página dizem o estado real. O maior resto: onde a borda é a beira da própria tinta
(16, 17, 18, 20, 28, 29), ela segue dura; e as letras saem 1 a 2 px mais gordas que no scan
(pontos 100 e 101). A próxima rodada está em ordem no `LEIA-ME.md` da proposta.

Rodada 11 (12 e 13/11; o dono revogou a regra dos 50% da semana). 14 peças foram para o
oficial: 01, 07, 10, 11, 16, 17, 18, 20, 23, 26, 28, 29, 30 e 38. Código novo no método:
- a borda segue a beira de fora do traço pixel a pixel, com meio-tom (`beira.py`);
- um medidor de papel depois da linha (`papel_linha.py`);
- o aro da letra com a cobertura do scan (letras da 10 e da 16 sem o contorno chapado).

Trechos com 2 px ou mais de papel depois da linha, antes e depois:
- 29: de 307 para 28;
- 28: de 66 para 8;
- 01: de 16 para 11.

Outros resultados:
- 30: os cantos seguem a curva do próprio lápis;
- 38: saíram 46 traços pendurados por fora da moldura;
- 23: saiu o aro preto do scanner;
- 11: saíram os remendos do carimbo.

A borda das 14 foi revista inteira duas vezes (592 folhas), com cada achado conferido no
zoom contra a versão anterior. Só subiu o que não piorava.

Os 30 pontos do dono foram conferidos de novo por agente, pela régua dos pontos 37 e 38:
5 resolvidos, 17 parciais e 8 não. O que mais falta é meio-tom: muita borda ainda é corte
seco, inclusive em peças que esta rodada não mexeu. A página tem 112 pontos, com "Ainda
não" onde falta (mesma URL, versão 10). A próxima rodada está em ordem no `LEIA-ME.md` da
proposta.

Rodada 14 (13/11): correções pontuais nos 10 pontos com defeito local (29, 45, 49, 50, 58, 66,
67, 71, 104 e 106), nas peças 08, 10, 17, 20, 23, 26, 28, 29 e 30. Cada uma muda só o lugar do
ponto, sem repintar, e foi conferida no zoom e pela diferença em pixels contra a versão
anterior. Os 10 ficaram resolvidos e nada piorou. Contagem dos 30 pontos do dono: 21
resolvidos; 3 esperam decisão do dono (19, 20 e 107); 6 ainda têm defeito técnico (22, 46,
101, 105, 108 e 109) e vão para a rodada 15. Página na versão 13.

Rodada 13 (13/11): o meio-tom foi refeito com rampa de 2 px, porque a 12 tinha saído com 1 px
por erro. A beira das 16 peças ficou com 98 a 100% de meio-tom, inclusive na borda reta. Nenhum
dos 25 pontos piorou: 6 resolvidos, 15 parciais e 4 não. Página na versão 12.

Rodada 12 (13/11): o contorno ganhou meio-tom de 1 a 2 px (`aa.py`) em 16 peças. A escada de
pixel e o corte seco saíram nas diagonais e curvas. Dos 25 pontos não resolvidos, nenhum
piorou: 7 ficaram resolvidos, 14 parciais e 4 ainda não. A página está na versão 11. Falta a
borda reta alinhada ao pixel (21, 26, 35, 37) e caixas locais; a lista está no `LEIA-ME.md` da
proposta.

### Rodada de 09/11 (histórico)

Em 09/11 o dono apontou, na página de conferência, cortes feios: reta, degrau,
borda pixelada, fundo vazado dentro da imagem (22) e fundo de jornal sobrando.
Regra nova, valendo para todas:
- a imagem fica com o próprio fundo e só as letras de fora perdem o papel;
- o limite segue a borda de fora da linha preta, com a ondulação do traço;
- vinheta sem linha (13): o papel fica em volta, num contorno liso.

Foram refeitas 01, 07, 08, 10, 11, 12, 13, 21, 22, 26 e 34; a 12 ficou com o
parágrafo dentro da moldura de losangos. A borda inteira
delas passou por revisão independente: nenhum achado alto, os médios foram
corrigidos e o resto virou decisão do dono no `CONFERIR.md`.

A La Salette foi revista letra por letra (93 folhas) e os pingos de sujeira dentro
do miolo das letras saíram nas 40.

Depois, também em 09/11, as outras 22 peças com texto fora da imagem foram revistas
letra por letra: 421 folhas ampliadas 2 vezes e 53 revisores. Saíram 98 pontinhos e
borrões soltos, cada um conferido em antes e depois. Ficaram acento, pingo de i,
pontuação, ponta de hachura e letra mal impressa. Na 16 saiu uma emenda reta no título
NOTRE-DAME, que tinha sido criada por nós. As 17 peças restantes não têm texto fora da
imagem.

A página tem 103 pontos numerados, com as notas "09/11":
https://claude.ai/artifact/B5ha7WmaaTWm87TdPaNvrB

Carimbo de biblioteca segue tirado: o dono deixou o julgamento comigo; é marca
posta depois, não é da gravura.

Nada foi para o acervo nem para a loja. A tarefa gasta muito do limite semanal
do dono: em nova rodada, parar aos 50% da semana e mostrar o andamento.

## Estampas da RELÍQUIA e organização das pastas (01/09)

**As 40 gravuras da RELÍQUIA foram tratadas** e estão em
`nimbus-assets/designs/referencias/reliquia_final/estampas-v3/` (numeradas
`01-` a `40-`, de-para em `MAPA.txt`): região pictórica opaca com o papel de
época, texto em volta com transparência real, 300 DPI. O método é o mesmo
validado na La Salette em 28/08 — modelo local de papel, *a fonte decide*
(escuro é tinta e fica, claro é papel e sai), miolo sólido, borda de 1 px,
vãos abertos — generalizado por demarcação de região feita por visão.

**Estado honesto**: três rodadas de conferência automática (26 revisores)
deixaram 14 peças sem pendência e 26 com pendência fina, quase sempre uma
marca de acervo na margem. **O dono está revisando à mão no Affinity** — a
conferência automática não alcança o padrão do olho dele, comprovado quando
ele achou farelo de papel nas junções dos glifos que três rodadas não pegaram.

Duas lições de método, para não repetir:
- Recorte de arte por silhueta de densidade **corta o topo** das estampas
  (céu e resplendor claro não têm densidade). Use aparo de bordas vazias.
- As caixas que revisores medem a olho servem para **apontar** sujeira, não
  para redefinir corte: aplicá-las como limite cortou texto em quatro peças.

**Organização das pastas (01/09)**: toda arte vive agora no repositório
privado, com índice único em `nimbus-assets/designs/LEIA-ME.md`. O ciclo
YouDraw inteiro (artes, mockups por produto, capas, fontes em chroma) foi
recolhido para `designs/_historico/catalogo-youdraw/` — 56 arquivos existiam
só no espelho local do repo público, que é gerado e descartável. Efeito
colateral: o portão `producao:dpi300` passou a conferir **13 artes em vez de
25**, porque as 12 que sobravam eram arte já descartada pela curadoria.

## Marca, conteúdo e legal

- **INPI: pedido 944711901 protocolado em 06/08** (NIMBUS nominativa, classe
  25). **Consultado em 21/08: EM ANÁLISE — nem aprovado nem negado, e ainda não
  publicado para oposição.** Consta na base sem nenhum despacho; base do INPI
  atualizada até 18/08 (RPI 2902). Acompanhar a RPI semanalmente; exigência
  formal tem prazo de **5 dias**. Detalhe: brain `wiki/concepts/dominio-e-marca.md`.
  - **30/09: RPI 2908 (29/09) publicou o pedido para oposição** (exame formal
    concluído). Janela de 60 dias para terceiros, até ~30/11/2026; nada a fazer, só vigiar.
- **Obstáculo levantado na consulta de 21/08, para o dono decidir se leva a quem
  fez o depósito**: existe registro EM VIGOR `903106558` GEL-NIMBUS (ASICS) na
  classe 25, e o INPI já indeferiu outro pedido NIMBUS para vestuário nessa
  classe citando exatamente ele (processo `920112668`, indeferido em 23/02/2021
  por art. 124 XIX da LPI, recurso não provido em 2022, hoje sub judice).
  Registro de fato, sem juízo jurídico — a sessão não opina sobre marca.
- **MEI regularizado**, CNPJ 53.977.834/0001-18 no rodapé da landing e da vitrine; na loja Nuvemshop ainda não aparece (26/10).
- **Soul do Roberto treinado (v2)**: o dono é o rosto da marca. Material de ads
  produzido em 10-11/08 (40 ads v2 + ciclo 3 com 20 estáticos lookbook e vídeo
  de 28 s) — brain `marketing/2026-08-11-ads-v2/` e sínteses de
  copywriting/ads. **Não roda campanha hoje**: a ordem de 15/08 é produto
  antes de conteúdo, e não há produto comprável.
- Calendário que governa tudo: **29/09 (São Miguel, 3 artes já publicadas)** e
  **12/10 (Aparecida + Acutis + Crianças)**. Para vender em outubro, estampa e
  fotos prontas em setembro.

## Vídeo para ads (frente preparatória, aberta em 23/08)

- **Decisão do dono (23/08)**: Claude edita vídeo no **DaVinci Resolve 21
  gratuito** da máquina dele — monta a timeline por código, o dono revisa e
  corrige no programa ([`decisoes/2026-08-23-video-no-resolve-e-orcamento-higgsfield.md`](decisoes/2026-08-23-video-no-resolve-e-orcamento-higgsfield.md)).
  Para peça ESTÁTICA a regra de 12/08 (dono monta no Canva) segue intacta.
- **Pipeline provado em 23/08 sem gastar crédito**: rodada-piloto
  `nimbus-assets/marketing/2026-08-23-piloto-resolve/` com mídia real da
  IzzyPrint — receita → mezanine → FCPXML → import por script interno →
  edição → export → `video:diff`. Fluxo: [`fluxos/video-ads.md`](fluxos/video-ads.md);
  números: [`verdades/specs-video-ads.md`](verdades/specs-video-ads.md);
  scripts: `scripts/video/` (npm `video:*`).
- **Pesquisa P1 concluída (23/08)**: rota free confirmada; MCP com bridge para
  a free existe (samuelgursky) e fica como camada 2 sob ordem. Conhecimento no
  brain: `wiki/entities/davinci-resolve.md` e
  `wiki/concepts/edicao-de-video-com-claude.md`.
- **Falta (sessão B)**: pesquisa P2 (ads do nicho) → síntese + shotlist no
  brain; biblioteca de clipes modulares em `nimbus-assets/marketing/biblioteca-clipes/`.
  Só depois, e sob aprovação clipe a clipe, o primeiro lote Higgsfield
  (~315 créditos planejados; saldo em 23/08: 911).
- **Não roda campanha**: ordem de 15/08 (produto antes de conteúdo) intacta;
  mídia paga travada até `purchase` medido.

## Photoshoot de capas com Soul ID (25/08 — capas por coleção)

- **Método vigente (ordem do dono, 25/08)**: capa nova NÃO gera cena. Base = as
  54 fotos dele aprovadas em 10/08 (`nimbus-assets/casting/2026-08-08-roberto-soul/gerados/v12-lote-60/`,
  separadas por `nuvem/ street/ reliquia/`); cada capa é UMA edição
  `gpt_image_2` **1k/medium** (~2 cr) sobre a base, com o mockup IzzyPrint como
  referência: troca cor da peça, aplica estampa e corrige defeito de cena
  (grafite falso com pseudo-letras). Rodada de 6 capas: **~20 cr**.
- **Cada coleção no seu mundo** (decisão de 23/07, recobrada): NUVEM = céu +
  concreto Niemeyer; STREET = beco/muro; RELÍQUIA = claustro/azulejos. Conferir
  a coleção do design ANTES de escolher a cena.
- Conjunto vigente: `nimbus-assets/marketing/2026-08-25-capas-por-colecao/`
  (NUVEM Asa frente+costas; STREET Aparecida e São Miguel frente+costas).
  RELÍQUIA pendente de arte montada na IzzyPrint.
- Conserto de capa se faz **refazendo da foto-base**: editar a saída já gerada
  carimba textura ornamental na imagem inteira, inclusive na pele (medido 2x).

## Cenas-base em lugares reais de Brasília (25/08–02/09)

- **02/09: o acervo FECHOU em 14 pares** (28 imagens, 24 delas em 2k), em
  `nimbus-assets/casting/2026-08-25-cenarios-reais/`. O dono julgou par a par
  e o veredito foi executado no mesmo dia: **Ponte JK apagada**, oito imagens
  refeitas contra o defeito exato que ele apontou. Tabela do antes/depois na
  RETOMADA da pasta.
- **O padrão-ouro de referência mudou**: quando existe foto do PRÓPRIO dono no
  lugar, ela vence dossiê e Commons — é ao mesmo tempo prova de locação e de
  identidade. Duas cenas nasceram assim (Praça do Cruzeiro e Museu Nacional na
  mureta); a foto frontal dele virou a primeira referência de rosto nas
  regerações, porque o Soul ID entregava um rosto "parecido mas diferente".
- **Lição de método da rodada**: consertar uma vista quebra o par. A placa de
  Planaltina só ficou igual nas duas fotos porque a costas foi regerada A
  PARTIR da frente corrigida. Corrigir elemento estático obriga a refazer a
  outra vista.
- Nenhuma estampa foi aplicada ainda — ordem do dono de 26/08: primeiro fechar
  o acervo de cenas.

### Como chegou aqui (25–28/08)

- Frente inteira documentada em
  `nimbus-assets/casting/2026-08-25-cenarios-reais/RETOMADA.md` (ponto de
  entrada obrigatório; tabela por cena). 8 pares; 2 prontos (Três Poderes,
  Praça do Cruzeiro), o resto aguardava prova de lugar.
- **26/08 (tarde): os 5 dossiês de enquadramento pedidos pelo dono estão
  PRONTOS** em `nimbus-assets/casting/ancoras-locacoes/dossies/` (Ermida,
  Pontão, Rodoviária, Superquadra, Planaltina) — fotos-prova independentes,
  LEIA-ME item por item, o que NÃO existe, créditos. Custo de crédito: zero
  (pesquisa no lugar de geração).
- Vereditos que mudam cena: piso da Ermida e pilar cilíndrico da Rodoviária
  eram invenção; enquadramento do Pontão (deck de madeira + Ponte JK) foi
  REFUTADO; torre de Planaltina veio da OUTRA igreja São Sebastião (matriz
  1960 — contraexemplo no dossiê).
- **Decisões do dono (26/08)**: Pontão = **píer de madeira da marina, sem
  JK**; Superquadra = **SQN 406 Bloco O** (colunas cilíndricas).
- **28/08 (tarde): AUDITORIA ADVERSARIAL vira o método.** O dono cobrou que a
  checagem pegasse o que ele estava achando a olho. A antiga era uma lista
  escrita pelo próprio gerador; a nova são **agentes independentes por
  (cena × lente), sem checklist**, obrigados a ampliar e medir — inventário,
  geometria, continuidade de par e física da luz
  (`ancoras-locacoes/PROCEDIMENTO-AUDITORIA.md`). Na estreia (12 auditores)
  achou o poste apontado por ele **e mais uma dúzia de erros**: torre estaiada
  inventada na Ponte JK, lago e pista trocados de lado, luz de softbox em cena
  de sol duro, entrega em 1/4 da resolução. As 3 cenas pendentes foram
  refeitas e verificadas por medição (contraste do rosto 15→81; luz zenital
  topo 211 × tronco 38; nitidez igual à aprovada). **Regra: nada vai ao painel
  do dono sem passar por ela.**
- **28/08 (veredito das 09:13 executado): 24 vistas APROVADAS e em 2k/high**
  — Pontão, Rodoviária, Superquadra, Torre Digital, Eixão, Catedral Militar
  frente, Planaltina (par), Museu (par), Cruzeiro (par, 1k), Três Poderes
  (par, 1k, Instagram), Memorial JK (par), Catedral Metropolitana costas.
  **Mergulho do Eixão REPROVADO** (par em `_reprovado-pelo-dono/`).
  **Faltam 3 cartões de veredito**, já refeitos e auditados: Catedral
  Metropolitana frente r2, Ponte JK par r2 e Catedral Militar costas (ficou
  sem clique). Regras novas no RETOMADA: cláusula anti-photoshop (luz única +
  oclusão do primeiro plano + sem halo + mesmo grão); postura herdada da
  foto-base agachada → encadear da vista em pé; geometria pesquisada e
  declarada em número quando a ref não mostra o chão; **ref de cópia tem de
  ser livre para uso comercial — NC só serve para aprender geometria**.
  ⚠️ **O CLI do Higgsfield está bloqueado nesta máquina** por política de
  Application Control do Windows (pós-reparo): a geração passou a ser feita
  pelo **MCP**, que ainda evita re-upload (job_id anterior vira referência).
  Saldo: ~412 cr.
- **27–28/08: frente fechada em TODAS as locações da lista grande de 25/08.**
  MÉTODO v3 vigente (decretado pelo dono): UMA ref por locação, crop 3:4, a
  geração COPIA a foto, auditoria lado a lado com zoom nos pés; regra nova:
  entre frente e costas a GENTE do fundo também se move, não só nuvem.
  Placar no painel-artefato (15 locações): **7 pares PRONTOS em 2k/high**
  (Pontão, Rodoviária, Superquadra, Torre Digital, Eixão do Lazer, Catedral
  Militar frente, Planaltina costas); **8 pares/vistas aguardando veredito**
  (Planaltina frente r8, Catedral costas r2, Museu v3, Cruzeiro e Três
  Poderes para confirmação, Memorial JK, Catedral Metropolitana ext., Ponte
  JK em P&B, Mergulho do Eixão); **Ermida descartada**; **3 sem ref
  utilizável** (Santuário ext. — a âncora era o totem!, Torre de TV antiga,
  Galeria dos Estados). A auditoria reprovou e refez 5 gerações antes do dono
  ver. Custo total da frente: 613,52→421,52 cr. Detalhe no RETOMADA.

## Photoshoot de capas terraço-céu (24/08 — SUPERADO em 25/08)

- **Mockups oficiais**: 6 vistas (frente+costas dos 3 designs) exportadas do
  editor IzzyPrint em alta com a arte na resolução ORIGINAL (o canvas exibe
  miniatura; o design guarda o original em `full_src`). Aprovadas pelo dono;
  são fotos de produto para site/insta/ads + referência do photoshoot — **não**
  portão obrigatório de geração (correção do dono, 24/08).
  `nimbus-assets/marketing/mockups-izzyprint/editor-*.png`.
- **Photoshoot ordenado pelo dono (24/08)**: 2 fotos por produto (frente+verso)
  como capa. Receita: soul_2 2k (peça lisa) → gpt_image_2 2k/high aplica a
  estampa usando o mockup como referência. Lote inicial 42,7 cr (saldo 875→832)
  + 2 refações. Fotos e estado do painel em
  `nimbus-assets/marketing/2026-08-24-photoshoot-capas/` (LEIA-ME tem o mapa).
- **v1 REJEITADA pelo dono em 24/08** (fundo chapado sem vida, rosto
  sério/uncanny, cor fora do mockup) → regras novas na memória
  `photoshoot-regras-do-dono`. **v2 no cenário terraço-céu aprovado: painel
  verde nas 6 e ENTREGUE em 25/08.** Biblioteca de CENAS-BASE dele (frente+
  costas × 3 peças, terraço) criada em `nimbus-assets/casting/cenas-base/` —
  photoshoot futuro = trocar cor de peça (na cena-base) + aplicar estampa
  (edição com mockup). Custo total da frente ~149 cr (875→727).
- **Próximo passo natural da frente**: subir capas na Nuvemshop quando o dono
  ordenar (nada publicado sem ordem produto a produto); animar stills
  aprovados só sob ordem com custo à vista; cenários novos de cena-base sob
  ordem (~8 cr o par).

## Medição (GA4, Meta e TikTok)

- `G-E041S3ZHWB` ativo na landing, vitrine e loja, **cross-domain configurado**
  (04/08). Plano de eventos: [`fluxos/tracking-plan.md`](fluxos/tracking-plan.md)
  (portão `vitrine:tracking`).
- **12/08: `item_id` é o ID da Nuvemshop, não mais o slug** (condição 29 do
  conselho r5). Os cinco disparos da vitrine passaram a mandar o mesmo
  identificador que a loja usa no `purchase`; o slug ficou em `item_name`.
  Sem isso não dava para saber QUAL estampa vendeu — a decisão da remontagem na
  IzzyPrint. **Falta a prova**: o formato exato do `google_item_id` da loja só
  se confirma no DebugView do pedido-teste (do dono), comparando `view_item` e
  `purchase`. Se divergir, o ajuste é de uma linha.
- **Pixels Meta e TikTok armados e DESLIGADOS** (condição 4): snippet, eventos
  e portão prontos, esperando os dois IDs, que vivem nas contas do dono
  ([`fluxos/pixels-meta-tiktok.md`](fluxos/pixels-meta-tiktok.md)). Constantes
  vazias = nada injetado. Ao colar um ID, `vitrine:tracking` fica VERMELHO até
  as linhas do plano virarem `ativo` — o portão arma sozinho, de propósito.
- **Metas de 29/09 e 12/10 preenchidas como PROPOSTA do conselho r5**
  (condições 28 e 12), com CAC teto R$50, ticket mínimo R$260, ROAS breakeven
  3,5x e a régua go/no-go da abertura de venda (só Pix pago conta como demanda).
  **Aguardam assinatura do dono**; não autorizam gasto.
- Pende: pedido-teste no DebugView (**só o dono executa pedido**), filtro de IP
  interno (1 min, precisa do IP do dono), os dois IDs de pixel e a assinatura
  das metas.

## Decisões do dono de 13/08 (mudam o plano r5)

- **A Ecobag SAI**, e as promoções presas a ela junto (cupom ECOBAG, régua de
  frete que desconta uma ecobag, lembrete no cart.tpl, texto do campo do
  checkout). O frete grátis continua, com mecânica nova a definir. Nada disso
  se desfaz sem ordem dele, item a item.
- **O cliente não vê status de produção**: "Preparando seu pedido" e depois
  enviado, com rastreio. Nunca "em produção".
- **Prazo IzzyPrint: 4 dias úteis, confirmado por escrito** — destrava a
  proibição de falar de prazo. Frete real de 1 peça fica para depois, junto de
  outras perguntas.
- **Ordem do lançamento: PRODUTO PRIMEIRO.** Artes → produtos na IzzyPrint →
  fotos COM estampa → site → só então conteúdo e venda. **Os prazos de 14/08 e
  15/08 do r5 caíram** (pixels, grade editorial, primeiro post) e 29/09 deixa
  de ser meta de venda.
- ⚠️ **As 62 fotos do Soul são o dono vestindo peça LISA, sem estampa**: base
  de cena e prova de caimento, NÃO foto de produto. Corrigido em 13/08 no
  prompt r5, que as tratava como material de campanha.

Detalhe: [](decisoes/2026-08-13-ecobag-status-e-ordem-do-lancamento.md).

## Pendências, em ordem

> [!info] **Conselho, 5ª rodada (12/08): consenso pleno 14 a 0 na 2ª votação**,
> com 39 condições incorporadas como pauta obrigatória. Ata, síntese da
> presidente, plano de negócio e prompt de execução em
> [`nuvemshop/auditoria/2026-08-12-conselho-r5/`](../nuvemshop/auditoria/2026-08-12-conselho-r5/).
> O plano de 7/30/90 dias de lá ABSORVE e detalha as pendências abaixo; meta de
> 29/09 definida como prova: 10 pedidos pagos medidos na janela 15–29/09.

1. **Frente IzzyPrint** (a que destrava tudo): respostas das 10 perguntas,
   produtos-teste, integração, limites de área na conta.
2. **Artes a 300 DPI na direção de 06/08** — pré-requisito da remontagem.
3. **Fotos (Soul/modelo) → abrir venda** a tempo de 29/09 e 12/10.
4. Decisões abertas do dono: 4 legados compráveis, telefone no rodapé, selo
   powered-by.
5. Pedido-teste GA4 no DebugView (dono) + filtro de IP. **Um pedido real serve
   quatro provas** (9 passos do Jorge, cronometragem do Paulo, `purchase` do
   Ricardo, `item_id` da Larissa): não repita compra-teste.
6. Reconciliar o 352727892 (Aparecida Spray | Moletom Canguru): título e fotos
   ainda de "Blusão sem capuz"; produto Oculto no painel desde 03/08.
7. Reabrir a vitrine ao índice (`VITRINE_INDEXAVEL`) quando houver fotos com
   modelo; Search Console espera o Google do dono.

## Limites que não mudam

Nada é publicado sem autorização explícita, produto a produto. Não mexer em
preço, custo, domínio, checkout, dados legais, integração POD, produtos ou
variantes. Não executar pedido pago. Repo público: nunca expor dado pessoal,
senha, cookie ou token.
