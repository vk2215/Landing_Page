export default function Header() {
  return (
    <header className="w-full py-4 px-6 flex justify-between items-center">
      <div className="text-2xl font-bold">Aurora</div>
      <nav className="hidden md:flex gap-6 text-sm">
        <a href="#">Features</a>
        <a href="#">Pricing</a>
        <a href="#">Contact</a>
      </nav>
      <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm">
        Get Started
      </button>
    </header>
  );
}
