import jsPDF from "jspdf";
import QRCode from "qrcode";

// Define o tipo da passagem
export type PassagemPDF = {
  nome: string;
  origem: string;
  destino: string;
  tipoOnibus: string;
  assento: string | number;
  valor: string | number;
};

export async function gerarPassagemPDF(passagem: PassagemPDF) {
  const doc = new jsPDF();

  const agora = new Date();
  const data = agora.toLocaleDateString();
  const hora = agora.toLocaleTimeString();
  const ano = agora.getFullYear();

  const dadosQR = `
TIAGO VIAGENS
Nome: ${passagem.nome}
Origem: ${passagem.origem}
Destino: ${passagem.destino}
Tipo: ${passagem.tipoOnibus}
Assento: ${passagem.assento}
Valor: R$ ${passagem.valor}
Data: ${data}
Hora: ${hora}
Ano: ${ano}
`;

  // Gera QR Code em base64
  const qrCodeImage = await QRCode.toDataURL(dadosQR);

  // Cabeçalho
  doc.setFontSize(18);
  doc.text("TIAGO VIAGENS", 20, 20);

  doc.setFontSize(12);

  doc.text("===== PASSAGEM =====", 20, 35);
  doc.text(`Nome: ${passagem.nome}`, 20, 45);
  doc.text(`Origem: ${passagem.origem}`, 20, 55);
  doc.text(`Destino: ${passagem.destino}`, 20, 65);
  doc.text(`Tipo Ônibus: ${passagem.tipoOnibus}`, 20, 75);
  doc.text(`Assento: ${passagem.assento}`, 20, 85);

  doc.text("===== CUPOM FISCAL =====", 20, 105);
  doc.text(`Data: ${data}`, 20, 115);
  doc.text(`Hora: ${hora}`, 20, 125);
  doc.text(`Ano: ${ano}`, 20, 135);
  doc.text(`Valor Pago: R$ ${passagem.valor}`, 20, 145);

  doc.text("Escaneie o QR Code para validar a passagem", 20, 165);

  // Adiciona QR Code no PDF
  doc.addImage(qrCodeImage, "PNG", 130, 40, 60, 60);

  // Salva o PDF
  doc.save("passagem-tiago-viagens.pdf");
}
