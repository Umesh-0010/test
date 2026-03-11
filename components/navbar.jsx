import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-100 p-4 shadow-md w-1/6 font-bold text-2xl ">
      <div className=" mx-auto flex  flex-col items-center justify-start gap-3 ">
        
        <Link href="/">
          <div className="text-blue-600 hover:text-blue-800 font-semibold items-start">Home</div>
        </Link>
        <Link href="/about">
          <div className="text-blue-600 hover:text-blue-800 font-semibold">About</div>
        </Link>
      </div>
    </nav>
  );
}