"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import SearchBar from "./search-bar";

export default function Header() {
  const router = useRouter();

  return (
    <header className="w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link href={"/"}>
              <h1 className="text-2xl font-bold text-gray-900">PokéApp</h1>
            </Link>
          </div>

          <div className="flex items-center">
            <SearchBar
              onSelectPokemon={(pokemon) => {
                router.push(`/pokemon/${pokemon.name}`);
              }}
              placeholder="Choose a Pokemon..."
              className="w-64"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
