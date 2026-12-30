# Tayara's Cozy Cooking — Receitas de Amor ♡

Primeira base jogável, mobile-first, em React + TypeScript + Vite. Feita como presente de Floky para Tayara.

## Executar

Requisitos: Node.js 18+ e npm.

```bash
npm install
npm run dev
```

Abra o endereço local que o Vite mostrar. Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

O projeto usa React 18, TypeScript e Vite. Não há backend, login, publicidade ou compras com dinheiro real. Consulte `ASSET-PROMPTS.md` para prompts individuais dos sprites e cenários ainda necessários.

## O que já funciona nesta versão

- Menu mobile-first com navegação para as áreas principais.
- Introdução romântica em três cenas, com opção de pular.
- Dez receitas jogáveis: Bolo de Morango da Tayara, Cupcake de Chocolate, Panquecas Americanas, Brigadeiro de Amor, Waffle de Mel, Pizza do Casal, Hambúrguer Artesanal, Macarrão Cremoso, Pão de Queijo e Chocolate Quente do Floky.
- Etapas interativas de separar ingredientes, quebrar ovos, despejar, misturar por toque/pressão, assar, cortar, virar, sovar, temperar, decorar e servir.
- Resultado de receita com estrelas e recompensas.
- Moedas, corações, XP, níveis e evolução do restaurante.
- Livro de receitas, favoritos, conquistas, missões diárias, mensagens secretas, loja de decoração, temas da cozinha, jardim, álbum de fotos local e cozinha livre.
- Personalização salva das opções de cabelo, avental e olhos; a arte base ainda não muda de sprite quando as opções são alteradas.
- Salvamento automático no `localStorage`, versionamento simples e exportação/importação do progresso em JSON.
- Layout adaptável a celular e desktop, ações com Pointer Events e preferência de movimento reduzido.
- Manifesto PWA e service worker para cache básico quando publicado em HTTPS ou servido localmente.

## Limites conhecidos — transparência

Esta entrega é uma primeira versão jogável, não um jogo comercial concluído. O arquivo enviado continha apenas a especificação: nenhum código anterior foi anexado, então não foi possível analisar nem preservar funcionalidades de um projeto existente.

Também não há assets de personagem em camadas nem sprites individuais para cada alimento e cada fase da receita. A cozinha e a cena dos personagens são ilustrações geradas para esta base; as miniaturas de pratos e alguns componentes de minigame ainda usam tratamento gráfico genérico. As opções de personalização são salvas, mas precisam de sprites separados para aparecerem visualmente no corpo da personagem. Os controles de volume salvam preferências, mas a trilha e os efeitos sonoros ainda não estão conectados a arquivos de áudio. A caixa de presente tem a carta final e progresso de desbloqueio, porém sua liberação não está conectada a uma animação de cena completa.

O álbum aceita e persiste imagens locais no armazenamento do navegador. Como imagens grandes podem exceder a quota de `localStorage`, recomenda-se migrar fotos para IndexedDB antes de guardar muitas imagens ou fotografias em alta resolução.

A instalação das dependências não pôde ser testada neste ambiente por indisponibilidade de rede para o npm. O código TSX foi validado quanto à sintaxe, mas a compilação final com Vite deve ser executada com `npm install` em um ambiente com acesso ao registry.

## Estrutura

```text
public/
  assets/
    backgrounds/kitchen-day.webp
    characters/tayara-floky-scene.jpg
    ui/                       # estudos visuais gerados
  manifest.webmanifest
  sw.js
src/
  App.tsx                     # telas, estado, receitas e minigames
  main.tsx                    # entrada React e registro do service worker
  styles.css                  # interface e layout responsivo
```

## Próximo pacote de arte recomendado

Todos os sprites devem seguir a mesma direção de luz quente, contorno suave e paleta rosa morango / creme / chocolate / pistache. Preferir PNG/WebP com transparência para personagens e objetos; cenários podem usar WebP em camadas.

- `characters/tayara/idle.webp` — 1024×1400, transparente; Tayara de corpo inteiro com avental e touca; vista frontal 3/4.
- `characters/tayara/cooking.webp` — 1024×1400, transparente; Tayara mexendo uma tigela, pose lateral.
- `characters/tayara/happy.webp` — 1024×1400, transparente; Tayara comemorando com olhos sorridentes.
- `characters/floky/idle.webp` — 1024×1400, transparente; Floky de corpo inteiro como ajudante, expressão divertida.
- `characters/floky/gift.webp` — 1024×1400, transparente; Floky segurando um presente com laço.
- `food/strawberry-cake.webp` — 768×768, transparente; bolo em camadas, chantilly, morangos brilhantes e calda.
- `food/chocolate-cupcake.webp` — 768×768, transparente; cupcake de chocolate com cobertura cremosa.
- `food/pancakes.webp` — 768×768, transparente; pilha de panquecas douradas com manteiga e mel.
- `food/brigadeiro.webp` — 768×768, transparente; brigadeiros brasileiros com granulado.
- `food/waffle.webp` — 768×768, transparente; waffle dourado com frutas.
- `food/pizza.webp` — 768×768, transparente; pizza artesanal com queijo derretido.
- `food/burger.webp` — 768×768, transparente; hambúrguer alto com pão dourado, queijo, alface e tomate.
- `food/pasta.webp` — 768×768, transparente; macarrão cremoso com ervas.
- `food/pao-de-queijo.webp` — 768×768, transparente; cesta com pães de queijo dourados.
- `food/hot-chocolate.webp` — 768×768, transparente; caneca de chocolate quente com chantilly e canela.
- `backgrounds/kitchen-night.webp` — 1536×2048; a mesma cozinha à noite, luz quente de forno e luar pela janela.
- `backgrounds/restaurant.webp` — 1536×2048; salão de restaurante cozy em perspectiva 3/4.
- `backgrounds/garden.webp` — 1536×2048; jardim secreto florido com fonte, banco, caminho de pedras e luzes.
- `ui/recipe-book-frame.webp` — 1024×1024, transparente; moldura de livro de receitas com bordas de morango.
- `ui/reward-chest.webp` — 768×768, transparente; caixa de presente romântica com laço e pequenos brilhos.

### Prompt-base para manter a arte consistente

> Ilustração 2D premium para jogo mobile cozy, anime chibi sofisticado com pintura digital, contornos orgânicos limpos e expressivos, volume com luz quente cinematográfica, sombras suaves, textura delicada, materiais apetitosos, paleta equilibrada de rosa morango, creme, chocolate, pistache e dourado, acabamento de jogo comercial, composição legível em tela pequena. Sem texto, sem logotipo, sem marca d'água. Objeto ou personagem centralizado, silhueta limpa e fundo transparente quando solicitado.

Para cada alimento, acrescente ao prompt-base a descrição específica do prato acima. Para animações de personagem, mantenha exatamente o mesmo design, roupa, proporções, cores e iluminação entre as poses; produza cada pose em arquivo separado ou spritesheet de células iguais.
