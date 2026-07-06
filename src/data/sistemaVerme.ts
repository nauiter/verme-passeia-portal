export const SISTEMA_VERME_CHECKOUT_URL = "https://pay.kiwify.com.br/10fXjAY";

export interface SistemaVermeModulo {
  numero: string;
  titulo: string;
  descricao: string;
}

export const sistemaVermeModulos: SistemaVermeModulo[] = [
  {
    numero: "01",
    titulo: "Boas-vindas",
    descricao: "Como navegar o sistema",
  },
  {
    numero: "02",
    titulo: "Sistema de Thumbnail",
    descricao: "5 padrões + regras de dado real (brilho, paleta, texto)",
  },
  {
    numero: "03",
    titulo: "Framework de Roteiro",
    descricao: "Estrutura 3 atos + cadência de leitura",
  },
  {
    numero: "04",
    titulo: "Framework de Metadados",
    descricao: "Títulos, descrição e tags que funcionam",
  },
  {
    numero: "05",
    titulo: "Pipeline Criativo",
    descricao: "Ferramentas de ideação, geração visual e gravação",
  },
  {
    numero: "06",
    titulo: "Operação e Publicação",
    descricao: "Distribuição, identidade, checklist e organização financeira",
  },
];
