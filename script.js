document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. Mobile Navigation Toggle
     ======================================================================== */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });

  /* ========================================================================
     2. Active Section Highlight on Scroll
     ======================================================================== */
  const sections = document.querySelectorAll('main section[id]');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isMatch);
        });
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  /* ========================================================================
     3. Subtle Scroll Reveal Animations
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ========================================================================
     4. One-Click Copy Email
     ======================================================================== */
  const copyBtn = document.getElementById('copyEmailBtn');
  let currentLang = 'pt';

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'deivis.azeredo@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.classList.add('copied');
        copyBtn.textContent = currentLang === 'en' ? 'Copied!' : 'Copiado!';

        setTimeout(() => {
          copyBtn.classList.remove('copied');
          copyBtn.textContent = currentLang === 'en' ? 'Copy email' : 'Copiar e-mail';
        }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ========================================================================
     5. PT / EN Language Toggle
     ======================================================================== */
  const translations = {
    pt: {
      'nav.home': 'Início',
      'nav.skills': 'Habilidades',
      'nav.projects': 'Projetos',
      'nav.experience': 'Experiência',
      'nav.education': 'Formação',
      'nav.contact': 'Contato',
      'hero.badge': 'Disponível para Projetos & Oportunidades em IA e Automação',
      'hero.subtitle': 'Automação de Fluxos de Trabalho com Inteligência Artificial & Python',
      'hero.role': 'Especialista em Automação de Fluxos com IA & Desenvolvedor Python | Estudante de Sistemas de Informação',
      'hero.description': 'Estudante de Sistemas de Informação especializado em automação de workflows com IA, unindo mais de 20 anos de trajetória profissional — marcados por forte comunicação, pensamento analítico e resolução de problemas — ao desenvolvimento prático de pipelines inteligentes com Python, LLMs e IA Generativa.',
      'hero.ctaProjects': 'Ver Projetos',
      'hero.ctaContact': 'Entrar em Contato',
      'skills.eyebrow': 'Competências',
      'skills.title': 'Habilidades & Competências',
      'skills.techTitle': 'Tecnologias & IA',
      'skills.softTitle': 'Competências Comportamentais (Soft Skills)',
      'skills.soft1': 'Resolução de Problemas (Problem Solving)',
      'skills.soft2': 'Pensamento Analítico (Analytical Thinking)',
      'skills.soft3': 'Comunicação Clara e Didática (Communication)',
      'skills.langTitle': 'Idiomas',
      'skills.langPt': 'Português',
      'skills.langPtLevel': 'Nativo',
      'skills.langEn': 'Inglês',
      'skills.langEnLevel': 'Intermediário / Avançado (B2/C1)',
      'skills.langEs': 'Espanhol',
      'skills.langEsLevel': 'Básico',
      'projects.eyebrow': 'Portfólio Técnico',
      'projects.title': 'Projetos em Destaque',
      'projects.p1b1': 'Pipeline de automação ponta a ponta desenvolvido em Python que extrai dados de planilhas, valida gramática e detecta conteúdos duplicados e plágio.',
      'projects.p1b2': 'Aplicação de técnicas avançadas de Engenharia de Prompt com Modelos de Linguagem de Grande Escala (Claude e Gemini) para lidar com lógicas complexas de processamento textual.',
      'projects.p1b3': 'Ingestão, correção e exportação automatizada de bases de dados limpas, concluindo todo o processamento em segundos.',
      'projects.p2b1': 'Fluxo de automação em lote (<em>batch-processing</em>) que monitora diretórios de entrada e processa múltiplos arquivos <code>.docx</code> parágrafo por parágrafo utilizando a API da Groq (Llama 3.3).',
      'projects.p2b2': 'Entrega automatizada e segura dos documentos refinados em uma pasta dedicada, eliminando o manuseio manual repetitivo no processo.',
      'projects.p3Title': 'Guardião da Carteira (Wallet Guardian)',
      'projects.p3b1': 'Agente consultivo de IA Generativa projetado para detectar tentativas de phishing bancário e engenharia social.',
      'projects.p3b2': 'Desenvolvido como projeto prático no Bootcamp de IA Generativa da DIO em parceria com o Bradesco, simulando um assistente financeiro proativo focado na segurança digital do cliente.',
      'projects.viewRepo': 'Ver no GitHub',
      'exp.eyebrow': 'Trajetória',
      'exp.title': 'Experiência Profissional',
      'exp.e1Role': 'Instrutor de Tecnologia Educacional',
      'exp.e1Period': 'Mar 2024 – Abr 2026',
      'exp.e1Loc': 'Niterói, RJ (Híbrido)',
      'exp.e1b1': 'Ministrou cursos de Inglês e Tecnologia para alunos de diferentes perfis.',
      'exp.e1b2': 'Desenvolveu sistemas estruturados de aprendizagem e materiais educacionais apoiados por tecnologia para entrega consistente entre turmas.',
      'exp.e1b3': 'Aplicou pensamento analítico para avaliar continuamente os resultados de aprendizagem e ajustar planos de ensino de forma iterativa.',
      'exp.e2Role': 'Professor de Inglês',
      'exp.e2Period': 'Abr 2021 – Abr 2024',
      'exp.e2Loc': 'Duque de Caxias, RJ (Presencial)',
      'exp.e2b1': 'Ensino de inglês para jovens e adultos no AfroGames, ONG ligada ao grupo AfroReggae, por meio da TLW.',
      'exp.e2b2': 'Manutenção de registros administrativos e formulários de acompanhamento baseados em Google Sheets para apoiar os fluxos operacionais.',
      'exp.e2b3': 'Desenvolvimento de abordagens didáticas adaptadas às necessidades individuais dos alunos em um ambiente comunitário dinâmico.',
      'exp.e3Role': 'Operador de CFTV (CCTV Operator)',
      'exp.e3Company': 'ISS Facility Services (Alocado na Souza Cruz)',
      'exp.e3Period': 'Jan 2001 – Nov 2010',
      'exp.e3Loc': 'Rio de Janeiro, RJ (Presencial)',
      'exp.e3b1': 'Monitoramento de instalações, operação de sistemas eletrônicos de vigilância e cumprimento rigoroso de procedimentos operacionais com alto foco em detalhes.',
      'edu.eyebrow': 'Qualificação',
      'edu.title': 'Formação Acadêmica & Certificações',
      'edu.academicTitle': 'Formação Acadêmica',
      'edu.deg1': 'Bacharelado em Sistemas de Informação',
      'edu.deg1Period': '2024 – Presente',
      'edu.deg2': 'Licenciatura / Bacharelado em História',
      'edu.certTitle': 'Certificações',
      'edu.cert4': 'Desenvolvimento Web (Web Development)',
      'edu.cert5': 'Inglês Avançado (B2/C1)',
      'contact.eyebrow': 'Contato',
      'contact.headline': 'Vamos automatizar processos ou conversar sobre projetos em IA?',
      'contact.copyBtn': 'Copiar e-mail',
      'contact.linkedinPlaceholder': 'Perfil LinkedIn',
      'footer.copy': '© 2026 Deivis Leandro Rosa Azeredo. Todos os direitos reservados.',
    },
    en: {
      'nav.home': 'Home',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'hero.badge': 'Available for AI & Workflow Automation Projects & Opportunities',
      'hero.subtitle': 'AI Workflow Automation & Python Development',
      'hero.role': 'AI Workflow Automation Specialist & Python Developer | Information Systems Student',
      'hero.description': 'Information Systems student specialized in AI workflow automation, combining over 20 years of professional background — marked by strong communication, analytical thinking, and problem solving — with practical development of intelligent pipelines using Python, LLMs, and Generative AI.',
      'hero.ctaProjects': 'View Projects',
      'hero.ctaContact': 'Get in Touch',
      'skills.eyebrow': 'Capabilities',
      'skills.title': 'Skills & Competencies',
      'skills.techTitle': 'Technologies & AI',
      'skills.softTitle': 'Soft Skills',
      'skills.soft1': 'Problem Solving',
      'skills.soft2': 'Analytical Thinking',
      'skills.soft3': 'Clear & Didactic Communication',
      'skills.langTitle': 'Languages',
      'skills.langPt': 'Portuguese',
      'skills.langPtLevel': 'Native',
      'skills.langEn': 'English',
      'skills.langEnLevel': 'Upper-Intermediate / Advanced (B2/C1)',
      'skills.langEs': 'Spanish',
      'skills.langEsLevel': 'Basic',
      'projects.eyebrow': 'Technical Portfolio',
      'projects.title': 'Featured Projects',
      'projects.p1b1': 'End-to-end automation pipeline built in Python that extracts spreadsheet data, validates grammar, and detects duplicate content and plagiarism.',
      'projects.p1b2': 'Applied advanced Prompt Engineering techniques with Large Language Models (Claude and Gemini) to handle complex text-processing logic.',
      'projects.p1b3': 'Automated ingestion, correction, and export of clean datasets, completing full processing in seconds.',
      'projects.p2b1': 'Batch-processing automation workflow that monitors input directories and processes multiple <code>.docx</code> files paragraph by paragraph using the Groq API (Llama 3.3).',
      'projects.p2b2': 'Automated and reliable delivery of refined documents into a dedicated output folder, eliminating repetitive manual handling.',
      'projects.p3Title': 'Wallet Guardian (Guardião da Carteira)',
      'projects.p3b1': 'Consultative Generative AI agent designed to detect banking phishing attempts and social engineering.',
      'projects.p3b2': 'Built as a hands-on project in the DIO Generative AI Bootcamp in partnership with Bradesco, simulating a proactive financial assistant focused on customer digital security.',
      'projects.viewRepo': 'View on GitHub',
      'exp.eyebrow': 'Career',
      'exp.title': 'Professional Experience',
      'exp.e1Role': 'Educational Technology Instructor',
      'exp.e1Period': 'Mar 2024 – Apr 2026',
      'exp.e1Loc': 'Niterói, RJ (Hybrid)',
      'exp.e1b1': 'Delivered English and Technology courses to students with diverse backgrounds.',
      'exp.e1b2': 'Developed structured learning systems and technology-supported educational materials for consistent delivery across classes.',
      'exp.e1b3': 'Applied analytical thinking to continuously evaluate learning outcomes and iteratively refine lesson plans.',
      'exp.e2Role': 'English Teacher',
      'exp.e2Period': 'Apr 2021 – Apr 2024',
      'exp.e2Loc': 'Duque de Caxias, RJ (On-site)',
      'exp.e2b1': 'Taught English to youth and adults at AfroGames, an NGO affiliated with AfroReggae, through TLW.',
      'exp.e2b2': 'Maintained administrative records and tracking forms built on Google Sheets to support operational workflows.',
      'exp.e2b3': 'Developed teaching approaches tailored to individual student needs in a dynamic community environment.',
      'exp.e3Role': 'CCTV Operator',
      'exp.e3Company': 'ISS Facility Services (Assigned to Souza Cruz)',
      'exp.e3Period': 'Jan 2001 – Nov 2010',
      'exp.e3Loc': 'Rio de Janeiro, RJ (On-site)',
      'exp.e3b1': 'Monitored facilities, operated electronic surveillance systems, and strictly followed operational procedures with high attention to detail.',
      'edu.eyebrow': 'Qualifications',
      'edu.title': 'Education & Certifications',
      'edu.academicTitle': 'Academic Background',
      'edu.deg1': 'B.S. in Information Systems',
      'edu.deg1Period': '2024 – Present',
      'edu.deg2': 'Bachelor / Licentiate in History',
      'edu.certTitle': 'Certifications',
      'edu.cert4': 'Web Development',
      'edu.cert5': 'Advanced English (B2/C1)',
      'contact.eyebrow': 'Contact',
      'contact.headline': 'Let’s automate workflows or talk about AI projects?',
      'contact.copyBtn': 'Copy email',
      'contact.linkedinPlaceholder': 'LinkedIn Profile',
      'footer.copy': '© 2026 Deivis Leandro Rosa Azeredo. All rights reserved.',
    },
  };

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'pt' ? 'en' : 'pt';
      document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';

      langToggle.querySelectorAll('.lang-option').forEach((opt) => {
        opt.classList.toggle('active', opt.dataset.lang === currentLang);
      });

      const dict = translations[currentLang];
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
          el.innerHTML = dict[key];
        }
      });
    });
  }

  /* ========================================================================
     6. Portrait Tap Flip Support (Touch Devices)
     ======================================================================== */
  const portraitFrame = document.querySelector('.portrait-frame');
  if (portraitFrame) {
    portraitFrame.addEventListener('click', () => {
      portraitFrame.classList.toggle('is-flipped');
    });
  }
});
