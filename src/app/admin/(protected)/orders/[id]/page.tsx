import { AdminOrderDetail } from "@/components/admin/order-detail";

export default async function AdminOrderPage({
  params,
}: PageProps<"/admin/orders/[id]">) {
  const { id } = await params;
  return <AdminOrderDetail id={id} />;
}
