# NeoCognix Lab — Portal de Pesquisa Futurista

> Projeto desenvolvido como atividade prática de desenvolvimento web front-end, explorando interfaces futuristas com React, animações avançadas e design HUD (Heads-Up Display).

---

## Descrição do Projeto

O **NeoCognix Lab** é um portal interativo que simula o painel de controle de um laboratório de pesquisa científica avançada. A interface é inspirada em HUDs militares e de ficção científica, combinando glassmorphism, neon glow, partículas animadas e transições fluidas para entregar uma experiência visual imersiva.

O portal apresenta quatro tecnologias fictícias em desenvolvimento, cada uma com dados técnicos, status de progresso, aplicações previstas e um módulo de simulação interativo.

---

## Seções Desenvolvidas

### 1. Loader de Boot
Tela de inicialização com anéis giratórios, contador de porcentagem (0→100%) e sequência de logs coloridos simulando o boot de um sistema operacional futurista.

### 2. HUD Overlay
Camada fixa sobreposta a toda a interface com cantos decorativos estilo HUD militar, varredura de scan periódica, mensagens de status rotativas e indicadores de recursos do sistema (QCU / MEM / NET).

### 3. Navbar
Barra de navegação fixa com logo, indicadores de recursos em tempo real, mensagens de status animadas com troca suave (AnimatePresence) e relógio UTC ao vivo.

### 4. Dashboard Principal
Painel central com:
- **3 stat cards** com contadores animados e mini-gráficos de waveform canvas
- **Grid de tecnologias** com 4 cards em stagger (entrada escalonada)
- Linha divisória com animação de expansão

### 5. Technology Cards
Cards com:
- Efeito de tilt 3D dinâmico via movimento do mouse
- Barra de progresso com count-up animado
- Scan line e cantos decorativos
- Badge de status colorido

### 6. Página de Detalhes
Página individual por tecnologia com:
- Especificações técnicas em lista animada
- Aplicações com stagger e hover highlight
- Riscos com ícone de alerta piscante
- **Simulador de ativação** com output dinâmico expandindo via AnimatePresence
- Animações disparadas por scroll (InView)

### 7. Particle Background
Canvas full-screen com rede de partículas conectadas por linhas, grid de fundo sutil e **repulsão por mouse** — as partículas se afastam do cursor.

### 8. MiniGraph
Componente canvas reutilizável que renderiza um gráfico de waveform contínuo com gradiente e glow neon, usado nas stat cards do dashboard.

---

## Objetivo das Funcionalidades dentro do Portal

| Funcionalidade | Objetivo |
|---|---|
| Loader de Boot | Criar expectativa e ambientação antes de exibir o conteúdo principal |
| HUD Overlay | Reforçar a estética de sistema de monitoramento ativo sem bloquear a navegação |
| Particle Background | Preencher o espaço visual com movimento orgânico que remete a redes neurais e dados |
| Navbar dinâmica | Fornecer navegação e feedback visual do estado do sistema em tempo real |
| Dashboard com stat cards | Apresentar métricas gerais do laboratório de forma visual e imediata |
| Technology Cards | Listar os projetos de forma escaneável com informação hierarquizada |
| Página de Detalhes | Aprofundar o usuário em cada tecnologia com dados técnicos e interatividade |
| Simulação de ativação | Engajar o usuário com interatividade e dar sensação de "controle" sobre o sistema |
| MiniGraph | Transmitir atividade contínua de dados, reforçando o caráter de monitoramento |

---

## Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| [React](https://react.dev) | 18.3.1 | Biblioteca de interface |
| [Vite](https://vitejs.dev) | 5.4.x | Bundler e servidor de desenvolvimento |
| [React Router DOM](https://reactrouter.com) | 6.26.0 | Roteamento com HashRouter |
| [Framer Motion](https://www.framer.com/motion/) | 11.3.0 | Animações declarativas |
| Canvas API | nativo | Partículas e gráficos de waveform |
| CSS Custom Properties | nativo | Sistema de temas com variáveis neon |
| Google Fonts | — | Orbitron, Space Grotesk, Share Tech Mono |

---

## As 4 Tecnologias Fictícias

| Projeto | Progresso | Status | Categoria |
|---|---|---|---|
| 🧠 NeuroLink Interface | 72% | Em desenvolvimento | Neurotecnologia |
| ⚡ Quantum Energy Core | 45% | Em desenvolvimento | Energia Quântica |
| 🧬 BioNano Regeneration System | 88% | Em teste | Biotecnologia |
| 🤖 AI Predictive Engine | 94% | Estável | Inteligência Artificial |

---

## Público-Alvo

Este projeto foi desenvolvido como **atividade prática da disciplina de Desenvolvimento Web**, com foco em demonstrar domínio de:

- **Componentização** com React (props, estado, efeitos, referências)
- **Animações avançadas** com Framer Motion (`useMotionValue`, `useSpring`, `useTransform`, `AnimatePresence`, `useInView`)
- **Canvas API** para gráficos e partículas customizadas
- **Design System** com CSS Custom Properties e tema coeso
- **Roteamento SPA** com transições de página direcionais
- **UX imersiva** — uso de elementos visuais para construir narrativa e engajamento

O público primário é composto por **professores avaliadores** da disciplina e **pares desenvolvedores** que avaliarão a qualidade técnica, criatividade visual e organização do código. Secundariamente, o projeto serve como item de portfólio pessoal para demonstrar capacidade de criar interfaces modernas e complexas.

---

## Como Executar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção (pasta dist/)
npm run build

# Pré-visualizar o build localmente
npm run preview
```

> O projeto abre em `http://localhost:5173` por padrão.

---

## Deploy

🌐 **Acesse o projeto online:** [https://KauaAissa.github.io/neocognix-lab/](https://KauaAissa.github.io/neocognix-lab/)

O projeto está hospedado no **GitHub Pages**. O `vite.config.js` usa `base: '/neocognix-lab/'` e o roteador usa `HashRouter`, garantindo que todos os links funcionem sem servidor.

---

## Estrutura do Projeto

```
futuristic-lab/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx                        # Roteamento + transições de página
    ├── main.jsx                       # Entry point
    ├── index.css                      # Tema global (~1300 linhas)
    ├── data/
    │   └── technologies.js            # Dados das 4 tecnologias
    ├── components/
    │   ├── ParticleBackground.jsx     # Canvas de partículas com repulsão
    │   ├── Loader.jsx                 # Tela de boot sequencial
    │   ├── Navbar.jsx                 # Barra de navegação dinâmica
    │   ├── TechnologyCard.jsx         # Card com tilt 3D e count-up
    │   ├── HudOverlay.jsx             # Overlay HUD fixo
    │   └── MiniGraph.jsx              # Canvas de waveform reutilizável
    └── pages/
        ├── LabDashboard.jsx           # Dashboard principal
        └── TechnologyDetails.jsx      # Página de detalhes + simulação
```

---

## 📌 Autor

Desenvolvido por **Kauã Aissa** 💻
<img src="assets/blackcat.png" alt="Logo Gato Preto" width="120" align="right" />

🔗 [LinkedIn](https://www.linkedin.com/in/kauaaissa)  
🔗 [GitHub](https://github.com/KauaAissa)

---
