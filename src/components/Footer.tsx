export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center p-4 mt-10">
      © {new Date().getFullYear()} Tiago Viagens - Todos os direitos reservados.
    </footer>
  );
}