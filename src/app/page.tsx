import { PokemonsGridContainer } from "@/components/pokemons-grid-container";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page: string | undefined }>;
}) {
  const page = parseInt((await searchParams).page || "1", 10);
  return (
    <>
      <div className="font-sans p-4 sm:p-8">
        <main className="flex flex-col gap-[32px] row-start-2 ">
          <PokemonsGridContainer page={page} />
        </main>
      </div>
    </>
  );
}
