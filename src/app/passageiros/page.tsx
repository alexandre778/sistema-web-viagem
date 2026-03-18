"use client";

import { useState } from "react";
import { gerarPassagemPDF, PassagemPDF } from "@/utils/gerarPassagemPDF";
import Link from "next/link";

type FormData = {
  nome: string;
  cpf: string;
  idade: string;
  origem: string;
  destino: string;
  tipoOnibus: string;
};

export default function ComprarPassagem() {
  const [form, setForm] = useState<FormData>({
    nome: "",
    cpf: "",
    idade: "",
    origem: "",
    destino: "",
    tipoOnibus: "Convencional",
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [mensagem, setMensagem] = useState<string>("");

  const cidades: string[] = [
    "Rio Branco (AC)", "Macapá (AP)", "Manaus (AM)", "Belém (PA)",
    "Porto Velho (RO)", "Boa Vista (RR)", "Palmas (TO)", "Maceió (AL)",
    "Salvador (BA)", "Fortaleza (CE)", "São Luís (MA)", "João Pessoa (PB)",
    "Recife (PE)", "Teresina (PI)", "Natal (RN)", "Aracaju (SE)", "Brasília (DF)",
    "Goiânia (GO)", "Cuiabá (MT)", "Campo Grande (MS)", "Vitória (ES)",
    "Belo Horizonte (MG)", "Rio de Janeiro (RJ)", "São Paulo (SP)",
    "Curitiba (PR)", "Porto Alegre (RS)", "Florianópolis (SC)", "Pelotas (RS)",
  ];

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function comprarPassagem(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMensagem("");
    setLoading(true);

    if (Number(form.idade) < 18) {
      setMensagem("Passageiro deve ser maior de 18 anos.");
      setLoading(false);
      return;
    }

    if (form.origem === form.destino) {
      setMensagem("Origem e destino não podem ser iguais.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/passageiros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data: { passagem: PassagemPDF; mensagem?: string } = await res.json();

      if (res.ok) {
        await gerarPassagemPDF(data.passagem);
        setMensagem("🎉 Compra realizada com sucesso!");
        setForm({
          nome: "",
          cpf: "",
          idade: "",
          origem: "",
          destino: "",
          tipoOnibus: "Convencional",
        });
      } else {
        setMensagem(data.mensagem || "Erro ao processar a compra.");
      }
    } catch {
      setMensagem("Erro ao conectar com o servidor.");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-teal-50 flex items-center justify-center p-6">
      <div className="bg-white border border-teal-200 p-8 rounded-xl shadow-xl w-full max-w-4xl">
        <h1 className="text-2xl font-bold mb-6 text-center text-black">
          🎟 Comprar Passagem
        </h1>

        {mensagem && (
          <div className="mb-4 p-3 bg-teal-100 text-teal-800 rounded-lg text-center">
            {mensagem}
          </div>
        )}

        <form onSubmit={comprarPassagem} className="space-y-6">

          {/* NOME */}
          <div>
            <label className="block font-semibold text-black mb-1">Nome Completo</label>
            <input
              type="text"
              name="nome"
              placeholder="Digite seu nome completo"
              value={form.nome}
              onChange={handleChange}
              required
              className="w-full border border-teal-200 p-3 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* CPF */}
          <div>
            <label className="block font-semibold text-black mb-1">CPF</label>
            <input
              type="text"
              name="cpf"
              placeholder="000.000.000-00"
              value={form.cpf}
              onChange={handleChange}
              required
              className="w-full border border-teal-200 p-3 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* IDADE */}
          <div>
            <label className="block font-semibold text-black mb-1">Idade</label>
            <input
              type="number"
              name="idade"
              placeholder="Digite sua idade"
              value={form.idade}
              onChange={handleChange}
              required
              className="w-full border border-teal-200 p-3 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* ORIGEM */}
          <div>
            <label className="block font-semibold text-black mb-2">Origem</label>
            <div className="grid md:grid-cols-3 gap-2 max-h-40 overflow-y-auto border border-teal-200 p-3 rounded-lg">
              {cidades.map(cidade => (
                <label key={cidade} className="flex items-center gap-2 text-sm text-black">
                  <input
                    type="radio"
                    name="origem"
                    value={cidade}
                    checked={form.origem === cidade}
                    onChange={handleChange}
                    required
                    className="accent-black"
                  />
                  {cidade}
                </label>
              ))}
            </div>
          </div>

          {/* DESTINO */}
          <div>
            <label className="block font-semibold text-black mb-2">Destino</label>
            <div className="grid md:grid-cols-3 gap-2 max-h-40 overflow-y-auto border border-teal-200 p-3 rounded-lg">
              {cidades.map(cidade => (
                <label key={cidade} className="flex items-center gap-2 text-sm text-black">
                  <input
                    type="radio"
                    name="destino"
                    value={cidade}
                    checked={form.destino === cidade}
                    onChange={handleChange}
                    required
                    className="accent-black"
                  />
                  {cidade}
                </label>
              ))}
            </div>
          </div>

          {/* TIPO ÔNIBUS */}
          <div>
            <label className="block font-semibold text-black mb-2">Tipo de Ônibus</label>
            <div className="flex gap-6 border border-teal-200 p-3 rounded-lg text-black">
              {["Convencional", "Executivo"].map(tipo => (
                <label key={tipo} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="tipoOnibus"
                    value={tipo}
                    checked={form.tipoOnibus === tipo}
                    onChange={handleChange}
                    className="accent-black"
                  />
                  {tipo}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black hover:bg-gray-800 text-white p-3 rounded-lg transition font-semibold shadow-md"
          >
            {loading ? "Processando..." : "Finalizar Compra"}
          </button>
        </form>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-black hover:text-gray-700 font-semibold transition"
          >
            ← Voltar para Home
          </Link>
        </div>
      </div>
    </div>
  );
}
