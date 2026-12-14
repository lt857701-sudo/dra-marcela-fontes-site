export type ProcedureCategory = 'faciais' | 'corporais';

export interface ProcedureSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface ProcedureFaqItem {
  question: string;
  answer: string;
}

export interface ProcedureData {
  slug: string;
  legacyAliasPath: string;
  number: string;
  category: ProcedureCategory;
  categoryLabel: string;
  shortName: string;
  homeSubtext?: string;
  h1: string;
  subtitle: string;
  introText: string;
  seoTitle: string;
  seoDescription: string;
  breadcrumbLabel: string;
  mediaKey: string;
  ctaHeroLabel: string;
  ctaFinalLabel: string;
  whatsappContextMessage: string;
  sections: ProcedureSectionBlock[];
  faqs: ProcedureFaqItem[];
  relatedSlugs: string[];
  resultsCaption: string;
}

export const PROCEDURES: ProcedureData[] = [
  {
    slug: 'botox',
    legacyAliasPath: '/botox-em-duque-de-caxias/',
    number: '01',
    category: 'faciais',
    categoryLabel: 'Procedimentos Faciais',
    shortName: 'Botox',
    homeSubtext: 'Linhas de expressão',
    h1: 'Botox em Duque de Caxias',
    subtitle: 'Avaliação facial e planejamento dos pontos de aplicação',
    introText:
      'A toxina botulínica pode ser indicada para suavizar linhas de expressão em regiões específicas do rosto. O planejamento considera os movimentos faciais, a anatomia e o resultado que você deseja alcançar.',
    seoTitle: 'Botox em Duque de Caxias | Dra. Marcela Fontes',
    seoDescription:
      'Botox em Santa Cruz da Serra, Duque de Caxias, com avaliação individual e planejamento dos pontos de aplicação. Agende pelo WhatsApp.',
    breadcrumbLabel: 'Botox',
    mediaKey: 'proc-botox',
    ctaHeroLabel: 'Agendar avaliação para Botox',
    ctaFinalLabel: 'Quero avaliar Botox em Santa Cruz da Serra',
    whatsappContextMessage:
      'Olá, Dra. Marcela! Tenho interesse em realizar uma avaliação para Botox.',
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que é Botox?',
        paragraphs: [
          'Botox é o nome popular usado para tratamentos com toxina botulínica. O produto atua na comunicação entre nervos e músculos, reduzindo temporariamente a contração de músculos avaliados pela profissional.',
        ],
      },
      {
        id: 'regioes',
        heading: 'Para quais regiões pode ser indicado?',
        paragraphs: [
          'A indicação depende da avaliação facial presencial. Testa, região entre as sobrancelhas e área dos olhos são exemplos de regiões analisadas durante a consulta, considerando as áreas efetivamente indicadas para cada caso.',
        ],
      },
      {
        id: 'como-funciona',
        heading: 'Como funciona o atendimento?',
        paragraphs: [
          'A Dra. Marcela observa os movimentos do rosto, conversa sobre suas expectativas e planeja os pontos de aplicação. A quantidade e a distribuição do produto dependem da avaliação.',
        ],
      },
      {
        id: 'beneficios',
        heading: 'Benefícios e expectativas',
        paragraphs: [
          'O objetivo pode ser suavizar linhas dinâmicas e deixar a expressão com aparência descansada. O resultado varia entre pessoas e depende da resposta individual ao tratamento.',
        ],
      },
      {
        id: 'cuidados',
        heading: 'Cuidados e acompanhamento',
        paragraphs: [
          'As orientações antes e depois da aplicação, bem como o acompanhamento e a avaliação de retorno, são explicados detalhadamente durante a consulta conforme o protocolo indicado.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Qual a diferença entre Botox e preenchimento?',
        answer:
          'O Botox atua na contração muscular de regiões avaliadas. O preenchimento é usado para objetivos relacionados a volume, contorno ou suporte em áreas indicadas. A consulta define qual opção faz sentido.',
      },
      {
        question: 'Quais áreas podem receber aplicação?',
        answer:
          'A indicação depende da avaliação facial. Testa, região entre as sobrancelhas e área dos olhos são exemplos de regiões que podem ser analisadas.',
      },
      {
        question: 'Quando os resultados aparecem?',
        answer:
          'O tempo de evolução varia. A profissional explica o que esperar durante a avaliação e no retorno.',
      },
      {
        question: 'Quanto tempo dura?',
        answer:
          'A duração varia conforme produto, região, metabolismo e resposta individual. Não é possível garantir um prazo igual para todas as pessoas.',
      },
      {
        question: 'Existem contraindicações?',
        answer:
          'Existem situações em que o procedimento pode não ser indicado. O histórico de saúde deve ser informado na consulta.',
      },
      {
        question: 'Como agendar Botox em Duque de Caxias?',
        answer:
          'Envie uma mensagem para (21) 97506-3169 e solicite uma avaliação em Santa Cruz da Serra.',
      },
    ],
    relatedSlugs: [
      'full-face',
      'bioestimuladores-de-colageno',
      'rinomodelacao',
    ],
    resultsCaption:
      'Resultado individual de Botox. Imagens publicadas somente mediante autorização expressa da paciente.',
  },
  {
    slug: 'bioestimuladores-de-colageno',
    legacyAliasPath: '/bioestimulador-de-colageno-em-duque-de-caxias/',
    number: '02',
    category: 'faciais',
    categoryLabel: 'Procedimentos Faciais',
    shortName: 'Bioestimuladores de colágeno',
    homeSubtext: 'Firmeza e qualidade da pele',
    h1: 'Bioestimulador de colágeno em Duque de Caxias',
    subtitle: 'Um plano para cuidar da firmeza e da qualidade da pele',
    introText:
      'Os bioestimuladores de colágeno podem ser considerados quando a queixa envolve flacidez, perda de firmeza ou qualidade da pele. A indicação depende da avaliação e do produto adequado para cada caso.',
    seoTitle: 'Bioestimulador de Colágeno em Duque de Caxias',
    seoDescription:
      'Bioestimulador de colágeno em Santa Cruz da Serra, Duque de Caxias. Avaliação individual para flacidez e qualidade da pele.',
    breadcrumbLabel: 'Bioestimuladores',
    mediaKey: 'proc-bioestimuladores',
    ctaHeroLabel: 'Agendar avaliação para bioestimulador',
    ctaFinalLabel: 'Avaliar bioestimulador em Santa Cruz da Serra',
    whatsappContextMessage:
      'Olá, Dra. Marcela! Tenho interesse em realizar uma avaliação para Bioestimuladores de Colágeno.',
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que são bioestimuladores?',
        paragraphs: [
          'São produtos utilizados com o objetivo de estimular a produção de colágeno em regiões avaliadas. A evolução costuma ser gradual e varia de pessoa para pessoa.',
          'Diferente do preenchimento — que pode ter objetivos de volume, contorno ou suporte — o bioestimulador é planejado para estimular colágeno e melhorar aspectos relacionados à firmeza e à qualidade da pele. A avaliação define qual tratamento é adequado.',
        ],
      },
      {
        id: 'regioes',
        heading: 'Regiões e objetivos',
        paragraphs: [
          'Face, pescoço e outras áreas podem ser avaliadas na consulta conforme as indicações e serviços efetivamente adequados à queixa apresentada.',
        ],
      },
      {
        id: 'como-funciona',
        heading: 'Como funciona o atendimento?',
        paragraphs: [
          'A profissional avalia a pele, a flacidez, o histórico e o objetivo do tratamento. Depois, explica o produto indicado, a quantidade estimada de sessões e os cuidados aplicáveis.',
        ],
      },
      {
        id: 'beneficios',
        heading: 'Resultados esperados',
        paragraphs: [
          'O objetivo é promover uma melhora gradual em aspectos avaliados da pele. Resultados, número de sessões e tempo de evolução variam conforme cada caso.',
        ],
      },
      {
        id: 'cuidados',
        heading: 'Cuidados e acompanhamento',
        paragraphs: [
          'Todos os cuidados antes e após a sessão são orientados individualmente na consulta, de acordo com o produto escolhido e a região tratada.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quando aparecem os resultados?',
        answer:
          'A evolução é gradual e depende do estímulo de colágeno, do produto e da resposta individual.',
      },
      {
        question: 'Quantas sessões podem ser necessárias?',
        answer:
          'A quantidade é definida após avaliação. Não existe um número único para todas as pessoas.',
      },
      {
        question: 'Quem pode realizar?',
        answer:
          'A indicação depende de avaliação profissional, histórico e habilitação aplicável ao procedimento.',
      },
      {
        question: 'Quais cuidados são necessários?',
        answer:
          'Os cuidados são explicados antes e depois do atendimento, conforme o produto e a região tratada.',
      },
    ],
    relatedSlugs: [
      'botox',
      'full-face',
    ],
    resultsCaption:
      'Resultado individual de bioestimulador de colágeno. Imagens publicadas somente com autorização.',
  },
  {
    slug: 'full-face',
    legacyAliasPath: '/full-face-em-duque-de-caxias/',
    number: '03',
    category: 'faciais',
    categoryLabel: 'Procedimentos Faciais',
    shortName: 'Full Face',
    h1: 'Full Face em Duque de Caxias',
    subtitle: 'Planejamento facial completo para equilíbrio, contorno e proporção',
    introText:
      'Dentro do conceito de harmonização facial, o Full Face é um planejamento global do rosto: avalia terços faciais, proporções, contorno e expressão antes de combinar técnicas como preenchimento, toxina botulínica e bioestimuladores. Cada plano é definido individualmente pela Dra. Marcela Fontes.',
    seoTitle: 'Full Face em Duque de Caxias | Dra. Marcela Fontes',
    seoDescription:
      'Full Face e harmonização facial em Santa Cruz da Serra, Duque de Caxias: planejamento completo para equilíbrio, contorno e proporção. Agende sua avaliação.',
    breadcrumbLabel: 'Full Face',
    mediaKey: 'proc-full-face',
    ctaHeroLabel: 'Avaliar meu Full Face',
    ctaFinalLabel: 'Avaliar Full Face em Santa Cruz da Serra',
    whatsappContextMessage:
      'Olá, Dra. Marcela! Tenho interesse em agendar uma avaliação para Full Face.',
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que é Full Face?',
        paragraphs: [
          'Full Face não é um único procedimento: é um planejamento completo da face que considera os terços superior, médio e inferior, as proporções, o contorno e a expressão. A partir da avaliação, a profissional define quais técnicas fazem sentido para o seu rosto.',
          'O plano pode combinar preenchimento facial, toxina botulínica, bioestimuladores e outros recursos, sempre respeitando a anatomia e o objetivo de cada paciente.',
        ],
      },
      {
        id: 'regioes',
        heading: 'Quais regiões podem ser avaliadas no Full Face?',
        paragraphs: [
          'A avaliação pode incluir testa, têmporas, olheiras, maçãs do rosto, nariz, lábios, mandíbula, queixo e contorno facial. Nem todas as áreas precisam ser tratadas: o plano é construído conforme a queixa, a estrutura e as prioridades de cada pessoa.',
          'Quando indicado, o tratamento pode ser organizado em etapas para respeitar o tempo de cada técnica e acompanhar a evolução com segurança.',
        ],
      },
      {
        id: 'como-funciona',
        heading: 'Como funciona a avaliação de Full Face?',
        paragraphs: [
          'A consulta analisa formato do rosto, proporções, movimento, qualidade da pele, estrutura facial e expectativas. A partir disso, a Dra. Marcela apresenta as possibilidades, explica as técnicas indicadas e define um plano proporcional e individualizado.',
        ],
      },
      {
        id: 'beneficios',
        heading: 'Benefícios e expectativas do Full Face',
        paragraphs: [
          'O Full Face busca equilíbrio, contorno e naturalidade, valorizando as características de cada rosto. Os resultados variam conforme a anatomia, as técnicas escolhidas, o metabolismo e os cuidados posteriores, e não devem ser tratados como garantidos.',
        ],
      },
      {
        id: 'cuidados',
        heading: 'Cuidados e acompanhamento',
        paragraphs: [
          'As orientações antes e após cada etapa, os intervalos entre procedimentos e o retorno de acompanhamento são informados diretamente na consulta, de acordo com o plano definido.',
        ],
      },
    ],
    faqs: [
      {
        question: 'O que é Full Face?',
        answer:
          'É um planejamento global da face que avalia proporções, contorno e expressão para combinar diferentes técnicas de forma individualizada, em vez de tratar apenas uma região isolada.',
      },
      {
        question: 'Full Face é a mesma coisa que preenchimento facial?',
        answer:
          'Não. O Full Face é o planejamento completo do rosto e pode incluir preenchimento facial, toxina botulínica, bioestimuladores e outras técnicas. O preenchimento é apenas um dos recursos que podem fazer parte do plano.',
      },
      {
        question: 'Quantas sessões são necessárias para um Full Face?',
        answer:
          'Depende do plano definido na avaliação. Em alguns casos, o tratamento é organizado em etapas para respeitar o tempo de cada técnica e a evolução individual.',
      },
      {
        question: 'Quanto tempo dura o resultado do Full Face?',
        answer:
          'A duração varia conforme as técnicas e os produtos utilizados, a região tratada, o metabolismo e os cuidados posteriores. O acompanhamento define a necessidade de manutenção.',
      },
    ],
    relatedSlugs: [
      'botox',
      'rinomodelacao',
      'bioestimuladores-de-colageno',
    ],
    resultsCaption:
      'Resultado individual de Full Face. Imagens publicadas somente com autorização.',
  },
  {
    slug: 'rinomodelacao',
    legacyAliasPath: '/rinomodelacao-em-duque-de-caxias/',
    number: '04',
    category: 'faciais',
    categoryLabel: 'Procedimentos Faciais',
    shortName: 'Rinomodelação',
    h1: 'Rinomodelação em Duque de Caxias',
    subtitle: 'Avalie as possibilidades para o contorno do nariz',
    introText:
      'A rinomodelação é um procedimento não cirúrgico que pode ser avaliado para objetivos relacionados ao contorno e às proporções do nariz. A consulta é essencial para explicar limites, riscos e indicação.',
    seoTitle: 'Rinomodelação em Duque de Caxias | Dra. Marcela Fontes',
    seoDescription:
      'Rinomodelação em Santa Cruz da Serra, Duque de Caxias, com avaliação das proporções, possibilidades e limites do procedimento.',
    breadcrumbLabel: 'Rinomodelação',
    mediaKey: 'proc-rinomodelacao',
    ctaHeroLabel: 'Avaliar rinomodelação',
    ctaFinalLabel: 'Avaliar rinomodelação em Santa Cruz da Serra',
    whatsappContextMessage:
      'Olá, Dra. Marcela! Gostaria de agendar uma avaliação para Rinomodelação.',
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que é rinomodelação?',
        paragraphs: [
          'É um procedimento estético realizado sem cirurgia para objetivos específicos de contorno nasal. A possibilidade de tratamento depende da anatomia e da queixa apresentada.',
          'A rinomodelação não substitui a rinoplastia. São procedimentos diferentes, com indicações, técnicas e limitações próprias.',
        ],
      },
      {
        id: 'regioes',
        heading: 'O que pode ser avaliado?',
        paragraphs: [
          'Dorso, ponta, proporções e contorno podem ser analisados durante a consulta. Nem toda queixa pode ser corrigida por rinomodelação.',
        ],
      },
      {
        id: 'como-funciona',
        heading: 'Como funciona a avaliação?',
        paragraphs: [
          'A Dra. Marcela analisa a anatomia nasal em conjunto com o equilíbrio do rosto, explicando de forma transparente o que é possível alcançar sem cirurgia.',
        ],
      },
      {
        id: 'beneficios',
        heading: 'Resultados',
        paragraphs: [
          'O objetivo é trabalhar a proporção avaliada. Os resultados variam e não devem ser descritos como definitivos ou garantidos.',
        ],
      },
      {
        id: 'cuidados',
        heading: 'Riscos, limites e cuidados',
        paragraphs: [
          'A avaliação detalha riscos, contraindicações, possibilidades, situações em que o procedimento não é recomendado e os cuidados necessários após o atendimento.',
        ],
      },
    ],
    faqs: [
      {
        question: 'A rinomodelação substitui a rinoplastia?',
        answer: 'Não. A rinomodelação e a rinoplastia são procedimentos diferentes.',
      },
      {
        question: 'Quais áreas podem ser avaliadas?',
        answer:
          'A profissional pode avaliar ponta, dorso e contorno, conforme anatomia e objetivo.',
      },
      {
        question: 'Quem pode realizar?',
        answer:
          'A realização depende da habilitação aplicável, indicação e avaliação profissional.',
      },
      {
        question: 'Quais são os limites?',
        answer:
          'O procedimento não corrige todas as alterações nasais. A consulta define o que pode ser considerado.',
      },
      {
        question: 'Como é a recuperação?',
        answer:
          'Os cuidados e o período de acompanhamento variam conforme o procedimento e a resposta individual.',
      },
    ],
    relatedSlugs: ['full-face', 'botox', 'bioestimuladores-de-colageno'],
    resultsCaption:
      'Resultado individual de rinomodelação. Imagens publicadas somente com autorização.',
  },
  {
    slug: 'harmonizacao-intima-feminina',
    legacyAliasPath: '/harmonizacao-intima-feminina-em-duque-de-caxias/',
    number: '05',
    category: 'corporais',
    categoryLabel: 'Procedimentos Corporais',
    shortName: 'Harmonização íntima feminina',
    homeSubtext: 'Atendimento reservado',
    h1: 'Harmonização íntima feminina em Duque de Caxias',
    subtitle: 'Um atendimento reservado para conversar sobre suas necessidades',
    introText:
      'A harmonização íntima feminina pode envolver avaliação de flacidez e possibilidades de preenchimento. O atendimento é individual, reservado e depende de indicação profissional.',
    seoTitle: 'Harmonização Íntima Feminina em Duque de Caxias',
    seoDescription:
      'Avaliação reservada para harmonização íntima feminina, flacidez e preenchimento em Santa Cruz da Serra, Duque de Caxias.',
    breadcrumbLabel: 'Harmonização Íntima Feminina',
    mediaKey: 'proc-harmonizacao-intima',
    ctaHeroLabel: 'Solicitar avaliação reservada',
    ctaFinalLabel: 'Solicitar avaliação reservada',
    whatsappContextMessage:
      'Olá, Dra. Marcela! Gostaria de solicitar uma avaliação reservada para Harmonização Íntima Feminina.',
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que pode ser avaliado?',
        paragraphs: [
          'A consulta pode abordar queixas relacionadas à aparência, ao volume, à flacidez e à qualidade dos tecidos da região íntima. A profissional explica quais possibilidades existem para o caso.',
        ],
      },
      {
        id: 'regioes',
        heading: 'Flacidez íntima e preenchimento',
        paragraphs: [
          'São objetivos diferentes e podem exigir abordagens diferentes. A escolha depende da avaliação, do histórico e da expectativa da paciente.',
        ],
      },
      {
        id: 'como-funciona',
        heading: 'Como funciona a avaliação?',
        paragraphs: [
          'A paciente conversa em ambiente reservado, informa suas expectativas e recebe explicações sobre indicação, limitações, cuidados e acompanhamento.',
        ],
      },
      {
        id: 'beneficios',
        heading: 'Privacidade e acolhimento',
        paragraphs: [
          'A comunicação e o atendimento são conduzidos com total discrição e respeito. O conteúdo informativo desta página não substitui a consulta e o site não expõe imagens íntimas.',
        ],
      },
      {
        id: 'cuidados',
        heading: 'Cuidados e acompanhamento',
        paragraphs: [
          'Todas as orientações sobre preparo, repouso e cuidados posteriores são fornecidas reservadamente durante a consulta.',
        ],
      },
    ],
    faqs: [
      {
        question: 'O que é harmonização íntima feminina?',
        answer:
          'É um conjunto de possibilidades estéticas avaliadas para queixas relacionadas à região íntima feminina. O tratamento depende de indicação individual.',
      },
      {
        question: 'Como funciona o tratamento de flacidez?',
        answer:
          'A profissional avalia a região e explica quais opções podem ser consideradas. O protocolo varia conforme a causa e o grau da queixa.',
      },
      {
        question: 'O que é preenchimento íntimo?',
        answer:
          'É um procedimento que pode ser avaliado para objetivos de volume ou contorno. A indicação depende da consulta.',
      },
      {
        question: 'O atendimento é reservado?',
        answer:
          'Sim. O agendamento e a consulta são conduzidos com privacidade e respeito.',
      },
      {
        question: 'Como agendar?',
        answer:
          'Envie uma mensagem pelo WhatsApp e solicite um atendimento reservado.',
      },
    ],
    relatedSlugs: ['tratamentos-corporais', 'full-face'],
    resultsCaption:
      'Por respeito à privacidade das pacientes, o atendimento de harmonização íntima feminina não exibe imagens íntimas públicas.',
  },
  {
    slug: 'tratamentos-corporais',
    legacyAliasPath: '/tratamentos-corporais-em-duque-de-caxias/',
    number: '06',
    category: 'corporais',
    categoryLabel: 'Procedimentos Corporais',
    shortName: 'Tratamentos corporais',
    h1: 'Tratamentos corporais em Duque de Caxias',
    subtitle: 'Um protocolo corporal começa pela sua queixa',
    introText:
      'Tratamentos corporais podem ser considerados para diferentes objetivos, como flacidez, contorno e qualidade da pele. A avaliação define quais possibilidades são adequadas.',
    seoTitle: 'Tratamentos Corporais em Duque de Caxias',
    seoDescription:
      'Tratamentos corporais em Santa Cruz da Serra, Duque de Caxias, com avaliação da queixa e planejamento individual.',
    breadcrumbLabel: 'Tratamentos Corporais',
    mediaKey: 'proc-tratamentos-corporais',
    ctaHeroLabel: 'Avaliar tratamento corporal',
    ctaFinalLabel: 'Avaliar tratamento corporal',
    whatsappContextMessage:
      'Olá, Dra. Marcela! Gostaria de agendar uma avaliação para Tratamentos Corporais.',
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que pode ser avaliado?',
        paragraphs: [
          'A consulta aborda a região que incomoda, o objetivo desejado, histórico, rotina e condições individuais para identificar as modalidades mais indicadas ao seu caso.',
        ],
      },
      {
        id: 'regioes',
        heading: 'Como os protocolos são definidos?',
        paragraphs: [
          'A Dra. Marcela analisa a queixa e explica o que cada tratamento pode oferecer. O plano pode envolver uma modalidade ou etapas combinadas, quando houver indicação.',
        ],
      },
      {
        id: 'como-funciona',
        heading: 'Planejamento individual',
        paragraphs: [
          'Em consulta, a profissional esclarece a quantidade estimada de sessões, a periodicidade e os recursos indicados conforme a resposta de cada organismo.',
        ],
      },
      {
        id: 'beneficios',
        heading: 'Benefícios e expectativas',
        paragraphs: [
          'O objetivo é tratar a queixa dentro das possibilidades do procedimento. A evolução varia e depende do organismo, da técnica, dos cuidados e da continuidade indicada.',
        ],
      },
      {
        id: 'cuidados',
        heading: 'Cuidados e acompanhamento',
        paragraphs: [
          'A profissional orienta os cuidados necessários conforme a técnica e o protocolo definidos na avaliação.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Quais tratamentos corporais estão disponíveis?',
        answer:
          'A Dra. Marcela oferece protocolos corporais personalizados definidos após avaliação presencial da região e da queixa.',
      },
      {
        question: 'Como escolher o tratamento?',
        answer:
          'A escolha começa pela avaliação da queixa, região, objetivo e condições individuais.',
      },
      {
        question: 'Os protocolos são personalizados?',
        answer:
          'Sim. A indicação é definida de acordo com a avaliação profissional.',
      },
      {
        question: 'Quais cuidados são necessários?',
        answer:
          'A profissional orienta os cuidados conforme a técnica e o protocolo indicados.',
      },
      {
        question: 'Onde fica o atendimento?',
        answer:
          'Na Av. Automóvel Clube, 12, Quadra 10, Santa Cruz da Serra, Duque de Caxias/RJ.',
      },
    ],
    relatedSlugs: ['harmonizacao-intima-feminina', 'depilacao-a-laser'],
    resultsCaption:
      'Resultado individual de tratamento corporal. Imagens publicadas somente com autorização.',
  },
  {
    slug: 'depilacao-a-laser',
    legacyAliasPath: '/depilacao-a-laser-em-duque-de-caxias/',
    number: '07',
    category: 'corporais',
    categoryLabel: 'Procedimentos Corporais',
    shortName: 'Depilação a laser masculina e feminina',
    h1: 'Depilação a laser em Duque de Caxias',
    subtitle: 'Para mulheres e homens que desejam cuidar das áreas com pelos',
    introText:
      'A Dra. Marcela oferece depilação a laser feminina e masculina em Santa Cruz da Serra. A avaliação considera pele, pelos, região, histórico e tecnologia disponível.',
    seoTitle: 'Depilação a Laser em Duque de Caxias',
    seoDescription:
      'Depilação a laser feminina e masculina em Santa Cruz da Serra, Duque de Caxias. Avaliação da pele, pelos, áreas e tecnologia.',
    breadcrumbLabel: 'Depilação a Laser',
    mediaKey: 'proc-depilacao-laser',
    ctaHeroLabel: 'Agendar avaliação para depilação a laser',
    ctaFinalLabel: 'Agendar avaliação para depilação a laser',
    whatsappContextMessage:
      'Olá, Dra. Marcela! Gostaria de agendar uma avaliação para Depilação a Laser.',
    sections: [
      {
        id: 'o-que-e',
        heading: 'O que é depilação a laser?',
        paragraphs: [
          'É um método que utiliza energia luminosa para atingir estruturas relacionadas ao crescimento do pelo. A resposta varia conforme pele, pelo, região, tecnologia e características individuais.',
        ],
      },
      {
        id: 'regioes',
        heading: 'Depilação a laser feminina e masculina',
        paragraphs: [
          'Para o público feminino, áreas como rosto, axilas, virilha e pernas podem ser analisadas na avaliação, conforme a disponibilidade e indicação de cada caso.',
          'Homens também podem avaliar regiões como barba, peito, costas, axilas, virilha e outras áreas definidas na consulta.',
        ],
      },
      {
        id: 'como-funciona',
        heading: 'Como funciona a avaliação?',
        paragraphs: [
          'A profissional analisa a pele e os pelos, conversa sobre o objetivo e orienta preparo, número estimado de sessões e cuidados. Não existe um número universal de sessões.',
        ],
      },
      {
        id: 'beneficios',
        heading: 'Segurança e indicação',
        paragraphs: [
          'A avaliação é importante para identificar situações em que o laser precisa ser ajustado ou adiado. Informe histórico, uso de medicamentos, exposição solar e qualquer condição relevante.',
        ],
      },
      {
        id: 'cuidados',
        heading: 'Cuidados antes e depois',
        paragraphs: [
          'As orientações dependem da região, da pele, do equipamento e do protocolo. A equipe informa o preparo correto antes da primeira sessão e os cuidados posteriores.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Como funciona a depilação a laser?',
        answer:
          'A tecnologia utiliza energia luminosa para atingir estruturas relacionadas ao crescimento do pelo. A resposta depende das características individuais.',
      },
      {
        question: 'Quantas sessões podem ser necessárias?',
        answer:
          'A quantidade varia conforme pele, pelo, região e resposta ao tratamento. A profissional apresenta uma estimativa na avaliação.',
      },
      {
        question: 'Existe depilação a laser masculina?',
        answer:
          'Sim. Homens podem avaliar diferentes áreas, conforme indicação e tecnologia disponível.',
      },
      {
        question: 'Existe depilação a laser feminina?',
        answer:
          'Sim. Mulheres podem avaliar diferentes áreas, conforme indicação e protocolo.',
      },
      {
        question: 'Quais cuidados são necessários?',
        answer:
          'A equipe explica preparo e cuidados posteriores de acordo com a região e o protocolo.',
      },
      {
        question: 'O laser é indicado para todos os tipos de pele?',
        answer:
          'A indicação depende da tecnologia, da avaliação e dos parâmetros seguros para cada pessoa. A consulta é necessária.',
      },
    ],
    relatedSlugs: ['tratamentos-corporais', 'botox', 'bioestimuladores-de-colageno'],
    resultsCaption:
      'Resultado individual de depilação a laser. Imagens publicadas somente com autorização.',
  },
];

export const FACIAL_PROCEDURES = PROCEDURES.filter((p) => p.category === 'faciais');
export const BODY_PROCEDURES = PROCEDURES.filter((p) => p.category === 'corporais');

export function getProcedureBySlug(slug: string | undefined): ProcedureData | undefined {
  return PROCEDURES.find((p) => p.slug === slug);
}

export function getProcedurePath(slug: string): string {
  return `/procedimentos/${slug}/`;
}
