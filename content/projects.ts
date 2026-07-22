import type { Project } from "@/features/projects/types/project";

/**
 * Projetos principais (dados tipados, sem CMS). Fonte: github.com/RyanAlvesQ.
 * `featured: true` coloca a estrela no card. Ordem aqui = ordem na página.
 */
export const PROJECTS: Project[] = [
  {
    id: "sisam",
    title: "SISAM — INPE",
    description: {
      pt: "Sistema do Instituto Nacional de Pesquisas Espaciais (INPE) que integra qualidade do ar e saúde pública: previsão e reanálise de poluentes (PM2.5, PM10, O₃, NO₂, SO₂, CO) por município, com mapas interativos e assistente de IA.",
      en: "System built at Brazil's National Institute for Space Research (INPE), integrating air quality and public health: forecasting and reanalysis of pollutants (PM2.5, PM10, O₃, NO₂, SO₂, CO) by municipality, with interactive maps and an AI assistant.",
    },
    // Ajuste as tecnologias se quiser refletir exatamente a stack interna.
    stack: ["Python", "Machine Learning", "Web GIS", "Data Science"],
    demoUrl: "https://data.inpe.br/queimadas/sisam/",
    featured: true,
  },
  {
    id: "precipitation-mlp",
    title: "Precipitation Forecasting (MLP)",
    description: {
      pt: "Modelo MLP para previsão do acúmulo diário de precipitação em Araraquara (SP), mostrando o potencial de redes neurais para estimativas ambientais regionais. Resultou em publicação científica.",
      en: "MLP model for forecasting daily precipitation accumulation in Araraquara (SP), showing the potential of neural networks for regional environmental estimates. Resulted in a scientific publication.",
    },
    stack: ["Python", "MLP", "Jupyter", "Machine Learning"],
    paperUrl: "https://zenodo.org/records/17187068",
    repoUrl: "https://github.com/RyanAlvesQ/precipitation_mlp",
    featured: true,
  },
  {
    id: "tmbc-hub",
    title: "TMBC Hub",
    description: {
      pt: "Plataforma web para a comunidade The Media Buyer Club, com área de membros, conteúdos e navegação rápida — construída em Next.js.",
      en: "Web platform for The Media Buyer Club community, with a members area, content and fast navigation — built with Next.js.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    // Sem repositório público: mostra apenas o link de acesso ao site.
    demoUrl: "https://tmbc-hub.vercel.app",
    featured: true,
  },
  {
    id: "promo-hub",
    title: "Promo Hub",
    description: {
      pt: "Agregador de promoções da Amazon e Mercado Livre, com front-end em Vite e back-end em Python seguindo Clean Architecture.",
      en: "Deals aggregator for Amazon and Mercado Livre, with a Vite front-end and a Python back-end following Clean Architecture.",
    },
    stack: ["TypeScript", "Vite", "Python", "Clean Architecture"],
    // Sem repositório público. Assim que subir na Vercel, adicione aqui:
    // demoUrl: "https://promo-hub.vercel.app",
    // Enquanto não houver demoUrl, o card exibe "Em breve".
    featured: true,
  },
  {
    id: "tmbc-landing",
    title: "TMBC — Landing Page",
    description: {
      pt: "Landing page da The Media Buyer Club: hero com fundo animado, seções de pilares e CTAs focados em conversão.",
      en: "Landing page for The Media Buyer Club: hero with an animated background, pillar sections and conversion-focused CTAs.",
    },
    stack: ["HTML", "Tailwind CSS", "JavaScript", "Canvas"],
    demoUrl: "https://tbmc-test-website.vercel.app",
  },
  {
    id: "som-crop-detection",
    title: "SOM Crop Detection",
    description: {
      pt: "Mapas auto-organizáveis (SOM) para detecção de culturas agrícolas a partir de imagens de satélite.",
      en: "Self-organizing maps (SOM) for crop detection from satellite imagery.",
    },
    stack: ["Python", "SOM", "Jupyter", "Remote Sensing"],
    repoUrl: "https://github.com/RyanAlvesQ/SOM_crop_detection",
  },
  {
    id: "brazil-states-map",
    title: "Brazil States Map",
    description: {
      pt: "Aplicação interativa para explorar os estados brasileiros: back-end em Flask e mapa dinâmico com Leaflet.js.",
      en: "Interactive app to explore Brazilian states: a Flask back-end and a dynamic Leaflet.js map.",
    },
    stack: ["Python", "Flask", "Leaflet.js", "JavaScript"],
    repoUrl: "https://github.com/RyanAlvesQ/Brazil_States_Map",
  },
  {
    id: "pm25-forecast",
    title: "PM2.5 Forecasting (MLP)",
    description: {
      pt: "Pipeline completo de previsão diária de PM2.5 com rede MLP: análise de correlação, seleção de atributos e validação temporal sem vazamento de dados.",
      en: "End-to-end daily PM2.5 forecasting pipeline with an MLP: correlation analysis, feature selection and leak-free temporal validation.",
    },
    stack: ["Python", "MLP", "scikit-learn", "Pandas"],
    repoUrl: "https://github.com/RyanAlvesQ/mlp_pm_correlation_forecast",
  },
  {
    id: "scene-classification",
    title: "Aerial Scene Classification",
    description: {
      pt: "Classificação de cenas em imagens aéreas usando redes neurais profundas (EfficientNet) e transfer learning.",
      en: "Scene classification on aerial imagery using deep neural networks (EfficientNet) and transfer learning.",
    },
    stack: ["Python", "EfficientNet", "TensorFlow", "Deep Learning"],
    repoUrl: "https://github.com/RyanAlvesQ/efficientnet_classification",
  },
  {
    id: "medical-insurance",
    title: "Medical Insurance Analysis",
    description: {
      pt: "Análise exploratória de custos de plano de saúde: investiga como fatores como idade, sexo e IMC influenciam o valor anual estimado do seguro.",
      en: "Exploratory analysis of medical insurance costs: investigates how factors such as age, sex and BMI drive the estimated yearly insurance price.",
    },
    stack: ["Python", "Pandas", "Data Analysis"],
    repoUrl: "https://github.com/RyanAlvesQ/Medical-Insurance-Project",
  },
];
