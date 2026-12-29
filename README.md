# Portfólio profissional

Portfólio profissional de Esdras Nascimento, com identidade editorial, apresentação, serviços, competências, projeto autoral, processo de trabalho e canais de contato.

## Tecnologias

- HTML5 e CSS3.
- Bootstrap 5.3.8 e Bootstrap Icons 1.13.1.
- JavaScript Vanilla com módulos ES6.
- GSAP 3.13.0 e GSAP ScrollTrigger 3.13.0.

As bibliotecas são servidas por URLs de CDN com versões fixas. Não há gerenciador de pacotes nem dependências locais.

## Identidade visual

### Conceito

Minimalismo editorial, tecnologia e identidade pessoal. A direção combina superfícies claras, texto escuro, tipografia serifada expressiva, metadados discretos e linhas finas. O grid Bootstrap e os tokens visuais mantêm as seções atuais consistentes e permitem expansão posterior.

### Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-black` | `#080808` | Texto principal e contraste |
| `--color-black-soft` | `#151515` | Fundo de apoio para fotografia |
| `--color-white` | `#FFFFFF` | Fundo principal |
| `--color-paper` | `#F8F8F6` | Superfícies secundárias |
| `--color-gray` | `#858585` | Texto auxiliar |
| `--color-gray-light` | `#DADADA` | Divisórias e bordas |

### Tipografia e escala

- **Instrument Serif**: títulos editoriais, com peso regular.
- **Manrope**: corpo, dados funcionais e identificadores.
- Escala fluida: display `clamp(3.25rem, 1rem + 10vw, 9rem)`; heading `clamp(2.5rem, 1.5rem + 5.5vw, 6rem)`; subheading `clamp(1.5rem, 1rem + 2.5vw, 3rem)`; corpo `clamp(0.9375rem, 0.9rem + 0.2vw, 1.0625rem)`; rótulos `clamp(0.6875rem, 0.67rem + 0.12vw, 0.8125rem)`.
- Rótulos usam caixa alta e espaçamento de letras; títulos usam entrelinha compacta para contraste editorial.

As fontes são carregadas do Google Fonts; as famílias e os pesos solicitados estão fixados no link do documento, com fontes de sistema como fallback.

### Espaçamento e composição

`variables.css` centraliza uma escala de `0.25rem` a `8rem`, gutter fluido (`--page-gutter`), espaçamento entre colunas, respiro vertical (`--section-space`) e limites de largura para conteúdo (`--container-width` e `--reading-width`). A classe `.editorial-container` aplica largura generosa e margens consistentes; as colunas responsivas devem usar o grid nativo do Bootstrap (`.row`, `.col-*` e offsets), que será composto assimetricamente nas etapas de layout. `.editorial-rule` e `.editorial-label` oferecem divisórias e metadados discretos.

### Fotografia

O retrato da Hero está em `assets/images/photo.png`. Apesar da extensão, o conteúdo do arquivo está codificado como WebP. A classe `.editorial-portrait` usa uma moldura vertical com `object-fit: cover`, posição ajustável por `--portrait-position` e conversão monocromática via CSS (`filter: grayscale(100%)`), sem aplicar alterações destrutivas à imagem.

### Responsividade

As escalas usam `clamp()`; os gutters e o espaço entre elementos diminuem em telas pequenas. O grid responsivo nativo do Bootstrap controla as colunas por breakpoint, enquanto `responsive.css` ajusta somente escala tipográfica e espaçamentos próprios da direção de arte. A moldura da fotografia mantém proporção vertical em todos os tamanhos.

## Conteúdo e conversão

- **Sobre:** formação em Sistemas para Internet no IFRN e foco em soluções digitais para negócios.
- **Serviços:** desenvolvimento de sites, landing pages, sistemas web e automações; cada item apresenta um benefício e uma chamada específica para conversar.
- **Tecnologias e competências:** HTML5, CSS3, JavaScript, PHP, Python, Git, GitHub, Zabbix, Grafana, suporte técnico e infraestrutura de redes. Não são atribuídos níveis de domínio.
- **Projetos:** lista mantida manualmente em `index.html`; a Pokédex aparece apenas por título e descrição, com link para a demonstração publicada em `https://nascimentoesdras.github.io/pokedex/`. As capturas WebP existentes em `assets/images/` não são exibidas nessa seção. Não há automação ligada aos pins do GitHub.
- **Processo:** entendimento, planejamento, desenvolvimento e entrega.
- **Contato:** WhatsApp, e-mail e perfil do GitHub; não há formulário sem backend.

Os dados editáveis estão em `assets/js/config.js`. O número do WhatsApp permanece vazio; configure `contact.whatsapp.phoneNumber` com o número internacional e o código do país para direcionar os links a uma conversa. `main.js` remove caracteres de formatação. Enquanto o número estiver vazio, cada CTA abre o WhatsApp com sua mensagem pré-preenchida, sem usar um número inventado. As mensagens específicas de cada serviço também ficam centralizadas nessa configuração.

## Movimento e desempenho

Os identificadores numéricos das seções são renderizados imediatamente e permanecem estáticos para não atrasar a pintura inicial. ScrollTrigger anima os rótulos das seções e divisores conforme a rolagem; os elementos de conteúdo entram em grupos, em sequência. O módulo também oferece uma revelação para imagens marcadas com `data-scroll-image`, mas atualmente não há imagens com esse atributo na página. As animações de rolagem revertem ao voltar a navegar. Hero e animações de scroll respeitam `prefers-reduced-motion`, inclusive se a preferência mudar durante a visita.

O retrato da Hero é prioritário e não usa carregamento tardio. Bootstrap é usado como CSS e grid responsivo; o bundle JavaScript não é carregado porque a página não usa componentes que dependam dele.

## Estrutura

```text
.
├── index.html
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   ├── responsive.css
│   │   ├── sections.css
│   │   └── variables.css
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   └── js/
│       ├── animations/
│       │   ├── gsap-config.js
│       │   ├── hero-animations.js
│       │   └── scroll-animations.js
│       ├── modules/
│       │   └── README.md
│       ├── config.js
│       └── main.js
└── .gitignore
```

### Responsabilidades

- `index.html`: documento HTML, metadados e carregamento das bibliotecas e arquivos da aplicação.
- `assets/css/variables.css`: paleta e tokens de tipografia, espaçamento, layout, bordas e transições.
- `assets/css/main.css`: estilos globais e da Hero Section.
- `assets/css/sections.css`: composições editoriais das seções de conteúdo e do rodapé.
- `assets/css/responsive.css`: adaptações da navegação e das seções para tablets e smartphones.
- `assets/js/config.js`: configurações gerais e centralização dos dados de contato.
- `assets/js/main.js`: ponto de entrada; espera o DOM estar pronto, configura os links de contato, atualiza o ano do rodapé e inicializa as animações.
- `assets/js/animations/hero-animations.js`: animações de entrada da hero com GSAP e respeito a movimento reduzido.
- `assets/js/animations/gsap-config.js`: registro do ScrollTrigger, configuração do GSAP e leitura da preferência de movimento reduzido.
- `assets/js/animations/scroll-animations.js`: anima os rótulos das seções, divisores e grupos de conteúdo com ScrollTrigger; inclui suporte opcional a imagens marcadas com `data-scroll-image`, limpa os efeitos e observa a preferência de movimento reduzido.
- `assets/js/modules/README.md`: orientação para organização de futuros módulos JavaScript.
- `assets/images/`: retrato da Hero e capturas WebP da Pokédex, que estão guardadas no projeto mas não aparecem na seção Projetos.
- `assets/icons/` e `assets/fonts/`: arquivos estáticos adicionais, se necessários.
- `.gitignore`: arquivos locais e saídas geradas que não devem ser versionados.

## Executar localmente

Como os módulos ES6 não devem ser carregados diretamente por `file://`, sirva a raiz do projeto por HTTP. Com Python 3 instalado:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000` no navegador. Não é necessário instalar dependências.

## Adicionar módulos JavaScript

1. Crie um arquivo em `assets/js/modules/` com uma responsabilidade delimitada.
2. Exporte funções nomeadas para a inicialização ou uso desse módulo.
3. Importe as funções necessárias em `assets/js/main.js` e inicialize-as após o DOM estar pronto.
4. Não adicione scripts inline nem dependências sem necessidade.

## Adicionar animações GSAP

As animações de entrada da Hero ficam em `assets/js/animations/hero-animations.js`; as animações editoriais ligadas ao scroll ficam em `assets/js/animations/scroll-animations.js`. Use GSAP registrado em `gsap-config.js`, agrupe elementos de conteúdo com `data-scroll-stagger` e `data-scroll-item` e use `data-scroll-rule` ou `data-scroll-image` para divisores e imagens. Os módulos usam `gsap.context()` para limpar os efeitos e observam mudanças na preferência de movimento reduzido. Evite `will-change` persistente e gatilhos individuais quando uma animação agrupada resolver o mesmo caso.

## Adicionar estilos

Use `variables.css` para tokens compartilhados, `main.css` para regras globais e `responsive.css` somente para ajustes responsivos que não sejam atendidos pelas classes do Bootstrap. Prefira utilitários e componentes nativos do Bootstrap antes de criar estilos ou comportamentos equivalentes.

## Diretrizes para futuras alterações

- Mantenha a stack atual: HTML, CSS, Bootstrap, JavaScript Vanilla, GSAP/ScrollTrigger e Bootstrap Icons. Não introduza frameworks JavaScript, jQuery, bibliotecas alternativas de animação ou dependências sem necessidade.
- Preserve as versões fixas das bibliotecas CDN e a execução estática sem etapa de build ou gerenciador de pacotes.
- Preserve a direção editorial monocromática, a combinação serifada/sans-serif, o espaço em branco, a assimetria e as divisórias discretas. Evite transformar a página em um template genérico.
- Não invente informações pessoais, clientes, métricas ou resultados comerciais. O telefone do WhatsApp continua sem configuração; seus dados e mensagens devem permanecer centralizados em `assets/js/config.js`.
- A lista de projetos é manual. Para adicionar um projeto, atualize `index.html` com título, descrição factual e URL da implementação publicada; não use o repositório como destino do botão “Abrir”. A automação dos pins do GitHub não está configurada.
- A seção Projetos não deve exibir imagens enquanto isso não for solicitado. As capturas existentes em `assets/images/` são arquivos guardados, não conteúdo ativo da seção.
- Mantenha os índices numéricos das seções sem animação GSAP; animações existentes devem respeitar `prefers-reduced-motion` e usar os módulos já organizados em `assets/js/animations/`.
- Ao alterar layout ou tipografia, confira pelo menos mobile, tablet e desktop e verifique ausência de overflow horizontal.
