import { NextResponse } from "next/server";

type Passagem = {
  nome: string;
  cpf: string;
  origem: string;
  destino: string;
  tipoOnibus: string;
  valor: number;
  assento: number;
};

const passagens: Passagem[] = [];

const regioes: Record<string, string> = {
  "Rio Branco (AC)": "Norte",
  "Macapá (AP)": "Norte",
  "Manaus (AM)": "Norte",
  "Belém (PA)": "Norte",
  "Porto Velho (RO)": "Norte",
  "Boa Vista (RR)": "Norte",
  "Palmas (TO)": "Norte",

  "Maceió (AL)": "Nordeste",
  "Salvador (BA)": "Nordeste",
  "Fortaleza (CE)": "Nordeste",
  "São Luís (MA)": "Nordeste",
  "João Pessoa (PB)": "Nordeste",
  "Recife (PE)": "Nordeste",
  "Teresina (PI)": "Nordeste",
  "Natal (RN)": "Nordeste",
  "Aracaju (SE)": "Nordeste",

  "Brasília (DF)": "Centro-Oeste",
  "Goiânia (GO)": "Centro-Oeste",
  "Cuiabá (MT)": "Centro-Oeste",
  "Campo Grande (MS)": "Centro-Oeste",

  "Vitória (ES)": "Sudeste",
  "Belo Horizonte (MG)": "Sudeste",
  "Rio de Janeiro (RJ)": "Sudeste",
  "São Paulo (SP)": "Sudeste",

  "Curitiba (PR)": "Sul",
  "Porto Alegre (RS)": "Sul",
  "Florianópolis (SC)": "Sul",
};

function calcularValor(origem: string, destino: string, tipo: string) {
  const regOrigem = regioes[origem];
  const regDestino = regioes[destino];

  let valor = 0;

  if (regOrigem === regDestino) {
    valor = 120;
  } else if (
    (regOrigem === "Norte" && regDestino === "Sul") ||
    (regOrigem === "Sul" && regDestino === "Norte")
  ) {
    valor = 500;
  } else {
    valor = 350;
  }

  if (tipo === "Executivo") {
    valor += 80;
  }

  return valor;
}

export async function GET() {
  return NextResponse.json(passagens);
}

export async function POST(request: Request) {
  const body = await request.json();

  const { nome, cpf, origem, destino, tipoOnibus } = body;

  const valor = calcularValor(origem, destino, tipoOnibus);
  const assento = Math.floor(Math.random() * 50) + 1;

  const novaPassagem = {
    nome,
    cpf,
    origem,
    destino,
    tipoOnibus,
    valor,
    assento,
  };

  passagens.push(novaPassagem);

  return NextResponse.json({
    mensagem: "Passagem comprada com sucesso!",
    passagem: novaPassagem,
  });
}