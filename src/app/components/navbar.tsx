import Link from "next/link";

export default function Navbar() {
  return (
    <nav className=" text-[#ebe8dc] px-38 py-5 flex justify-between items-center fixed w-full top-0 z-10 backdrop-blur-lg">
      {/* Logo */}
      <Link href="/" className="text-2xl font-bold">Portfolio ── ✦</Link>

      {/* Links */}
      <div className="space-x-7 text-[16px] font-semibold">
        <Link href="/" className="hover:text-gray-400">Home</Link>
        <Link href="about" className="hover:text-gray-400">About</Link>
        <Link href="/login" className="hover:text-gray-400">Skills</Link>
         <Link href="/login" className="hover:text-gray-400">Portfolio</Link>
        <Link href="/signup" className="hover:text-gray-400">Contact</Link>
      </div>
    </nav>
  );
}