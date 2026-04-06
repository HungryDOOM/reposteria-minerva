import Link from "next/link";

const MainNavBar = () => {
  return (
    <nav className="flex items-center justify-start px-6 py-4 bg-black text-white gap-6">
      <Link href="/" className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-neutral-900">
        </div>
        <span className="font-bold tracking-wide">Repostería Minerva</span>
      </Link>
      <div className="flex gap-6">
        <Link href="/productos" className="hover:text-amber-500 transition-colors">Productos</Link>
        <Link href="/" className="hover:text-amber-500 transition-colors">Contacto</Link>
      </div>
    </nav>
  );
};

export default MainNavBar;