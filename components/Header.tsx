import { Suspense } from "react";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <nav className="max-w-4xl mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-bold">My Portfolio</div>

        <Suspense fallback={<div>Loading navigation...</div>}>
          <NavLinks />
        </Suspense>
      </nav>
    </header>
  );
}