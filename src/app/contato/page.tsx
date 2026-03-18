export default function Contato() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Entre em Contato</h1>

      <form className="space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Seu Nome"
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Seu Email"
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Mensagem"
          className="w-full border p-2 rounded"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Enviar
        </button>
      </form>
    </div>
  );
}