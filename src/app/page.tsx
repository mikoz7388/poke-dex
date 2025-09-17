import { PokemonsGridContainer } from "@/components/pokemons-grid-container";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page: string | undefined }>;
}) {
  const page = parseInt((await searchParams).page || "1", 10);
  return (
    <>
      <h1>Header</h1>
      <div className="font-sans p-8 pb-20 gap-16 sm:p-20">
        <main className="flex flex-col gap-[32px] row-start-2 ">
          <PokemonsGridContainer page={page} />
        </main>
      </div>
    </>
  );
}
