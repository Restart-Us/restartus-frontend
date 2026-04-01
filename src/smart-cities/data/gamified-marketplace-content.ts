export interface GamifiedContent {
    hero: {
        title: string
        subtitle: string
        modelLabel: string
        modelText: string
        validatedLabel: string
        validatedText: string
        engagementLabel: string
        engagementText: string
    }
    overview: {
        title: string
        para1: string
        para2: string
        para3: string
        para4: string
    }
    rewardSystem: {
        title: string
        description: string
        stepLabel: string
        steps: { step: string; description: string }[]
        earnIntro: string
        earnActions: string[]
        unlockIntro: string
        unlockOptions: string[]
        closing: string
    }
    tokenCoin: {
        title: string
    }
    b2b: {
        title: string
        intro: string
        partnerBullets: string[]
        benefitsIntro: string
        benefitsBullets: string[]
        closing: string
    }
    governance: {
        title: string
        intro: string
        bullets: string[]
        closing: string
    }
    provenModel: {
        title: string
        intro: string
        integratesIntro: string
        integrates: string[]
        loopText: string
        loopValue: string
    }
    strategicImpact: {
        title: string
        description: string
        bullets: string[]
    }
    portugal: {
        title: string
        intro: string
        redeemedBullets: string[]
        outcomesIntro: string
        outcomes: string[]
        closing: string
    }
    newCategory: {
        title: string
        para1: string
        para2: string
    }
}

const GAMIFIED_EN: GamifiedContent = {
    hero: {
        title: 'Our Gamified Reward System Marketplace',
        subtitle: 'Driving participation, skills growth, and economic mobility through intelligent incentives.',
        modelLabel: 'Model',
        modelText: 'A closed-loop gamified engagement system that rewards real workforce activity with digital tokens—redeemable within an integrated B2B marketplace.',
        validatedLabel: 'Validated',
        validatedText: '200,000+ stable tokens issued across the Portugal deployment, actively redeemed for training, courses, tools, and services.',
        engagementLabel: 'Engagement Loop',
        engagementText: 'Engage → Learn → Apply → Work → Unlock Value',
    },
    overview: {
        title: 'Overview',
        para1: 'RestartUs has deployed a **gamified engagement system** that rewards real workforce activity with digital points—proven to increase user participation, retention, and progression across the platform.',
        para2: 'More than 200,000+ rewards have been issued through verified actions, and actively redeemed within an integrated **B2B workforce marketplace**, connecting workers with partner companies, training providers, and service organizations.',
        para3: 'This creates a **closed-loop engagement model** where learning, applying, and working translate into tangible value inside the platform.',
        para4: 'This approach is not new in consumer environments—platforms like TikTok, YouTube, airline loyalty programs such as Qantas Frequent Flyer, and retail systems like Woolworths Rewards have demonstrated how **gamified incentives drive consistent engagement at scale**. RestartUs brings this proven model into WorkTech—re-engineered for employment, skills, and workforce systems—and embedded into **JobMod (JM1)**.',
    },
    rewardSystem: {
        title: 'Gamified Reward System',
        description: 'The platform uses a **points-based incentive system** designed to encourage continuous engagement and progression.',
        stepLabel: 'Step',
        steps: [
            { step: 'Earn', description: 'Workers earn stable digital tokens by completing verified workforce actions: job applications, skill assessments, profile completions, training modules, and platform engagement.' },
            { step: 'Engage', description: 'Tokens create a tangible incentive loop that drives continued platform engagement, increasing user retention, profile completeness, and overall workforce data quality.' },
            { step: 'Learn', description: 'Earned tokens unlock access to accredited training programs, vocational courses, and professional development resources offered by official marketplace partners.' },
            { step: 'Work', description: 'Active participation translates into better job matching, higher visibility to employers, and real employment outcomes—closing the loop between incentives and labor market results.' },
        ],
        earnIntro: 'Users earn rewards for verified, outcome-based actions such as:',
        earnActions: [
            'Completing training or certifications',
            'Applying for jobs and attending interviews',
            'Achieving employment milestones',
            'Participating in workforce or education programs',
        ],
        unlockIntro: 'These rewards are not passive—they function as **access keys within the platform**, unlocking:',
        unlockOptions: [
            'Advanced features and AI assistance',
            'Learning pathways and certifications',
            'Partner services and tools',
            'Marketplace offers and opportunities',
        ],
        closing: 'This transforms engagement into progression—where every action moves the user forward.',
    },
    tokenCoin: { title: 'The RestartUs Reward Token' },
    b2b: {
        title: 'B2B Marketplace for Workforce Services',
        intro: 'At its core, the platform operates as a **B2B marketplace ecosystem**, where:',
        partnerBullets: [
            '**Enterprises** offer training, tools, certifications, and employment-related services',
            '**Education providers** distribute accredited programs and upskilling pathways',
            '**Service partners** connect with verified, skills-mapped workforce segments',
        ],
        benefitsIntro: 'Partners benefit from:',
        benefitsBullets: [
            'AI-driven matching to real workforce demand',
            'Access to qualified, verified user profiles',
            'Performance-based engagement tied to outcomes',
        ],
        closing: 'This creates a **demand-led ecosystem**, where services are pulled by user needs—not pushed through ads.',
    },
    governance: {
        title: 'Governance & Institutional Alignment',
        intro: 'While marketplace-driven, the system supports **light-touch participation from governments and institutions**:',
        bullets: [
            'Public agencies can align incentives with national workforce priorities',
            'Programs can reward verified training, employment, and participation outcomes',
            'Governance frameworks can define rules for distribution and access',
        ],
        closing: 'This ensures alignment with policy goals—without limiting innovation or private-sector participation.',
    },
    provenModel: {
        title: 'A Proven Engagement Model, Reimagined for Work',
        intro: 'Consumer platforms have shown that **gamification drives behavior**. RestartUs applies the same mechanics to workforce systems—combined with AI and verified outcomes.',
        integratesIntro: 'Unlike traditional platforms, JobMod (JM1) integrates:',
        integrates: [
            'Autonomous AI guidance',
            'Verified employment and learning actions',
            'Gamified reward mechanics',
            'A live B2B workforce marketplace',
        ],
        loopText: 'This creates a **continuous engagement loop**:',
        loopValue: 'Engage → Learn → Apply → Work → Unlock Value',
    },
    strategicImpact: {
        title: 'Strategic Impact',
        description: 'This model enables:',
        bullets: [
            'Higher workforce participation and retention',
            'Stronger alignment between skills and jobs',
            'Measurable outcomes from training and employment programs',
            'Continuous workforce data and insights',
            'Scalable collaboration between public and private sectors',
        ],
    },
    portugal: {
        title: 'Portugal Use Case — Verified Results',
        intro: 'During deployment in Portugal, the system issued **over 200,000 digital rewarding coins** to platform users that were redeemed for:',
        redeemedBullets: ['training discounts', 'vocational courses', 'users benefits', 'digital tools and services'],
        outcomesIntro: 'Outcomes demonstrated:',
        outcomes: ['**higher engagement and retention**', '**increased job-seeking activity**', '**successful partnerships with providers and local institutions**'],
        closing: 'This validated our solution as a **scalable incentive model** tied to national labor goals.',
    },
    newCategory: {
        title: 'A New Category in WorkTech',
        para1: 'While gamified systems are widely used in consumer platforms—and increasingly explored in AI ecosystems—**no workforce platform has operationalized this model at scale**.',
        para2: 'RestartUs and JobMod introduce a new category: **AI-powered, gamified workforce marketplaces**—where individuals, enterprises, and institutions are aligned through real, measurable progress.',
    },
}

const GAMIFIED_PT: GamifiedContent = {
    hero: {
        title: 'O Nosso Marketplace de Sistema de Recompensas Gamificado',
        subtitle: 'Impulsionando a participação, o crescimento de competências e a mobilidade económica através de incentivos inteligentes.',
        modelLabel: 'Modelo',
        modelText: 'Um sistema de envolvimento gamificado em loop fechado que recompensa a atividade real da força de trabalho com tokens digitais—resgatáveis num marketplace B2B integrado.',
        validatedLabel: 'Validado',
        validatedText: 'Mais de 200.000 tokens estáveis emitidos na implementação em Portugal, ativamente resgatados por formação, cursos, ferramentas e serviços.',
        engagementLabel: 'Loop de Envolvimento',
        engagementText: 'Envolver → Aprender → Aplicar → Trabalhar → Desbloquear Valor',
    },
    overview: {
        title: 'Visão Geral',
        para1: 'A RestartUs implementou um **sistema de envolvimento gamificado** que recompensa a atividade real da força de trabalho com pontos digitais—comprovadamente aumentando a participação, retenção e progressão dos utilizadores na plataforma.',
        para2: 'Mais de 200.000 recompensas foram emitidas através de ações verificadas e ativamente resgatadas num **marketplace B2B de força de trabalho** integrado, conectando trabalhadores com empresas parceiras, fornecedores de formação e organizações de serviços.',
        para3: 'Isto cria um **modelo de envolvimento em loop fechado** onde aprender, candidatar e trabalhar se traduzem em valor tangível dentro da plataforma.',
        para4: 'Esta abordagem não é nova em ambientes de consumo—plataformas como TikTok, YouTube, programas de fidelização de companhias aéreas como o Qantas Frequent Flyer e sistemas de retalho como o Woolworths Rewards demonstraram como os **incentivos gamificados impulsionam um envolvimento consistente à escala**. A RestartUs traz este modelo comprovado para o WorkTech—reengenheirado para emprego, competências e sistemas de força de trabalho—e incorporado no **JobMod (JM1)**.',
    },
    rewardSystem: {
        title: 'Sistema de Recompensas Gamificado',
        description: 'A plataforma utiliza um **sistema de incentivos baseado em pontos** concebido para encorajar o envolvimento e progressão contínuos.',
        stepLabel: 'Etapa',
        steps: [
            { step: 'Ganhar', description: 'Os trabalhadores ganham tokens digitais estáveis ao completar ações verificadas na força de trabalho: candidaturas de emprego, avaliações de competências, conclusões de perfil, módulos de formação e envolvimento na plataforma.' },
            { step: 'Envolver', description: 'Os tokens criam um loop de incentivo tangível que impulsiona o envolvimento contínuo na plataforma, aumentando a retenção dos utilizadores, a completude do perfil e a qualidade geral dos dados da força de trabalho.' },
            { step: 'Aprender', description: 'Os tokens ganhos desbloqueiam o acesso a programas de formação acreditados, cursos profissionais e recursos de desenvolvimento profissional oferecidos por parceiros oficiais do marketplace.' },
            { step: 'Trabalhar', description: 'A participação ativa traduz-se em melhor correspondência de emprego, maior visibilidade para os empregadores e resultados de emprego reais—fechando o loop entre incentivos e resultados do mercado de trabalho.' },
        ],
        earnIntro: 'Os utilizadores ganham recompensas por ações verificadas e baseadas em resultados, como:',
        earnActions: [
            'Completar formação ou certificações',
            'Candidatar-se a empregos e participar em entrevistas',
            'Alcançar marcos de emprego',
            'Participar em programas de força de trabalho ou educação',
        ],
        unlockIntro: 'Estas recompensas não são passivas—funcionam como **chaves de acesso dentro da plataforma**, desbloqueando:',
        unlockOptions: [
            'Funcionalidades avançadas e assistência de IA',
            'Percursos de aprendizagem e certificações',
            'Serviços e ferramentas de parceiros',
            'Ofertas e oportunidades do marketplace',
        ],
        closing: 'Isto transforma o envolvimento em progressão—onde cada ação faz o utilizador avançar.',
    },
    tokenCoin: { title: 'O Token de Recompensa RestartUs' },
    b2b: {
        title: 'Marketplace B2B para Serviços de Força de Trabalho',
        intro: 'Na sua essência, a plataforma opera como um **ecossistema de marketplace B2B**, onde:',
        partnerBullets: [
            '**Empresas** oferecem formação, ferramentas, certificações e serviços relacionados com o emprego',
            '**Fornecedores de educação** distribuem programas acreditados e percursos de upskilling',
            '**Parceiros de serviços** conectam-se com segmentos verificados e mapeados por competências',
        ],
        benefitsIntro: 'Os parceiros beneficiam de:',
        benefitsBullets: [
            'Correspondência orientada por IA com a procura real da força de trabalho',
            'Acesso a perfis de utilizadores qualificados e verificados',
            'Envolvimento baseado em desempenho ligado a resultados',
        ],
        closing: 'Isto cria um **ecossistema liderado pela procura**, onde os serviços são puxados pelas necessidades dos utilizadores—não empurrados através de anúncios.',
    },
    governance: {
        title: 'Governação e Alinhamento Institucional',
        intro: 'Embora orientado pelo mercado, o sistema suporta a **participação leve de governos e instituições**:',
        bullets: [
            'As agências públicas podem alinhar incentivos com as prioridades nacionais da força de trabalho',
            'Os programas podem recompensar formação verificada, emprego e resultados de participação',
            'Os frameworks de governação podem definir regras para distribuição e acesso',
        ],
        closing: 'Isto garante o alinhamento com os objetivos políticos—sem limitar a inovação ou a participação do setor privado.',
    },
    provenModel: {
        title: 'Um Modelo de Envolvimento Comprovado, Reimaginado para o Trabalho',
        intro: 'As plataformas de consumo demonstraram que a **gamificação impulsiona comportamentos**. A RestartUs aplica os mesmos mecanismos aos sistemas de força de trabalho—combinados com IA e resultados verificados.',
        integratesIntro: 'Ao contrário das plataformas tradicionais, o JobMod (JM1) integra:',
        integrates: [
            'Orientação autónoma por IA',
            'Ações verificadas de emprego e aprendizagem',
            'Mecânicas de recompensa gamificadas',
            'Um marketplace B2B de força de trabalho em direto',
        ],
        loopText: 'Isto cria um **loop de envolvimento contínuo**:',
        loopValue: 'Envolver → Aprender → Aplicar → Trabalhar → Desbloquear Valor',
    },
    strategicImpact: {
        title: 'Impacto Estratégico',
        description: 'Este modelo permite:',
        bullets: [
            'Maior participação e retenção da força de trabalho',
            'Alinhamento mais forte entre competências e empregos',
            'Resultados mensuráveis de programas de formação e emprego',
            'Dados e insights contínuos da força de trabalho',
            'Colaboração escalável entre os setores público e privado',
        ],
    },
    portugal: {
        title: 'Caso de Uso Portugal — Resultados Verificados',
        intro: 'Durante a implementação em Portugal, o sistema emitiu **mais de 200.000 moedas de recompensa digital** para utilizadores da plataforma que foram resgatadas por:',
        redeemedBullets: ['descontos em formação', 'cursos profissionais', 'benefícios para utilizadores', 'ferramentas e serviços digitais'],
        outcomesIntro: 'Resultados demonstrados:',
        outcomes: ['**maior envolvimento e retenção**', '**aumento da atividade de procura de emprego**', '**parcerias bem-sucedidas com fornecedores e instituições locais**'],
        closing: 'Isto validou a nossa solução como um **modelo de incentivo escalável** ligado a objetivos laborais nacionais.',
    },
    newCategory: {
        title: 'Uma Nova Categoria no WorkTech',
        para1: 'Embora os sistemas gamificados sejam amplamente utilizados em plataformas de consumo—e cada vez mais explorados em ecossistemas de IA—**nenhuma plataforma de força de trabalho operacionalizou este modelo à escala**.',
        para2: 'A RestartUs e o JobMod introduzem uma nova categoria: **marketplaces de força de trabalho gamificados e impulsionados por IA**—onde indivíduos, empresas e instituições estão alinhados através de progressos reais e mensuráveis.',
    },
}

const GAMIFIED_ES: GamifiedContent = {
    hero: {
        title: 'Nuestro Marketplace de Sistema de Recompensas Gamificado',
        subtitle: 'Impulsando la participación, el crecimiento de habilidades y la movilidad económica a través de incentivos inteligentes.',
        modelLabel: 'Modelo',
        modelText: 'Un sistema de participación gamificado de bucle cerrado que recompensa la actividad laboral real con tokens digitales—canjeables dentro de un marketplace B2B integrado.',
        validatedLabel: 'Validado',
        validatedText: 'Más de 200.000 tokens estables emitidos en el despliegue de Portugal, activamente canjeados por formación, cursos, herramientas y servicios.',
        engagementLabel: 'Bucle de Participación',
        engagementText: 'Participar → Aprender → Aplicar → Trabajar → Desbloquear Valor',
    },
    overview: {
        title: 'Descripción General',
        para1: 'RestartUs ha desplegado un **sistema de participación gamificado** que recompensa la actividad laboral real con puntos digitales—comprobadamente aumenta la participación, retención y progresión de usuarios en la plataforma.',
        para2: 'Más de 200.000 recompensas han sido emitidas a través de acciones verificadas y activamente canjeadas dentro de un **marketplace B2B de fuerza laboral** integrado, conectando trabajadores con empresas socias, proveedores de formación y organizaciones de servicios.',
        para3: 'Esto crea un **modelo de participación de bucle cerrado** donde aprender, aplicar y trabajar se traducen en valor tangible dentro de la plataforma.',
        para4: 'Este enfoque no es nuevo en entornos de consumo—plataformas como TikTok, YouTube, programas de fidelización de aerolíneas como Qantas Frequent Flyer y sistemas de retail como Woolworths Rewards han demostrado cómo los **incentivos gamificados impulsan una participación consistente a escala**. RestartUs trae este modelo probado al WorkTech—rediseñado para empleo, habilidades y sistemas de fuerza laboral—e integrado en **JobMod (JM1)**.',
    },
    rewardSystem: {
        title: 'Sistema de Recompensas Gamificado',
        description: 'La plataforma utiliza un **sistema de incentivos basado en puntos** diseñado para fomentar la participación y progresión continuas.',
        stepLabel: 'Paso',
        steps: [
            { step: 'Ganar', description: 'Los trabajadores ganan tokens digitales estables completando acciones laborales verificadas: solicitudes de empleo, evaluaciones de habilidades, completar perfiles, módulos de formación y participación en la plataforma.' },
            { step: 'Participar', description: 'Los tokens crean un bucle de incentivo tangible que impulsa la participación continua en la plataforma, aumentando la retención de usuarios, la completitud del perfil y la calidad general de los datos laborales.' },
            { step: 'Aprender', description: 'Los tokens ganados desbloquean el acceso a programas de formación acreditados, cursos vocacionales y recursos de desarrollo profesional ofrecidos por socios oficiales del marketplace.' },
            { step: 'Trabajar', description: 'La participación activa se traduce en mejor coincidencia laboral, mayor visibilidad ante empleadores y resultados de empleo reales—cerrando el bucle entre incentivos y resultados del mercado laboral.' },
        ],
        earnIntro: 'Los usuarios ganan recompensas por acciones verificadas y basadas en resultados, como:',
        earnActions: [
            'Completar formación o certificaciones',
            'Solicitar empleos y asistir a entrevistas',
            'Alcanzar hitos de empleo',
            'Participar en programas de fuerza laboral o educación',
        ],
        unlockIntro: 'Estas recompensas no son pasivas—funcionan como **claves de acceso dentro de la plataforma**, desbloqueando:',
        unlockOptions: [
            'Funcionalidades avanzadas y asistencia de IA',
            'Trayectorias de aprendizaje y certificaciones',
            'Servicios y herramientas de socios',
            'Ofertas y oportunidades del marketplace',
        ],
        closing: 'Esto transforma la participación en progresión—donde cada acción hace avanzar al usuario.',
    },
    tokenCoin: { title: 'El Token de Recompensa RestartUs' },
    b2b: {
        title: 'Marketplace B2B para Servicios de Fuerza Laboral',
        intro: 'En su núcleo, la plataforma opera como un **ecosistema de marketplace B2B**, donde:',
        partnerBullets: [
            '**Las empresas** ofrecen formación, herramientas, certificaciones y servicios relacionados con el empleo',
            '**Los proveedores de educación** distribuyen programas acreditados y trayectorias de upskilling',
            '**Los socios de servicios** se conectan con segmentos laborales verificados y mapeados por habilidades',
        ],
        benefitsIntro: 'Los socios se benefician de:',
        benefitsBullets: [
            'Coincidencia impulsada por IA con la demanda laboral real',
            'Acceso a perfiles de usuarios calificados y verificados',
            'Participación basada en rendimiento ligada a resultados',
        ],
        closing: 'Esto crea un **ecosistema liderado por la demanda**, donde los servicios son atraídos por las necesidades de los usuarios—no empujados a través de anuncios.',
    },
    governance: {
        title: 'Gobernanza y Alineación Institucional',
        intro: 'Aunque impulsado por el mercado, el sistema apoya la **participación ligera de gobiernos e instituciones**:',
        bullets: [
            'Las agencias públicas pueden alinear incentivos con las prioridades nacionales de la fuerza laboral',
            'Los programas pueden recompensar la formación verificada, el empleo y los resultados de participación',
            'Los marcos de gobernanza pueden definir reglas para la distribución y el acceso',
        ],
        closing: 'Esto garantiza la alineación con los objetivos políticos—sin limitar la innovación ni la participación del sector privado.',
    },
    provenModel: {
        title: 'Un Modelo de Participación Probado, Reimaginado para el Trabajo',
        intro: 'Las plataformas de consumo han demostrado que la **gamificación impulsa comportamientos**. RestartUs aplica los mismos mecanismos a los sistemas de fuerza laboral—combinados con IA y resultados verificados.',
        integratesIntro: 'A diferencia de las plataformas tradicionales, JobMod (JM1) integra:',
        integrates: [
            'Orientación autónoma de IA',
            'Acciones verificadas de empleo y aprendizaje',
            'Mecánicas de recompensa gamificadas',
            'Un marketplace B2B de fuerza laboral en vivo',
        ],
        loopText: 'Esto crea un **bucle de participación continuo**:',
        loopValue: 'Participar → Aprender → Aplicar → Trabajar → Desbloquear Valor',
    },
    strategicImpact: {
        title: 'Impacto Estratégico',
        description: 'Este modelo permite:',
        bullets: [
            'Mayor participación y retención de la fuerza laboral',
            'Mayor alineación entre habilidades y empleos',
            'Resultados medibles de programas de formación y empleo',
            'Datos e insights continuos de la fuerza laboral',
            'Colaboración escalable entre los sectores público y privado',
        ],
    },
    portugal: {
        title: 'Caso de Uso Portugal — Resultados Verificados',
        intro: 'Durante el despliegue en Portugal, el sistema emitió **más de 200.000 monedas de recompensa digital** a usuarios de la plataforma que fueron canjeadas por:',
        redeemedBullets: ['descuentos en formación', 'cursos vocacionales', 'beneficios para usuarios', 'herramientas y servicios digitales'],
        outcomesIntro: 'Resultados demostrados:',
        outcomes: ['**mayor participación y retención**', '**mayor actividad de búsqueda de empleo**', '**asociaciones exitosas con proveedores e instituciones locales**'],
        closing: 'Esto validó nuestra solución como un **modelo de incentivos escalable** vinculado a los objetivos laborales nacionales.',
    },
    newCategory: {
        title: 'Una Nueva Categoría en WorkTech',
        para1: 'Aunque los sistemas gamificados son ampliamente utilizados en plataformas de consumo—y cada vez más explorados en ecosistemas de IA—**ninguna plataforma laboral ha operacionalizado este modelo a escala**.',
        para2: 'RestartUs y JobMod introducen una nueva categoría: **marketplaces laborales gamificados e impulsados por IA**—donde individuos, empresas e instituciones están alineados a través de un progreso real y medible.',
    },
}

const GAMIFIED_ZH: GamifiedContent = {
    hero: {
        title: '我们的游戏化奖励系统市场',
        subtitle: '通过智能激励机制驱动参与度、技能成长和经济流动性。',
        modelLabel: '模式',
        modelText: '一个闭环游戏化参与系统，以数字代币奖励真实的劳动力活动——可在集成的B2B市场内兑换。',
        validatedLabel: '已验证',
        validatedText: '在葡萄牙部署中发行了超过200,000枚稳定代币，积极兑换用于培训、课程、工具和服务。',
        engagementLabel: '参与循环',
        engagementText: '参与 → 学习 → 应用 → 工作 → 解锁价值',
    },
    overview: {
        title: '概述',
        para1: 'RestartUs已部署了一个**游戏化参与系统**，以数字积分奖励真实的劳动力活动——经证明可提高平台上用户的参与度、留存率和进阶。',
        para2: '超过200,000枚奖励已通过经验证的行为发放，并在集成的**B2B劳动力市场**中积极兑换，将工作者与合作公司、培训提供商和服务机构连接起来。',
        para3: '这创造了一个**闭环参与模式**，学习、申请和工作转化为平台内的切实价值。',
        para4: '这种方法在消费者环境中并不新鲜——TikTok、YouTube、航空公司忠诚计划（如Qantas常飞计划）和零售系统（如Woolworths Rewards）已经证明**游戏化激励如何在规模上驱动持续参与**。RestartUs将这一经过验证的模式引入WorkTech——针对就业、技能和劳动力系统重新设计——并嵌入**JobMod（JM1）**。',
    },
    rewardSystem: {
        title: '游戏化奖励系统',
        description: '该平台使用**基于积分的激励系统**，旨在鼓励持续参与和进阶。',
        stepLabel: '步骤',
        steps: [
            { step: '获得', description: '工作者通过完成经验证的劳动力行为获得稳定数字代币：职位申请、技能评估、个人资料完善、培训模块和平台参与。' },
            { step: '参与', description: '代币创造有形的激励循环，推动平台的持续参与，提高用户留存率、个人资料完整度和整体劳动力数据质量。' },
            { step: '学习', description: '获得的代币解锁了访问认证培训项目、职业课程和官方市场合作伙伴提供的专业发展资源。' },
            { step: '工作', description: '积极参与转化为更好的职位匹配、对雇主更高的可见度和真实的就业结果——关闭激励与劳动力市场结果之间的循环。' },
        ],
        earnIntro: '用户通过以下经验证的、以结果为导向的行为获得奖励：',
        earnActions: [
            '完成培训或认证',
            '申请工作并参加面试',
            '实现就业里程碑',
            '参与劳动力或教育项目',
        ],
        unlockIntro: '这些奖励不是被动的——它们作为**平台内的访问密钥**发挥作用，解锁：',
        unlockOptions: [
            '高级功能和AI辅助',
            '学习路径和认证',
            '合作伙伴服务和工具',
            '市场优惠和机会',
        ],
        closing: '这将参与转化为进阶——每一个行动都让用户向前迈进。',
    },
    tokenCoin: { title: 'RestartUs奖励代币' },
    b2b: {
        title: '劳动力服务B2B市场',
        intro: '从核心来看，该平台作为**B2B市场生态系统**运营，其中：',
        partnerBullets: [
            '**企业**提供培训、工具、认证和就业相关服务',
            '**教育提供商**分发认证项目和技能提升路径',
            '**服务合作伙伴**与经验证的、按技能映射的劳动力细分市场连接',
        ],
        benefitsIntro: '合作伙伴受益于：',
        benefitsBullets: [
            'AI驱动的与真实劳动力需求的匹配',
            '访问经资质认证的用户档案',
            '与成果挂钩的基于绩效的参与',
        ],
        closing: '这创造了一个**需求驱动的生态系统**，服务由用户需求拉动——而非通过广告推送。',
    },
    governance: {
        title: '治理与机构对齐',
        intro: '虽然以市场为驱动，该系统支持**政府和机构的轻度参与**：',
        bullets: [
            '公共机构可以将激励与国家劳动力优先事项对齐',
            '项目可以奖励经验证的培训、就业和参与成果',
            '治理框架可以定义分配和访问规则',
        ],
        closing: '这确保了与政策目标的对齐——同时不限制创新或私营部门参与。',
    },
    provenModel: {
        title: '经过验证的参与模式，为工作重新想象',
        intro: '消费者平台已证明**游戏化驱动行为**。RestartUs将同样的机制应用于劳动力系统——结合AI和经验证的成果。',
        integratesIntro: '与传统平台不同，JobMod（JM1）集成了：',
        integrates: [
            '自主AI指导',
            '经验证的就业和学习行动',
            '游戏化奖励机制',
            '实时B2B劳动力市场',
        ],
        loopText: '这创造了一个**持续参与循环**：',
        loopValue: '参与 → 学习 → 应用 → 工作 → 解锁价值',
    },
    strategicImpact: {
        title: '战略影响',
        description: '这一模式实现了：',
        bullets: [
            '更高的劳动力参与度和留存率',
            '技能与工作之间更强的对齐',
            '培训和就业项目的可衡量成果',
            '持续的劳动力数据和洞察',
            '公共和私营部门之间可扩展的合作',
        ],
    },
    portugal: {
        title: '葡萄牙用例——经验证的成果',
        intro: '在葡萄牙的部署期间，系统向平台用户发放了**超过200,000枚数字奖励代币**，这些代币被兑换用于：',
        redeemedBullets: ['培训折扣', '职业课程', '用户福利', '数字工具和服务'],
        outcomesIntro: '成果展示：',
        outcomes: ['**更高的参与度和留存率**', '**求职活动增加**', '**与提供商和本地机构的成功合作**'],
        closing: '这验证了我们的解决方案是与国家劳动力目标挂钩的**可扩展激励模型**。',
    },
    newCategory: {
        title: 'WorkTech中的新类别',
        para1: '虽然游戏化系统在消费者平台中被广泛使用——并在AI生态系统中越来越多地被探索——但**没有劳动力平台在规模上将这一模式付诸实践**。',
        para2: 'RestartUs和JobMod引入了一个新类别：**AI驱动的游戏化劳动力市场**——个人、企业和机构通过真实、可衡量的进步对齐。',
    },
}

const GAMIFIED_BY_LOCALE: Record<string, GamifiedContent> = {
    en: GAMIFIED_EN,
    pt: GAMIFIED_PT,
    es: GAMIFIED_ES,
    zh: GAMIFIED_ZH,
}

export function getGamifiedContent(locale: string = 'en'): GamifiedContent {
    return GAMIFIED_BY_LOCALE[locale] ?? GAMIFIED_EN
}
