import { CollectionView } from "@/components/collection-view";

export default async function CollectionsPage({
  searchParams,
}: PageProps<"/collections">) {
  const sp = await searchParams;
  const sort = typeof sp.sort === "string" ? sp.sort : "featured";
  const sale = sp.sale === "1";

  return (
    <CollectionView
      initialSort={sort}
      saleOnly={sale}
      title={sale ? "Sale" : "All Products"}
      tagline={
        sale
          ? "Limited-time markdowns across the collection."
          : "Every piece in the DRIFT collection, in one place."
      }
    />
  );
}
