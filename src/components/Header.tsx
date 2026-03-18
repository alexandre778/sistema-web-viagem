import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Tiago Viagens</h1>

      <nav className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/passageiros">Passagens</Link>
        <Link href="/dashboard">Dashboard</Link>
      </nav>
    </header>
  );
}