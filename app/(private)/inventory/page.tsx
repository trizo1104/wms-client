"use client";

import { WmsListPage } from "@/components/wms/wms-list-page";
import { getInventory } from "@/lib/api";
import type { InventoryItem } from "@/lib/types";

export default function InventoryPage() {
  return (
    <WmsListPage<InventoryItem>
      title="Inventory"
      description="Current stock view placeholder for warehouse locations."
      permission="INVENTORY_READ"
      emptyMessage="No inventory records found."
      loadData={getInventory}
      rowKey={(item) => item.id}
      columns={[
        {
          key: "sku",
          title: "SKU",
          render: (item) => item.sku,
        },
        {
          key: "productName",
          title: "Product",
          render: (item) => item.productName,
        },
        {
          key: "location",
          title: "Location",
          render: (item) => item.location,
        },
        {
          key: "quantity",
          title: "Quantity",
          render: (item) => item.quantity.toLocaleString(),
        },
      ]}
    />
  );
}
