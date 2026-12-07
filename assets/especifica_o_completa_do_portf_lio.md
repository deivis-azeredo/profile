# Especificação de Portfólio — Deivis Leandro Rosa Azeredo

> **Instrução para a IA / Agente de Desenvolvimento:**  
> Construa um portfólio moderno, limpo, responsivo e profissional em HTML, CSS e JavaScript (ou Next.js/React, conforme a pasta do projeto) seguindo **estritamente** os dados, links, paleta de cores e regras de assets definidos neste documento. Não invente projetos, métricas ou experiências que não estejam listados abaixo.

---

## 1. Regras de Assets e Preservação de Imagem (CRÍTICO)

* **Pasta de imagens:** `assets/`
* **Foto de Perfil / Hero:** `assets/Retrato profissional de homem grisalho ҡар.png` *(Nota: Caso renomeie o arquivo para evitar espaços ou caracteres especiais no navegador, ex.: `assets/perfil-deivis.png`, atualize o caminho no HTML).*
* **Regra Inviolável sobre a Foto:**
  * **NÃO altere, redesenhe, estilize com filtros pesados nem recorte o rosto** da imagem original.
  * Exiba a foto original com alta nitidez (`object-fit: cover; object-position: center top;`), usando apenas enquadramento limpo (retângulo com bordas arredondadas `border-radius: 16px` ou círculo com moldura sutil) e sombra suave para integrá-la ao fundo escuro.

---

## 2. Identidade Visual e Diretrizes de Design

* **Estilo:** Minimalista Executivo / Engenharia de Automação & IA (sobriedade, alto contraste, leitura rápida e foco técnico).
* **Paleta de Cores (alinhada ao fundo azul-marinho profundo do retrato):**
  * **Fundo Principal:** `#060D1A` (Azul-marinho noturno profundo)
  * **Fundo de Cards / Superfícies:** `#0D182E` com borda sutil `1px solid rgba(56, 189, 248, 0.16)`
  * **Texto Principal:** `#F8FAFC`
  * **Texto Secundário:** `#94A3B8`
  * **Cor de Destaque (Botões / Badges / Links):** `#38BDF8` (Azul Ciano Técnico) e `#0EA5E9` no hover
* **Tipografia (Google Fonts):**
  * **Títulos (`h1`, `h2`, `h3`):** `Plus Jakarta Sans` ou `Space Grotesk` (Bold / SemiBold)
  * **Corpo de texto:** `Inter` ou `DM Sans` (Regular / Medium)
  * **Tags técnicas / Código:** `JetBrains Mono`
* **Idioma da Interface:** Português (Brasil) — *opcionalmente com botão de alternância PT / EN, já que o currículo original está em inglês e o candidato possui nível B2/C1*.

---

## 3. Dados Pessoais e Contato

* **Nome Completo:** Deivis Leandro Rosa Azeredo
* **Título Profissional / Cargo:** Especialista em Automação de Fluxos com IA & Desenvolvedor Python | Estudante de Sistemas de Informação
* **Localização:** São João de Meriti, RJ - Brasil
* **E-mail:** `deivis.azeredo@gmail.com`
* **Telefone / WhatsApp:** `+55 (21) 99587-1966` (Link direto: `https://wa.me/5521995871966`)
* **GitHub:** `https://github.com/deivis-azeredo`
* **LinkedIn:** *(Inserir URL completa do perfil LinkedIn no botão de contato)*

---

## 4. Seção Hero (Primeira Dobra)

* **Layout:** Duas colunas no desktop (Texto e CTAs à esquerda; Retrato profissional intacto à direita). Empilhado no mobile.
* **Badge Superior:** `Disponível para Projetos & Oportunidades em IA e Automação`
* **Headline (`<h1>`):**  
  **Deivis Leandro Rosa Azeredo**  
  *Automação de Fluxos de Trabalho com Inteligência Artificial & Python*
* **Subheadline (Resumo Executivo):**  
  Estudante de Sistemas de Informação especializado em automação de workflows com IA, unindo mais de 20 anos de trajetória profissional — marcados por forte comunicação, pensamento analítico e resolução de problemas — ao desenvolvimento prático de pipelines inteligentes com Python, LLMs e IA Generativa.
* **Botões de Ação (CTAs):**
  1. **Primário:** `Ver Projetos` (rolagem suave até `#projetos`)
  2. **Secundário:** `Entrar em Contato` (rolagem suave até `#contato` ou link direto para WhatsApp/E-mail)
  3. **Links Rápidos (Ícones):** GitHub (`https://github.com/deivis-azeredo`), LinkedIn, E-mail.

---

## 5. Habilidades & Competências (Skills)

Organizar em 3 grupos visuais limpos (cards ou tags estruturadas):

### Tecnologias & IA
* Workflow Automation (Automação de Fluxos de Trabalho)
* Python
* Prompt Engineering (Engenharia de Prompt)
* Generative AI (IA Generativa)
* AI-Assisted Development
* LLMs (Claude, Gemini)
* Groq API (Llama 3.3)
* Git & GitHub

### Competências Comportamentais (Soft Skills)
* Resolução de Problemas (Problem Solving)
* Pensamento Analítico (Analytical Thinking)
* Comunicação Clara e Didática (Communication)

### Idiomas
* **Português:** Nativo
* **Inglês:** Intermediário / Avançado (B2/C1)
* **Espanhol:** Básico

---

## 6. Projetos em Destaque (`#projetos`)

Exibir em grid responsivo de 3 colunas (1 coluna no mobile). Cada card deve conter título, ano (`2026`), descrição objetiva, stack utilizada e link direto para o repositório no GitHub:

### Projeto 1: Smart Sheets AI Pipeline
* **Ano:** 2026
* **Repositório:** `https://github.com/deivis-azeredo/smart-sheets-ai-pipeline`
* **Tags:** `Python` `Prompt Engineering` `Claude` `Gemini` `Data Pipeline`
* **Descrição:**
  * Pipeline de automação ponta a ponta desenvolvido em Python que extrai dados de planilhas, valida gramática e detecta conteúdos duplicados e plágio.
  * Aplicação de técnicas avançadas de Engenharia de Prompt com Modelos de Linguagem de Grande Escala (Claude e Gemini) para lidar com lógicas complexas de processamento textual.
  * Ingestão, correção e exportação automatizada de bases de dados limpas, concluindo todo o processamento em segundos.

### Projeto 2: Auto Caption Bot
* **Ano:** 2026
* **Repositório:** `https://github.com/deivis-azeredo/auto-caption-bot`
* **Tags:** `Python` `Groq API` `Llama 3.3` `Batch Processing` `.docx`
* **Descrição:**
  * Fluxo de automação em lote (*batch-processing*) que monitora diretórios de entrada e processa múltiplos arquivos `.docx` parágrafo por parágrafo utilizando a API da Groq (Llama 3.3).
  * Entrega automatizada e segura dos documentos refinados em uma pasta dedicada, eliminando o manuseio manual repetitivo no processo.

### Projeto 3: Guardião da Carteira (Wallet Guardian)
* **Ano:** 2026
* **Repositório:** `https://github.com/deivis-azeredo/projeto-guardiao-carteira`
* **Tags:** `Generative AI` `AI Agent` `Cybersecurity` `DIO & Bradesco`
* **Descrição:**
  * Agente consultivo de IA Generativa projetado para detectar tentativas de phishing bancário e engenharia social.
  * Desenvolvido como projeto prático no Bootcamp de IA Generativa da DIO em parceria com o Bradesco, simulando um assistente financeiro proativo focado na segurança digital do cliente.

---

## 7. Experiência Profissional (`#experiencia`)

Exibir em formato de linha do tempo vertical limpa:

1. **Instrutor de Tecnologia Educacional** — *TLW / DiversiGames*  
   * **Período:** Mar 2024 – Abr 2026 | **Local:** Niterói, RJ (Híbrido)
   * **Atividades:**
     * Ministrou cursos de Inglês e Tecnologia para alunos de diferentes perfis.
     * Desenvolveu sistemas estruturados de aprendizagem e materiais educacionais apoiados por tecnologia para entrega consistente entre turmas.
     * Aplicou pensamento analítico para avaliar continuamente os resultados de aprendizagem e ajustar planos de ensino de forma iterativa.

2. **Professor de Inglês** — *TLW (The Learning Way) / ONG AfroGames*  
   * **Período:** Abr 2021 – Abr 2024 | **Local:** Duque de Caxias, RJ (Presencial)
   * **Atividades:**
     * Ensino de inglês para jovens e adultos no AfroGames, ONG ligada ao grupo AfroReggae, por meio da TLW.
     * Manutenção de registros administrativos e formulários de acompanhamento baseados em Google Sheets para apoiar os fluxos operacionais.
     * Desenvolvimento de abordagens didáticas adaptadas às necessidades individuais dos alunos em um ambiente comunitário dinâmico.

3. **Operador de CFTV (CCTV Operator)** — *ISS Facility Services (Alocado na Souza Cruz)*  
   * **Período:** Jan 2001 – Nov 2010 | **Local:** Rio de Janeiro, RJ (Presencial)
   * **Atividades:**
     * Monitoramento de instalações, operação de sistemas eletrônicos de vigilância e cumprimento rigoroso de procedimentos operacionais com alto foco em detalhes.

---

## 8. Formação Acadêmica & Certificações (`#formacao`)

### Formação Acadêmica
* **Bacharelado em Sistemas de Informação** — *Universidade Estácio de Sá* (São João de Meriti, RJ) | `2024 – Presente`
* **Licenciatura / Bacharelado em História** — *Universidade Estácio de Sá* (São João de Meriti, RJ) | `2011 – 2015`

### Certificações
* **Bradesco Bootcamp: GenAI, Data & Cyber** — *DIO* (2026)
* **Generative AI Agents: Transform Your Organization** — *Coursera* (2026)
* **AI For Everyone** — *Coursera* (2025)
* **Desenvolvimento Web (Web Development)** — *MicroCamp* (2015)
* **Inglês Avançado (B2/C1)** — *CNA* (2010)

---

## 9. Seção de Contato & Rodapé (`#contato`)

* **Chamada:** *"Vamos automatizar processos ou conversar sobre projetos em IA?"*
* **Canais diretos clicáveis:**
  * **E-mail:** `deivis.azeredo@gmail.com` (com botão de copiar e-mail com um clique)
  * **WhatsApp:** `+55 (21) 99587-1966`
  * **GitHub:** `github.com/deivis-azeredo`
  * **LinkedIn:** *(Link do perfil)*
* **Rodapé:** `© 2026 Deivis Leandro Rosa Azeredo. Todos os direitos reservados.`

---

## 10. Checklist Técnico de Entrega para a IA
- [ ] HTML5 semântico, CSS3 moderno (variáveis CSS, Flexbox/Grid) e JavaScript puro (sem dependências pesadas desnecessárias).
- [ ] Carregar a foto `assets/Retrato profissional de homem grisalho ҡар.png` sem distorção e **sem nenhuma alteração facial**.
- [ ] Navegação fixa no topo com destaque ativo da seção visível e menu hambúrguer funcional no mobile.
- [ ] Animações sutis de entrada (`IntersectionObserver` ou CSS transitions suaves) que não atrapalhem a leitura.
- [ ] Todos os links do GitHub abrindo em nova aba (`target="_blank" rel="noopener noreferrer"`).