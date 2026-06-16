"use client";

import { Badge } from "@/components/ui/badge";
import { WmsListPage } from "@/components/wms/wms-list-page";
import { getProducts } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function ProductsPage() {
  return (
    <WmsListPage<Product>
      title="Products"
      description="Product catalog UI placeholder for the WMS service."
      permission="PRODUCT_READ"
      createPermission="PRODUCT_CREATE"
      createLabel="Create product"
      createTitle="Create product"
      emptyMessage="No products found."
      loadData={getProducts}
      rowKey={(product) => product.id}
      columns={[
        {
          key: "sku",
          title: "SKU",
          render: (product) => product.sku,
        },
        {
          key: "name",
          title: "Name",
          render: (product) => product.name,
        },
        {
          key: "category",
          title: "Category",
          render: (product) => product.category,
        },
        {
          key: "status",
          title: "Status",
          render: (product) => <Badge variant="outline">{product.status}</Badge>,
        },
      ]}
    />
  );
}
