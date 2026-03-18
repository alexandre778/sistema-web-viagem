"use client";

import { useState } from "react";

export default function Pagamento() {
  const [metodo, setMetodo] = useState("");

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Pagamento</h1>

      <select
        aria-label="Selecione o método de pagamento"
        value={metodo}
        onChange={(e) => setMetodo(e.target.value)}
        className="border p-2"
      >
        <option value="">Selecione</option>
        <option>Cartão</option>
        <option>PIX</option>
        <option>Boleto</option>
        <option value="Cartão">Cartão</option>
        <option value="PIX">PIX</option>
        <option value="Boleto">Boleto</option>
      </select>

      {metodo && (
        <p className="mt-4 text-green-600">
          Pagamento via {metodo} selecionado.
        </p>
      )}
    </div>
  );
}