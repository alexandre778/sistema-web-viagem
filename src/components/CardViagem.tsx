"use client";

import Image from "next/image";

interface Props {
  destino: string;
  descricao: string;
  imagem: string;
}

export default function CardViagem({ destino, descricao, imagem }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">
      <Image
        src={imagem}
        alt={destino}
        width={400}
        height={192} // altura proporcional (48/100 = 0.48)
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <h2 className="text-2xl font-bold mb-2">{destino}</h2>
        <p className="text-gray-600">{descricao}</p>
      </div>
    </div>
  );
}
