"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

// Registrar componentes do Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// Tipo do passageiro retornado pela API
interface Passageiro {
  origem: string;
  destino: string;
}

export default function Dashboard() {
  const [dados, setDados] = useState<Passageiro[]>([]);

  useEffect(() => {
    fetch("/api/passageiros")
      .then((res) => res.json())
      .then((data: Passageiro[]) => setDados(data))
      .catch((err) => console.error(err));
  }, []);

  // Contar vendas por rota
  const rotas: Record<string, number> = {};
  dados.forEach((p) => {
    const rota = `${p.origem} → ${p.destino}`;
    rotas[rota] = (rotas[rota] || 0) + 1;
  });

  const dataChart = {
    labels: Object.keys(rotas),
    datasets: [
      {
        label: "Quantidade de Vendas",
        data: Object.values(rotas),
        backgroundColor: "#14b8a6", // verde água
      },
    ],
  };

  return (
    <div className="min-h-screen p-10 bg-teal-50">
      {/* TOPO */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-teal-700">
          📊 Dashboard - Rotas Mais Vendidas
        </h1>

        <Link
          href="/"
          className="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-lg shadow-md transition"
        >
          ← Voltar para Home
        </Link>
      </div>

      {/* GRÁFICO */}
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <Bar data={dataChart} />
      </div>
    </div>
  );
}
