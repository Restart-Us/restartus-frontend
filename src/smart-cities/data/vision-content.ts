export interface VisionContent {
    hero: {
        title: string
        subtitle: string
        para1: string
        para1Bold: string
        para2: string
    }
    newEra: {
        title: string
        para1: string
        para1Bold: string
        para2: string
        para3: string
        para3Bold: string
        para4: string
        para4Bold: string
    }
    principles: {
        title: string
        items: { number: string; title: string; description: string }[]
    }
    masParadigm: {
        title: string
        intro: string
        introStrong: string
        frameworkIntro: string
        frameworkBullets: string[]
        livingText: string
        livingStrong: string
        shiftIntro: string
        shiftBullets: string[]
        closing: string
        closingStrong: string
    }
    globalScale: {
        title: string
        para1: string
        para2: string
        para3: string
    }
    shapingFuture: {
        title: string
        intro: string
        longTermIntro: string
        longTermBullets: string[]
        closingLine1: string
        closingLine2: string
    }
    ourHorizon: {
        title: string
        para1: string
        para1Strong: string
        para2: string
    }
    closingCta: {
        line1: string
        line2: string
    }
}

const VISION_EN: VisionContent = {
    hero: {
        title: 'Our Vision',
        subtitle: 'Shaping the Future of Work with AI, Data, and Digital Governance',
        para1: 'We are operating in a world where 73% of humanity (6.04B people) is online. More importantly, there is a core engine of ',
        para1Bold: '3.2 billion connected, active workers',
        para2: 'This is not a connectivity milestone. It is the foundation for a new global workforce system.',
    },
    newEra: {
        title: 'A New Era of Workforce Infrastructure',
        para1: 'RestartUs is building the next generation of workforce infrastructure: intelligent, autonomous, and globally interconnected. At the core of this transformation is a continuously evolving ',
        para1Bold: 'Multi-Agent System (MAS)',
        para2: 'This system does not simply digitise employment—it redefines it.',
        para3: 'By integrating autonomous intelligence, real-time data flows, and agentic orchestration, RestartUs enables nations and organisations to ',
        para3Bold: 'predict, simulate, and actively shape workforce dynamics',
        para4: 'Our vision goes beyond digital transformation. It establishes ',
        para4Bold: 'workforce sovereignty',
    },
    principles: {
        title: 'Strategic Principles Guiding Our Vision',
        items: [
            {
                number: '1',
                title: 'Autonomous Intelligence at Scale',
                description:
                    'Our MAS architecture is engineered to act, not just analyse—coordinating employment pathways, simulating economic scenarios, and executing workforce strategies across systems in real time.',
            },
            {
                number: '2',
                title: 'Data-Driven Decision Sovereignty',
                description:
                    'We unify fragmented labour and skills data into continuous intelligence layers, enabling governments and enterprises to operate with precision, foresight, and measurable outcomes.',
            },
            {
                number: '3',
                title: 'Universal Workforce Enablement',
                description:
                    'From advanced digital economies to low-connectivity environments, our platforms ensure inclusive access—bridging formal and informal labour markets through adaptive, AI-driven interfaces.',
            },
            {
                number: '4',
                title: 'Circular Economic Value Systems',
                description:
                    'Through tokenised incentives and gamified engagement, we align workforce participation with real economic outcomes—creating self-reinforcing systems of productivity, learning, and mobility.',
            },
        ],
    },
    masParadigm: {
        title: 'A Disruptive MAS Paradigm for Work',
        intro: 'RestartUs is actively shaping a ',
        introStrong: 'new class of AI systems dedicated entirely to work',
        frameworkIntro: 'Our MAS framework introduces:',
        frameworkBullets: [
            'Autonomous agents specialised in employment, skills, and economic modelling',
            'Continuous orchestration between citizens, enterprises, and institutions',
            'Real-time adaptation to labour demand, policy shifts, and market signals',
        ],
        livingText: 'This creates a ',
        livingStrong: 'living workforce system',
        shiftIntro: 'The result is a structural shift:',
        shiftBullets: [
            'From job search → to AI-orchestrated employment',
            'From static policy → to adaptive governance systems',
            'From fragmented tools → to unified, intelligent infrastructure',
        ],
        closing: 'This is the technological foundation of the ',
        closingStrong: 'Future of Work',
    },
    globalScale: {
        title: 'Global Scale, Local Impact',
        para1:
            'RestartUs combines national policy alignment with scalable infrastructure, validated through deployments in Portugal and Angola. These implementations demonstrate how MAS-driven systems can operate across diverse economic and demographic conditions.',
        para2:
            'Our next strategic frontier is China—where large-scale digital ecosystems, AI-driven governance, and workforce modernisation create a unique environment to scale autonomous labour intelligence.',
        para3:
            'Through interoperable systems and cross-border frameworks, we are enabling a globally connected workforce infrastructure with local adaptability.',
    },
    shapingFuture: {
        title: 'Shaping the Future of Work Together',
        intro: 'RestartUs is not a single platform—it is a foundational layer for intelligent workforce ecosystems.',
        longTermIntro: 'Our long-term vision includes:',
        longTermBullets: [
            'Global workforce intelligence networks across countries and industries',
            'AI-driven policy engines for economic and social planning',
            'Scalable, sovereign digital infrastructures for labour systems',
        ],
        closingLine1: 'We are defining a new category:',
        closingLine2: 'AI-native workforce infrastructure powered by Multi-Agent Systems.',
    },
    ourHorizon: {
        title: 'Our Horizon',
        para1: 'As we expand into new strategic markets, RestartUs continues to evolve a ',
        para1Strong: 'modular ecosystem of solutions',
        para2:
            'Our next phase focuses on scaling across high-growth and digitally advancing regions, where workforce modernisation, AI adoption, and public–private collaboration are accelerating. This expansion will establish a globally connected, AI-orchestrated workforce ecosystem—where governments, enterprises, and institutions operate on a shared intelligence layer to drive employment, skills development, and economic growth.',
    },
    closingCta: {
        line1: 'A New Era of Workforce Infrastructure.',
        line2: 'Orchestrating the Future of Work.',
    },
}

const VISION_PT: VisionContent = {
    hero: {
        title: 'A Nossa Visão',
        subtitle: 'Moldando o Futuro do Trabalho com IA, Dados e Governação Digital',
        para1: 'Vivemos num mundo onde 73% da humanidade (6,04 mil milhões de pessoas) está online. Mais importante ainda, existe um motor central de ',
        para1Bold: '3,2 mil milhões de trabalhadores conectados e ativos',
        para2: 'Isto não é apenas um marco de conectividade. É a base para um novo sistema global de força de trabalho.',
    },
    newEra: {
        title: 'Uma Nova Era de Infraestrutura para a Força de Trabalho',
        para1: 'A RestartUs está a construir a próxima geração de infraestrutura de força de trabalho: inteligente, autónoma e globalmente interligada. No cerne desta transformação está um ',
        para1Bold: 'Sistema Multi-Agente (MAS)',
        para2: 'Este sistema não se limita a digitalizar o emprego—redefine-o.',
        para3: 'Ao integrar inteligência autónoma, fluxos de dados em tempo real e orquestração agêntica, a RestartUs permite que nações e organizações ',
        para3Bold: 'prevejam, simulem e moldem ativamente as dinâmicas da força de trabalho',
        para4: 'A nossa visão vai além da transformação digital. Estabelece a ',
        para4Bold: 'soberania da força de trabalho',
    },
    principles: {
        title: 'Princípios Estratégicos que Guiam a Nossa Visão',
        items: [
            {
                number: '1',
                title: 'Inteligência Autónoma à Escala',
                description:
                    'A nossa arquitetura MAS é concebida para agir, não apenas analisar—coordenando percursos de emprego, simulando cenários económicos e executando estratégias de força de trabalho em tempo real.',
            },
            {
                number: '2',
                title: 'Soberania de Decisão Baseada em Dados',
                description:
                    'Unificamos dados fragmentados de trabalho e competências em camadas de inteligência contínua, permitindo que governos e empresas operem com precisão, visão prospetiva e resultados mensuráveis.',
            },
            {
                number: '3',
                title: 'Capacitação Universal da Força de Trabalho',
                description:
                    'Das economias digitais avançadas aos ambientes de baixa conectividade, as nossas plataformas garantem acesso inclusivo—aproximando os mercados de trabalho formal e informal através de interfaces adaptativas orientadas por IA.',
            },
            {
                number: '4',
                title: 'Sistemas de Valor Económico Circular',
                description:
                    'Através de incentivos tokenizados e envolvimento gamificado, alinhamos a participação na força de trabalho com resultados económicos reais—criando sistemas auto-reforçantes de produtividade, aprendizagem e mobilidade.',
            },
        ],
    },
    masParadigm: {
        title: 'Um Paradigma MAS Disruptivo para o Trabalho',
        intro: 'A RestartUs está a moldar ativamente uma ',
        introStrong: 'nova classe de sistemas de IA dedicada inteiramente ao trabalho',
        frameworkIntro: 'A nossa framework MAS introduz:',
        frameworkBullets: [
            'Agentes autónomos especializados em emprego, competências e modelação económica',
            'Orquestração contínua entre cidadãos, empresas e instituições',
            'Adaptação em tempo real à procura de trabalho, mudanças de políticas e sinais de mercado',
        ],
        livingText: 'Isto cria um ',
        livingStrong: 'sistema de força de trabalho vivo',
        shiftIntro: 'O resultado é uma mudança estrutural:',
        shiftBullets: [
            'Da pesquisa de emprego → para o emprego orquestrado por IA',
            'Das políticas estáticas → para sistemas de governação adaptativa',
            'Das ferramentas fragmentadas → para infraestrutura unificada e inteligente',
        ],
        closing: 'Esta é a base tecnológica do ',
        closingStrong: 'Futuro do Trabalho',
    },
    globalScale: {
        title: 'Escala Global, Impacto Local',
        para1:
            'A RestartUs combina o alinhamento com políticas nacionais com infraestrutura escalável, validada através de implementações em Portugal e Angola. Estas implementações demonstram como os sistemas orientados por MAS podem operar em condições económicas e demográficas diversas.',
        para2:
            'A nossa próxima fronteira estratégica é a China—onde os ecossistemas digitais de grande escala, a governação orientada por IA e a modernização da força de trabalho criam um ambiente único para escalar a inteligência laboral autónoma.',
        para3:
            'Através de sistemas interoperáveis e frameworks transfronteiriços, estamos a criar uma infraestrutura de força de trabalho globalmente conectada com adaptabilidade local.',
    },
    shapingFuture: {
        title: 'Moldar Juntos o Futuro do Trabalho',
        intro: 'A RestartUs não é uma plataforma singular—é uma camada fundamental para ecossistemas inteligentes de força de trabalho.',
        longTermIntro: 'A nossa visão a longo prazo inclui:',
        longTermBullets: [
            'Redes globais de inteligência laboral entre países e indústrias',
            'Motores de políticas orientados por IA para planeamento económico e social',
            'Infraestruturas digitais soberanas e escaláveis para sistemas laborais',
        ],
        closingLine1: 'Estamos a definir uma nova categoria:',
        closingLine2: 'Infraestrutura de força de trabalho nativa em IA, impulsionada por Sistemas Multi-Agente.',
    },
    ourHorizon: {
        title: 'O Nosso Horizonte',
        para1: 'À medida que nos expandimos para novos mercados estratégicos, a RestartUs continua a desenvolver um ',
        para1Strong: 'ecossistema modular de soluções',
        para2:
            'A nossa próxima fase foca-se na expansão para regiões de alto crescimento e avanço digital, onde a modernização da força de trabalho, a adoção de IA e a colaboração público-privada estão a acelerar. Esta expansão estabelecerá um ecossistema de força de trabalho globalmente conectado e orquestrado por IA—onde governos, empresas e instituições operam numa camada de inteligência partilhada para impulsionar o emprego, o desenvolvimento de competências e o crescimento económico.',
    },
    closingCta: {
        line1: 'Uma Nova Era de Infraestrutura para a Força de Trabalho.',
        line2: 'Orquestrando o Futuro do Trabalho.',
    },
}

const VISION_ES: VisionContent = {
    hero: {
        title: 'Nuestra Visión',
        subtitle: 'Moldeando el Futuro del Trabajo con IA, Datos y Gobernanza Digital',
        para1: 'Operamos en un mundo donde el 73% de la humanidad (6.04 mil millones de personas) está en línea. Más importante aún, existe un motor central de ',
        para1Bold: '3.200 millones de trabajadores conectados y activos',
        para2: 'Este no es un simple hito de conectividad. Es la base para un nuevo sistema global de fuerza laboral.',
    },
    newEra: {
        title: 'Una Nueva Era de Infraestructura para la Fuerza Laboral',
        para1: 'RestartUs está construyendo la próxima generación de infraestructura para la fuerza laboral: inteligente, autónoma e interconectada globalmente. En el núcleo de esta transformación se encuentra un ',
        para1Bold: 'Sistema Multi-Agente (MAS)',
        para2: 'Este sistema no simplemente digitaliza el empleo—lo redefine.',
        para3: 'Al integrar inteligencia autónoma, flujos de datos en tiempo real y orquestación agéntica, RestartUs permite a naciones y organizaciones ',
        para3Bold: 'predecir, simular y dar forma activamente a las dinámicas de la fuerza laboral',
        para4: 'Nuestra visión va más allá de la transformación digital. Establece la ',
        para4Bold: 'soberanía de la fuerza laboral',
    },
    principles: {
        title: 'Principios Estratégicos que Guían Nuestra Visión',
        items: [
            {
                number: '1',
                title: 'Inteligencia Autónoma a Escala',
                description:
                    'Nuestra arquitectura MAS está diseñada para actuar, no solo analizar—coordinando trayectorias de empleo, simulando escenarios económicos y ejecutando estrategias de fuerza laboral en tiempo real.',
            },
            {
                number: '2',
                title: 'Soberanía de Decisiones Basada en Datos',
                description:
                    'Unificamos datos fragmentados de trabajo y habilidades en capas de inteligencia continua, permitiendo a gobiernos y empresas operar con precisión, previsión y resultados medibles.',
            },
            {
                number: '3',
                title: 'Habilitación Universal de la Fuerza Laboral',
                description:
                    'Desde economías digitales avanzadas hasta entornos de baja conectividad, nuestras plataformas garantizan acceso inclusivo—uniendo los mercados laborales formales e informales a través de interfaces adaptativas impulsadas por IA.',
            },
            {
                number: '4',
                title: 'Sistemas de Valor Económico Circular',
                description:
                    'A través de incentivos tokenizados y participación gamificada, alineamos la participación de la fuerza laboral con resultados económicos reales—creando sistemas autorreforzantes de productividad, aprendizaje y movilidad.',
            },
        ],
    },
    masParadigm: {
        title: 'Un Paradigma MAS Disruptivo para el Trabajo',
        intro: 'RestartUs está moldeando activamente una ',
        introStrong: 'nueva clase de sistemas de IA dedicada enteramente al trabajo',
        frameworkIntro: 'Nuestro framework MAS introduce:',
        frameworkBullets: [
            'Agentes autónomos especializados en empleo, habilidades y modelado económico',
            'Orquestación continua entre ciudadanos, empresas e instituciones',
            'Adaptación en tiempo real a la demanda laboral, cambios de política y señales del mercado',
        ],
        livingText: 'Esto crea un ',
        livingStrong: 'sistema de fuerza laboral vivo',
        shiftIntro: 'El resultado es un cambio estructural:',
        shiftBullets: [
            'De la búsqueda de empleo → al empleo orquestado por IA',
            'De las políticas estáticas → a los sistemas de gobernanza adaptativa',
            'De las herramientas fragmentadas → a la infraestructura unificada e inteligente',
        ],
        closing: 'Esta es la base tecnológica del ',
        closingStrong: 'Futuro del Trabajo',
    },
    globalScale: {
        title: 'Escala Global, Impacto Local',
        para1:
            'RestartUs combina la alineación con políticas nacionales con infraestructura escalable, validada a través de despliegues en Portugal y Angola. Estas implementaciones demuestran cómo los sistemas impulsados por MAS pueden operar en diversas condiciones económicas y demográficas.',
        para2:
            'Nuestra próxima frontera estratégica es China—donde los ecosistemas digitales a gran escala, la gobernanza impulsada por IA y la modernización de la fuerza laboral crean un entorno único para escalar la inteligencia laboral autónoma.',
        para3:
            'A través de sistemas interoperables y marcos transfronterizos, estamos habilitando una infraestructura de fuerza laboral globalmente conectada con adaptabilidad local.',
    },
    shapingFuture: {
        title: 'Dando Forma Juntos al Futuro del Trabajo',
        intro: 'RestartUs no es una plataforma única—es una capa fundamental para ecosistemas inteligentes de fuerza laboral.',
        longTermIntro: 'Nuestra visión a largo plazo incluye:',
        longTermBullets: [
            'Redes globales de inteligencia laboral entre países e industrias',
            'Motores de políticas impulsados por IA para la planificación económica y social',
            'Infraestructuras digitales soberanas y escalables para los sistemas laborales',
        ],
        closingLine1: 'Estamos definiendo una nueva categoría:',
        closingLine2: 'Infraestructura laboral nativa de IA, impulsada por Sistemas Multi-Agente.',
    },
    ourHorizon: {
        title: 'Nuestro Horizonte',
        para1: 'A medida que nos expandimos a nuevos mercados estratégicos, RestartUs continúa evolucionando un ',
        para1Strong: 'ecosistema modular de soluciones',
        para2:
            'Nuestra próxima fase se enfoca en escalar en regiones de alto crecimiento y avance digital, donde la modernización de la fuerza laboral, la adopción de IA y la colaboración público-privada se están acelerando. Esta expansión establecerá un ecosistema de fuerza laboral globalmente conectado y orquestado por IA—donde gobiernos, empresas e instituciones operen en una capa de inteligencia compartida para impulsar el empleo, el desarrollo de habilidades y el crecimiento económico.',
    },
    closingCta: {
        line1: 'Una Nueva Era de Infraestructura para la Fuerza Laboral.',
        line2: 'Orquestando el Futuro del Trabajo.',
    },
}

const VISION_ZH: VisionContent = {
    hero: {
        title: '我们的愿景',
        subtitle: '以人工智能、数据和数字治理塑造工作的未来',
        para1: '我们生活在一个73%的人类（60.4亿人）已经上网的世界。更重要的是，有一个由',
        para1Bold: '32亿活跃互联工作者',
        para2: '这不仅仅是一个连接里程碑。这是新型全球劳动力体系的基础。',
    },
    newEra: {
        title: '劳动力基础设施的新纪元',
        para1: 'RestartUs正在构建下一代劳动力基础设施：智能化、自主化、全球互联。这一变革的核心是持续进化的',
        para1Bold: '多智能体系统（MAS）',
        para2: '这个系统不仅仅是将就业数字化——它重新定义了就业。',
        para3: '通过整合自主智能、实时数据流和智能体编排，RestartUs使国家和组织能够',
        para3Bold: '预测、模拟并主动塑造劳动力动态',
        para4: '我们的愿景超越了数字化转型。它建立了',
        para4Bold: '劳动力主权',
    },
    principles: {
        title: '指导我们愿景的战略原则',
        items: [
            {
                number: '1',
                title: '规模化自主智能',
                description:
                    '我们的MAS架构设计用于行动，而非仅仅分析——实时协调就业路径、模拟经济场景，并在各系统间执行劳动力战略。',
            },
            {
                number: '2',
                title: '数据驱动的决策主权',
                description:
                    '我们将碎片化的劳动力和技能数据统一整合为持续性智能层，使政府和企业能够以精准、前瞻性和可衡量的成果来运营。',
            },
            {
                number: '3',
                title: '全民劳动力赋能',
                description:
                    '从高度发达的数字经济体到低连接性环境，我们的平台通过AI驱动的自适应界面确保包容性接入——弥合正式与非正式劳动力市场之间的鸿沟。',
            },
            {
                number: '4',
                title: '循环经济价值体系',
                description:
                    '通过代币化激励和游戏化参与机制，我们将劳动力参与与实际经济成果对齐——创建生产力、学习和流动性的自我强化系统。',
            },
        ],
    },
    masParadigm: {
        title: '颠覆性的工作MAS范式',
        intro: 'RestartUs正在积极塑造',
        introStrong: '完全专注于工作的新型AI系统',
        frameworkIntro: '我们的MAS框架引入了：',
        frameworkBullets: [
            '专注于就业、技能和经济建模的自主智能体',
            '公民、企业和机构之间的持续编排',
            '对劳动力需求、政策变化和市场信号的实时适应',
        ],
        livingText: '这创造了一个',
        livingStrong: '活态劳动力系统',
        shiftIntro: '结果是结构性转变：',
        shiftBullets: [
            '从求职 → 到AI编排的就业',
            '从静态政策 → 到自适应治理系统',
            '从碎片化工具 → 到统一智能基础设施',
        ],
        closing: '这是',
        closingStrong: '工作未来',
    },
    globalScale: {
        title: '全球规模，本地影响',
        para1:
            'RestartUs将国家政策对齐与可扩展基础设施相结合，通过在葡萄牙和安哥拉的部署得到验证。这些实施案例展示了MAS驱动系统如何在不同经济和人口条件下运作。',
        para2:
            '我们下一个战略前沿是中国——大规模数字生态系统、AI驱动的治理以及劳动力现代化为扩展自主劳动力智能创造了独特环境。',
        para3:
            '通过互操作系统和跨境框架，我们正在构建具有本地适应性的全球互联劳动力基础设施。',
    },
    shapingFuture: {
        title: '共同塑造工作的未来',
        intro: 'RestartUs不是单一平台——它是智能劳动力生态系统的基础层。',
        longTermIntro: '我们的长期愿景包括：',
        longTermBullets: [
            '跨国家和行业的全球劳动力智能网络',
            '用于经济和社会规划的AI驱动政策引擎',
            '面向劳动力系统的可扩展主权数字基础设施',
        ],
        closingLine1: '我们正在定义一个新类别：',
        closingLine2: '由多智能体系统驱动的AI原生劳动力基础设施。',
    },
    ourHorizon: {
        title: '我们的愿景地平线',
        para1: '随着我们拓展到新的战略市场，RestartUs持续演进',
        para1Strong: '模块化解决方案生态系统',
        para2:
            '我们的下一阶段专注于在高增长和数字化推进的地区扩展，这些地区的劳动力现代化、AI采用和公私合作正在加速。这一扩张将建立一个全球互联的AI编排劳动力生态系统——政府、企业和机构在共享智能层上运营，以推动就业、技能发展和经济增长。',
    },
    closingCta: {
        line1: '劳动力基础设施的新纪元。',
        line2: '编排工作的未来。',
    },
}

const VISION_BY_LOCALE: Record<string, VisionContent> = {
    en: VISION_EN,
    pt: VISION_PT,
    es: VISION_ES,
    zh: VISION_ZH,
}

export function getVisionContent(locale: string = 'en'): VisionContent {
    return VISION_BY_LOCALE[locale] ?? VISION_EN
}
