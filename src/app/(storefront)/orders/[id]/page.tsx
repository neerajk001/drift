import { Suspense } from "react";
import { OrderTracking } from "@/components/order-tracking";

export default async function OrderPage({
  params,
}: PageProps<"/orders/[id]">) {
  const { id } = await params;
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-20 text-center text-muted">
          Loading order…
        </div>
      }
    >
      <OrderTracking id={id} />
    </Suspense>
  );
}
