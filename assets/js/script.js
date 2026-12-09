(function () {
  "use strict";

  const HERO_NAME = "Kauã Almeida";

  const REVEAL_SELECTOR = [
    ".section-title",
    ".about-heading > *",
    ".about-text p",
    ".highlights li",
    ".about-code",
    ".timeline-item",
    ".project",
    ".stack-group",
    ".contact-link",
  ].join(", ");
  const REVEAL_STAGGER_MS = 90;
  const REVEAL_MAX_STAGGER_STEPS = 4;

  const COPY_LABEL = { idle: "Copiar celular", done: "Copiado", failed: "Selecione e copie" };
  const COPY_RESET_MS = 2000;

  const translations = {
    "pt-BR": {
      title: "Kauã Almeida · Desenvolvedor de software",
      nav: {
        aria: "Navegação principal",
        about: "Sobre",
        experience: "Experiências",
        projects: "Projetos",
        stack: "Tech Stack",
        contact: "Contato",
      },
      hero: {
        aria: "Kauã Almeida, Desenvolvedor Full Stack",
        badge: "disponível para novos projetos",
        role: "Desenvolvedor Full Stack",
        description: "Construo aplicações web de ponta a ponta: interfaces em React e TypeScript, APIs em Python e dados em PostgreSQL. Meu foco é o front-end, com atenção à experiência de uso.",
        projects: "ver_projetos()",
        contact: "contato()",
        cv: "cv",
        resume: "curriculo.pdf",
      },
      about: {
        title: "Sobre Mim",
        lead: "Sou formado em <b>Ciência da Computação</b> e desenvolvo aplicações web completas, do <b>front-end em React</b> ao <b>back-end e banco de dados</b>. O front-end é onde mais gosto de atuar.",
        description: "Minha trajetória na tecnologia começou pela vontade de criar soluções com código. Trabalho com <b>React</b> e <b>TypeScript</b> no front-end e com <b>Python</b>, <b>Django</b> e <b>Go</b> no back-end, usando <b>PostgreSQL</b> para os dados. Nos meus projetos, como uma plataforma de Service Desk e uma calculadora tributária, cuidei da aplicação inteira, da interface ao banco de dados. Também tive contato com ambiente profissional de TI no estágio de suporte técnico na prefeitura, onde atuei com painéis e interfaces. Fora da programação, gosto de desenhar, games, fotografia e aprender coisas novas.",
        highlight1: "Interfaces responsivas com React e TypeScript",
        highlight2: "APIs e regras de negócio com Python, Django e Go",
        highlight3: "Modelagem e consultas em PostgreSQL",
        highlight4: "Aplicações completas, do front-end ao banco de dados",
        codeAria: "Resumo profissional de Kauã Almeida, desenvolvedor Full Stack formado em Ciência da Computação",
        codeFilename: "sobre.ts",
        codeName: "nome",
        codeRole: "cargo",
        codeRoleValue: '"Desenvolvedor Full Stack"',
        codeEducation: "formacao",
        codeEducationValue: '"Ciência da Computação"',
        codeCompany: "empresa",
        codeCompanyValue: '"TechNova Soluções"',
        codeFocus: "foco",
        codeUserExperience: '"Experiência do usuário"',
        codeResponsiveDesign: '"Design responsivo"',
        codeOutsideWork: "fora_do_codigo",
        codeDrawing: '"desenhos"',
        codePhotography: '"fotografia"',
      },
      experience: {
        title: "Experiências",
        role1: "Estagiário de Suporte Técnico",
        description1: "Suporte técnico aos usuários em ambientes de TI, auxiliando na instalação, configuração e manutenção de equipamentos e softwares. Atuação no desenvolvimento e aprimoramento de painéis e interfaces Front-end.",
        role2: "Jovem Aprendiz",
        description2: "Execução de rotinas operacionais com alto nível de atenção aos detalhes e precisão nas tarefas e Conferência e distribuição de produtos.",
      },
      projects: {
        title: "Projetos",
        description1: "Plataforma de Service Desk para gerenciamento de chamados, monitoramento de máquinas e acesso remoto.",
        name2: "Calculadora Reforma",
        description2: "Calculadora tributária para simulação de impostos e análise de cenários com base nas regras da Reforma Tributária.",
        description3: "Painel de previsão do tempo com busca por cidade e mapas interativos.",
        description4: "E-commerce enxuto com carrinho, pagamentos e painel administrativo.",
      },
      stack: {
        title: "Tech Stack",
        languages: "Linguagens",
        frontend: "Interface",
        backend: "Servidor e dados",
        tools: "Ferramentas",
      },
      contact: { title: "Contato" },
      copy: {
        idle: COPY_LABEL.idle,
        done: COPY_LABEL.done,
        failed: COPY_LABEL.failed,
      },
      footer: { top: "Voltar ao topo" },
      language: { button: "EN", label: "Mudar para inglês" },
    },
    en: {
      title: "Kauã Almeida · Software Developer",
      nav: {
        aria: "Main navigation",
        about: "About",
        experience: "Experience",
        projects: "Projects",
        stack: "Tech Stack",
        contact: "Contact",
      },
      hero: {
        aria: "Kauã Almeida, Full Stack Developer",
        badge: "available for new projects",
        role: "Full Stack Developer",
        description: "I build end-to-end web applications: React and TypeScript interfaces, Python APIs, and PostgreSQL data. My focus is front-end development, with attention to user experience.",
        projects: "view_projects()",
        contact: "contact()",
        cv: "resume",
        resume: "resume.pdf",
      },
      about: {
        title: "About Me",
        lead: "I have a degree in <b>Computer Science</b> and build complete web applications, from <b>React front-end development</b> to the <b>back end and database</b>. Front-end development is where I enjoy working most.",
        description: "My journey in technology started with a desire to create solutions with code. I work with <b>React</b> and <b>TypeScript</b> on the front end and with <b>Python</b>, <b>Django</b>, and <b>Go</b> on the back end, using <b>PostgreSQL</b> for data. In my projects, such as a Service Desk platform and a tax calculator, I handled the entire application, from the interface to the database. I also gained experience in a professional IT environment during my technical support internship at the city hall, where I worked with dashboards and interfaces. Outside programming, I enjoy drawing, gaming, photography, and learning new things.",
        highlight1: "Responsive interfaces with React and TypeScript",
        highlight2: "APIs and business rules with Python, Django, and Go",
        highlight3: "PostgreSQL modeling and queries",
        highlight4: "Complete applications, from front end to database",
        codeAria: "Professional summary of Kauã Almeida, a Full Stack Developer with a degree in Computer Science",
        codeFilename: "about.ts",
        codeName: "name",
        codeRole: "role",
        codeRoleValue: '"Full Stack Developer"',
        codeEducation: "education",
        codeEducationValue: '"Computer Science"',
        codeCompany: "company",
        codeCompanyValue: '"TechNova Soluções"',
        codeFocus: "focus",
        codeUserExperience: '"User experience"',
        codeResponsiveDesign: '"Responsive design"',
        codeOutsideWork: "outside_work",
        codeDrawing: '"drawing"',
        codePhotography: '"photography"',
      },
      experience: {
        title: "Experience",
        role1: "IT Support Intern",
        description1: "Provided technical support to users in IT environments, assisting with the installation, configuration, and maintenance of equipment and software. Also contributed to the development and improvement of dashboards and front-end interfaces.",
        role2: "Apprentice",
        description2: "Carried out operational tasks with close attention to detail and accuracy, including product checking and distribution.",
      },
      projects: {
        title: "Projects",
        description1: "Service desk platform for ticket management, machine monitoring, and remote access.",
        name2: "Tax Reform Calculator",
        description2: "Tax calculator for simulating taxes and analyzing scenarios based on Tax Reform rules.",
        description3: "Weather forecast dashboard with city search and interactive maps.",
        description4: "Lightweight e-commerce platform with a shopping cart, payments, and an admin dashboard.",
      },
      stack: {
        title: "Tech Stack",
        languages: "Languages",
        frontend: "Front end",
        backend: "Back end & data",
        tools: "Tools",
      },
      contact: { title: "Contact" },
      copy: {
        idle: "Copy phone",
        done: "Copied",
        failed: "Select and copy",
      },
      footer: { top: "Back to top" },
      language: { button: "PT", label: "Switch to Portuguese" },
    },
  };

  let currentLanguage = "pt-BR";
  const supportsObserver = "IntersectionObserver" in window;

  function getTranslation(language, key) {
    return key.split(".").reduce((value, part) => value && value[part], translations[language]);
  }

  function setLanguage(language) {
    currentLanguage = language;
    const dictionary = translations[language];
    document.documentElement.lang = language;
    document.title = dictionary.title;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = getTranslation(language, element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = getTranslation(language, element.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", getTranslation(language, element.dataset.i18nAria));
    });

    const toggle = document.getElementById("lang-toggle");
    toggle.textContent = dictionary.language.button;
    toggle.setAttribute("aria-label", dictionary.language.label);
    document.querySelector(".contact-action").textContent = dictionary.copy.idle;
  }

  function setupLanguageToggle() {
    document.getElementById("lang-toggle").addEventListener("click", () => {
      setLanguage(currentLanguage === "pt-BR" ? "en" : "pt-BR");
    });
  }

  function renderLetters(element, text) {
    [...text].forEach((character, index) => {
      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = character === " " ? "\u00a0" : character;
      letter.style.setProperty("--index", index);
      element.appendChild(letter);
    });
  }

  function revealOnScroll() {
    const elements = document.querySelectorAll(REVEAL_SELECTOR);

    elements.forEach((element) => {
      const position = [...element.parentElement.children].indexOf(element);
      element.classList.add("reveal");
      element.style.transitionDelay = `${Math.min(position, REVEAL_MAX_STAGGER_STEPS) * REVEAL_STAGGER_MS}ms`;
    });

    if (!supportsObserver) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    elements.forEach((element) => observer.observe(element));
  }

  function trackScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    let frameRequested = false;

    function update() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
      frameRequested = false;
    }

    window.addEventListener("scroll", () => {
      if (frameRequested) return;
      frameRequested = true;
      requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function highlightActiveNavLink() {
    if (!supportsObserver) return;

    const linkBySectionId = new Map();
    document.querySelectorAll('.site-nav a[href^="#"]').forEach((link) => {
      linkBySectionId.set(link.hash.slice(1), link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
          linkBySectionId.forEach((link) => link.classList.remove("is-active"));
          linkBySectionId.get(entry.target.id).classList.add("is-active");
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    linkBySectionId.forEach((_, sectionId) => {
      const section = document.getElementById(sectionId);
      if (section) observer.observe(section);
    });
  }

  function setupCopyPhone() {
    const button = document.getElementById("copy-phone");
    const label = button.querySelector(".contact-action");

    function showLabel(text, resetAfterMs) {
      label.textContent = text;
      if (resetAfterMs) {
        setTimeout(() => {
          label.textContent = translations[currentLanguage].copy.idle;
        }, resetAfterMs);
      }
    }

    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.phone);
        showLabel(translations[currentLanguage].copy.done, COPY_RESET_MS);
      } catch {
        showLabel(translations[currentLanguage].copy.failed);
      }
    });
  }

  document.documentElement.classList.add("js");
  renderLetters(document.getElementById("hero-name"), HERO_NAME);
  setupLanguageToggle();
  setLanguage(currentLanguage);
  revealOnScroll();
  trackScrollProgress();
  highlightActiveNavLink();
  setupCopyPhone();
})();