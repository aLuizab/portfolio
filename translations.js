// Translations object
const translations = {
    'pt-br': {
        // Navigation
        'nav.about': 'Sobre',
        'nav.experience': 'Experiência',
        'nav.education': 'Educação',
        'nav.projects': 'Projetos',
        'nav.contact': 'Contato',
        'nav.blog': 'Blog',
        
        // Hero Section
        'hero.greeting': 'Olá, eu sou <span class="highlight">Ana Luiza Primo</span>',
        'hero.title': 'SRE & Cloud Engineer',
        'hero.description': 'Especialista em construir e manter sistemas resilientes e escaláveis. Focada em observabilidade, automação e melhores práticas de SRE para garantir alta disponibilidade e performance em ambientes cloud.',
        'hero.contact': 'Entre em Contato',
        'hero.projects': 'Ver Projetos',
        
        // Certifications
        'certifications.title': 'Certificações',
        'certifications.finops': 'FinOps Practitioner',
        'certifications.aws': 'AWS Cloud Practitioner',
        'certifications.oracle': 'Oracle Cloud Infrastructure Foundations',
        'certifications.datadog': 'Datadog Foundation',
        'certifications.sre': 'SRE Trained by Brasil Open Badge',
        
        // About Section
        'about.title': 'Sobre Mim',
        'about.description1': 'Sou uma SRE & Cloud Engineer apaixonada por construir sistemas resilientes e escaláveis. Com experiência em infraestrutura cloud, observabilidade e automação, trabalho para garantir alta disponibilidade e performance em ambientes de produção.',
        'about.description2': 'Minha jornada na tecnologia começou com desenvolvimento e evoluiu para uma especialização em Site Reliability Engineering. Acredito que a confiabilidade é fundamental para o sucesso de qualquer produto digital, e trabalho constantemente para implementar as melhores práticas de SRE e DevOps.',
        'about.stats.experience': 'Anos de Experiência',
        'about.stats.uptime': 'Uptime Médio',
        'about.stats.technologies': 'Tecnologias Cloud',
        
        // Experience Section
        'experience.title': 'Experiência Profissional',
        
        // Education Section
        'education.title': 'Formação Acadêmica',
        
        // Skills Section
        'skills.title': 'Habilidades Técnicas',
        'skills.cloud': 'Cloud Platforms',
        'skills.devops': 'DevOps & SRE',
        'skills.observability': 'Observability',
        'skills.programming': 'Programming',
        
        // Projects Section
        'projects.title': 'Projetos em Destaque',
        'projects.project1.title': 'E-commerce Platform',
        'projects.project1.description': 'Plataforma completa de e-commerce com painel administrativo, sistema de pagamentos e gestão de produtos.',
        'projects.project2.title': 'Task Management App',
        'projects.project2.description': 'Aplicativo de gerenciamento de tarefas com funcionalidades avançadas de organização e colaboração.',
        'projects.project3.title': 'Weather Dashboard',
        'projects.project3.description': 'Dashboard interativo para visualização de dados meteorológicos com gráficos e previsões.',
        
        // Blog Section
        'blog.title': 'Blog & Artigos',
        'blog.description': 'Compartilho conhecimentos sobre SRE, Cloud Engineering, DevOps e as melhores práticas para construir sistemas resilientes e escaláveis.',
        'blog.readMore': 'Ler artigo',
        'blog.viewAll': 'Ver Todos os Artigos',
        'blog.article1.title': 'Implementando SRE: Da Teoria à Prática',
        'blog.article1.description': 'Como implementar práticas de Site Reliability Engineering em organizações de diferentes tamanhos, desde startups até grandes corporações.',
        'blog.article2.title': 'Arquiteturas Cloud Resilientes',
        'blog.article2.description': 'Estratégias para projetar arquiteturas cloud que suportam alta disponibilidade e recuperação rápida de falhas.',
        'blog.article3.title': 'Observabilidade: Além do Monitoramento',
        'blog.article3.description': 'A diferença entre monitoramento tradicional e observabilidade moderna, e como implementar uma estratégia completa.',
        
        // Contact Section
        'contact.title': 'Entre em Contato',
        'contact.subtitle': 'Vamos conversar!',
        'contact.description': 'Estou sempre aberta a novas oportunidades e projetos interessantes. Entre em contato comigo!',
        'contact.email': 'Email',
        'contact.linkedin': 'LinkedIn',
        'contact.github': 'GitHub',
        'contact.form.name': 'Seu Nome',
        'contact.form.email': 'Seu Email',
        'contact.form.subject': 'Assunto',
        'contact.form.message': 'Sua Mensagem',
        'contact.form.send': 'Enviar Mensagem',
        
        // Footer
        'footer.rights': 'Todos os direitos reservados.'
    },
    
    'en-us': {
        // Navigation
        'nav.about': 'About',
        'nav.experience': 'Experience',
        'nav.education': 'Education',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'nav.blog': 'Blog',
        
        // Hero Section
        'hero.greeting': 'Hello, I\'m <span class="highlight">Ana Luiza Primo</span>',
        'hero.title': 'SRE & Cloud Engineer',
        'hero.description': 'Specialist in building and maintaining resilient and scalable systems. Focused on observability, automation, and SRE best practices to ensure high availability and performance in cloud environments.',
        'hero.contact': 'Get In Touch',
        'hero.projects': 'View Projects',
        
        // Certifications
        'certifications.title': 'Certifications',
        'certifications.finops': 'FinOps Practitioner',
        'certifications.aws': 'AWS Cloud Practitioner',
        'certifications.oracle': 'Oracle Cloud Infrastructure Foundations',
        'certifications.datadog': 'Datadog Foundation',
        'certifications.sre': 'SRE Trained by Brasil Open Badge',
        
        // About Section
        'about.title': 'About Me',
        'about.description1': 'I\'m an SRE & Cloud Engineer passionate about building resilient and scalable systems. With experience in cloud infrastructure, observability, and automation, I work to ensure high availability and performance in production environments.',
        'about.description2': 'My journey in technology started with development and evolved into a specialization in Site Reliability Engineering. I believe reliability is fundamental to the success of any digital product, and I constantly work to implement SRE and DevOps best practices.',
        'about.stats.experience': 'Years of Experience',
        'about.stats.uptime': 'Average Uptime',
        'about.stats.technologies': 'Cloud Technologies',
        
        // Experience Section
        'experience.title': 'Professional Experience',
        
        // Education Section
        'education.title': 'Education & Certifications',
        
        // Skills Section
        'skills.title': 'Technical Skills',
        'skills.cloud': 'Cloud Platforms',
        'skills.devops': 'DevOps & SRE',
        'skills.observability': 'Observability',
        'skills.programming': 'Programming',
        
        // Projects Section
        'projects.title': 'Featured Projects',
        'projects.project1.title': 'E-commerce Platform',
        'projects.project1.description': 'Complete e-commerce platform with administrative panel, payment system, and product management.',
        'projects.project2.title': 'Task Management App',
        'projects.project2.description': 'Task management application with advanced organization and collaboration features.',
        'projects.project3.title': 'Weather Dashboard',
        'projects.project3.description': 'Interactive dashboard for weather data visualization with charts and forecasts.',
        
        // Blog Section
        'blog.title': 'Blog & Articles',
        'blog.description': 'I share knowledge about SRE, Cloud Engineering, DevOps, and best practices for building resilient and scalable systems.',
        'blog.readMore': 'Read article',
        'blog.viewAll': 'View All Articles',
        'blog.article1.title': 'Implementing SRE: From Theory to Practice',
        'blog.article1.description': 'How to implement Site Reliability Engineering practices in organizations of different sizes, from startups to large corporations.',
        'blog.article2.title': 'Resilient Cloud Architectures',
        'blog.article2.description': 'Strategies for designing cloud architectures that support high availability and rapid failure recovery.',
        'blog.article3.title': 'Observability: Beyond Monitoring',
        'blog.article3.description': 'The difference between traditional monitoring and modern observability, and how to implement a complete strategy.',
        
        // Contact Section
        'contact.title': 'Get In Touch',
        'contact.subtitle': 'Let\'s talk!',
        'contact.description': 'I\'m always open to new opportunities and interesting projects. Get in touch with me!',
        'contact.email': 'Email',
        'contact.linkedin': 'LinkedIn',
        'contact.github': 'GitHub',
        'contact.form.name': 'Your Name',
        'contact.form.email': 'Your Email',
        'contact.form.subject': 'Subject',
        'contact.form.message': 'Your Message',
        'contact.form.send': 'Send Message',
        
        // Footer
        'footer.rights': 'All rights reserved.'
    }
};

// Current language
let currentLanguage = 'pt-br';

// Language switching functionality
function switchLanguage(lang) {
    currentLanguage = lang;
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });
    
    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.dataset.translate;
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    
    // Update title attributes for certifications
    document.querySelectorAll('[data-translate-title]').forEach(element => {
        const key = element.dataset.translateTitle;
        if (translations[lang] && translations[lang][key]) {
            element.setAttribute('title', translations[lang][key]);
        }
    });
    
    // Update navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            const section = href.substring(1);
            const key = `nav.${section}`;
            if (translations[lang] && translations[lang][key]) {
                link.textContent = translations[lang][key];
            }
        } else if (href.includes('blog.html')) {
            if (translations[lang] && translations[lang]['nav.blog']) {
                link.textContent = translations[lang]['nav.blog'];
            }
        }
    });
    
    // Update placeholders for form inputs
    const nameInput = document.querySelector('input[name="name"]');
    const emailInput = document.querySelector('input[name="email"]');
    const subjectInput = document.querySelector('input[name="subject"]');
    const messageTextarea = document.querySelector('textarea[name="message"]');
    const submitButton = document.querySelector('.contact-form .btn-primary');
    
    if (nameInput && translations[lang]['contact.form.name']) {
        nameInput.placeholder = translations[lang]['contact.form.name'];
    }
    if (emailInput && translations[lang]['contact.form.email']) {
        emailInput.placeholder = translations[lang]['contact.form.email'];
    }
    if (subjectInput && translations[lang]['contact.form.subject']) {
        subjectInput.placeholder = translations[lang]['contact.form.subject'];
    }
    if (messageTextarea && translations[lang]['contact.form.message']) {
        messageTextarea.placeholder = translations[lang]['contact.form.message'];
    }
    if (submitButton && translations[lang]['contact.form.send']) {
        submitButton.textContent = translations[lang]['contact.form.send'];
    }
    
    // Update contact section labels
    document.querySelectorAll('.contact-item h4').forEach((label, index) => {
        const keys = ['contact.email', 'contact.linkedin', 'contact.github'];
        if (keys[index] && translations[lang][keys[index]]) {
            label.textContent = translations[lang][keys[index]];
        }
    });
    
    // Update blog section
    const blogIntro = document.querySelector('.blog-intro');
    if (blogIntro && translations[lang]['blog.description']) {
        blogIntro.textContent = translations[lang]['blog.description'];
    }
    
    const blogCtaButton = document.querySelector('.blog-cta .btn');
    if (blogCtaButton && translations[lang]['blog.viewAll']) {
        blogCtaButton.innerHTML = `<i class="fas fa-book-open"></i> ${translations[lang]['blog.viewAll']}`;
    }
    
    // Update read more links
    document.querySelectorAll('.blog-read-more').forEach(link => {
        if (translations[lang]['blog.readMore']) {
            link.innerHTML = `${translations[lang]['blog.readMore']} <i class="fas fa-arrow-right"></i>`;
        }
    });
    
    // Save language preference
    localStorage.setItem('preferred-language', lang);
    
    // Update page language attribute
    document.documentElement.lang = lang;
}

// Initialize language system
function initializeLanguage() {
    // Check for saved language preference
    const savedLang = localStorage.getItem('preferred-language');
    const browserLang = navigator.language.toLowerCase();
    
    // Determine initial language
    let initialLang = 'pt-br'; // default
    if (savedLang && translations[savedLang]) {
        initialLang = savedLang;
    } else if (browserLang.startsWith('en')) {
        initialLang = 'en-us';
    }
    
    // Apply initial language
    switchLanguage(initialLang);
    
    // Add event listeners to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchLanguage(btn.dataset.lang);
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeLanguage);

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, switchLanguage };
}
