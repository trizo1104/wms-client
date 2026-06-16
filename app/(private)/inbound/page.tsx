"use client";

import { Badge } from "@/components/ui/badge";
import { WmsListPage } from "@/components/wms/wms-list-page";
import { getInbound } from "@/lib/api";
import type { Movement } from "@/lib/types";

export default function InboundPage() {
  return (
    <WmsListPage<Movement>
      title="Inbound"
      description="Receiving documents placeholder for the WMS inbound workflow."
      permission="INBOUND_READ"
      createPermission="INBOUND_CREATE"
      createLabel="Create inbound"
      createTitle="Create inbound"
      emptyMessage="No inbound documents found."
      loadData={getInbound}
      rowKey={(movement) => movement.id}
      columns={[
        {
          key: "code",
          title: "Code",
          render: (movement) => movement.code,
        },
        {
          key: "partner",
          title: "Supplier",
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
