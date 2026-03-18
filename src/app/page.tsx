import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CardViagem from "@/components/CardViagem";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-screen p-10 bg-teal-50">
        <h1 className="text-4xl font-bold text-center mb-8 text-teal-700">
          🌊 Tiago Viagens
        </h1>

        {/* BARRA DE AÇÕES */}
        <div className="flex justify-center gap-6 mb-10 flex-wrap">
          <Link
            href="/passageiros"
            className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg shadow-lg transition duration-300 font-semibold"
          >
            🎟 Comprar Passagem
          </Link>

          <Link
            href="/dashboard"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg shadow-lg transition duration-300 font-semibold"
          >
            📊 Dashboard
          </Link>
        </div>

        {/* CARDS DE DESTINOS */}
        <div className="grid md:grid-cols-4 gap-6">
          <CardViagem
            destino="Rio de Janeiro"
            descricao="A maravilhosa vista do Pão de Açúcar e da Baía de Guanabara."
            imagem="/rio.avif"
          />

          <CardViagem
            destino="Comunidades Vibrantes"
            descricao="A arquitetura única e as cores das encostas brasileiras ao entardecer."
            imagem="/comunidade.avif"
          />

          <CardViagem
            destino="Metrópole Iluminada"
            descricao="O horizonte urbano ganhando vida sob as cores do pôr do sol."
            imagem="/cidade.avif"
          />

          <CardViagem
            destino="Ônibus Marcopolo G8"
            descricao="Conforto, tecnologia e segurança para sua viagem."
            imagem="/marcopolo.jpg"
          />
        </div>
      </main>

      <Footer />
    </>
  );
}