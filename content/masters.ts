import type { Course } from "@/features/projects/types/course";

/**
 * Disciplinas do mestrado em Computação Aplicada no Instituto Nacional de
 * Pesquisas Espaciais (INPE) — em andamento.
 * Cada item aponta para o repositório público da matéria.
 * Basta acrescentar um objeto aqui conforme cursar novas disciplinas.
 */
export const MASTERS_COURSES: Course[] = [
  {
    id: "reconhecimento-padroes",
    title: {
      pt: "Análise e Reconhecimento de Padrões",
      en: "Pattern Recognition & Analysis",
    },
    description: {
      pt: "Extração de atributos, classificadores e avaliação de modelos aplicados a reconhecimento de padrões.",
      en: "Feature extraction, classifiers and model evaluation applied to pattern recognition.",
    },
    stack: ["Python", "Jupyter", "Machine Learning"],
    repoUrl: "https://github.com/RyanAlvesQ/reconhecimento-padroes",
  },
  {
    id: "ciencia-de-dados",
    title: {
      pt: "Introdução à Ciência de Dados",
      en: "Introduction to Data Science",
    },
    description: {
      pt: "Análise exploratória, tratamento de dados e visualização aplicados a problemas reais.",
      en: "Exploratory analysis, data wrangling and visualization applied to real problems.",
    },
    stack: ["Python", "Pandas", "Jupyter"],
    repoUrl: "https://github.com/RyanAlvesQ/ciencia_de_dados",
  },
  {
    id: "estatistica-computacional",
    title: {
      pt: "Estatística Computacional",
      en: "Computational Statistics",
    },
    description: {
      pt: "Simulação, inferência e métodos estatísticos computacionais aplicados a dados.",
      en: "Simulation, inference and computational statistical methods applied to data.",
    },
    stack: ["Python", "NumPy", "Jupyter"],
    repoUrl: "https://github.com/RyanAlvesQ/estatistica-computacional",
  },
  {
    id: "neurocomputing",
    title: {
      pt: "Neurocomputação",
      en: "Neurocomputing",
    },
    description: {
      pt: "Redes neurais, algoritmos de aprendizado e modelos inspirados na biologia, aplicados a reconhecimento de padrões e séries temporais.",
      en: "Neural networks, learning algorithms and biologically inspired models, applied to pattern recognition and time series.",
    },
    stack: ["Python", "Neural Networks", "Jupyter"],
    repoUrl: "https://github.com/RyanAlvesQ/neurocomputing",
  },
  {
    id: "deep-learning",
    title: {
      pt: "Deep Learning",
      en: "Deep Learning",
    },
    description: {
      pt: "Arquiteturas de redes profundas, técnicas de otimização e aplicações em visão computacional e séries temporais.",
      en: "Deep network architectures, optimization techniques and applications in computer vision and time series.",
    },
    stack: ["Python", "Deep Learning", "Jupyter"],
    repoUrl: "https://github.com/RyanAlvesQ/deep_learning",
  },
];
