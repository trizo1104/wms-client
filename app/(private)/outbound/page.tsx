"use client";

import { Badge } from "@/components/ui/badge";
import { WmsListPage } from "@/components/wms/wms-list-page";
import { getOutbound } from "@/lib/api";
import type { Movement } from "@/lib/types";

export default function OutboundPage() {
  return (
    <WmsListPage<Movement>
      title="Outbound"
      description="Shipping documents placeholder for the WMS outbound workflow."
      permission="OUTBOUND_READ"
      createPermission="OUTBOUND_CREATE"
      createLabel="Create outbound"
      createTitle="Create outbound"
      emptyMessage="No outbound documents found."
      loadData={getOutbound}
      rowKey={(movement) => movement.id}
      columns={[
        {
          key: "code",
          title: "Code",
          render: (movement) => movement.code,
        },
        {
          key: "partner",
          title: "Customer",
          render: (movement) => movement.partner,
        },
        {
          key: "status",
          title: "Status",
          render: (movement) => <Badge variant="outline">{movement.status}</Badge>,
        },
        {
          key: "createdAt",
          title: "Created",
          render: (movement) => movement.createdAt,
        },
      ]}
    />
  );
}
