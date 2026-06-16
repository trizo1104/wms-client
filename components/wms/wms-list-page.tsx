"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { CanAccess } from "@/components/auth/can-access";
import { PermissionGuard } from "@/components/auth/permission-guard";
import { DataError, TableLoading } from "@/components/data-state";
import { PageHeader } from "@/components/page-header";
import { PlaceholderDialog } from "@/components/placeholder-dialog";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PermissionCode } from "@/lib/types";

type Column<T> = {
  key: string;
  title: string;
  render: (item: T) => ReactNode;
};

type WmsListPageProps<T> = {
  title: string;
  description: string;
  permission: PermissionCode;
  createPermission?: PermissionCode;
  createLabel?: string;
  createTitle?: string;
  emptyMessage: string;
  columns: Column<T>[];
  loadData: () => Promise<T[]>;
  rowKey: (item: T) => string;
};

export function WmsListPage<T>({
  title,
  description,
  permission,
  createPermission,
  createLabel,
  createTitle,
  emptyMessage,
  columns,
  loadData,
  rowKey,
}: WmsListPageProps<T>) {
  return (
    <PermissionGuard permission={permission}>
      <WmsListContent
        title={title}
        description={description}
        createPermission={createPermission}
        createLabel={createLabel}
        createTitle={createTitle}
        emptyMessage={emptyMessage}
        columns={columns}
        loadData={loadData}
        rowKey={rowKey}
      />
    </PermissionGuard>
  );
}

function WmsListContent<T>({
  title,
  description,
  createPermission,
  createLabel,
  createTitle,
  emptyMessage,
  columns,
  loadData,
  rowKey,
}: Omit<WmsListPageProps<T>, "permission">) {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadItems() {
      try {
        const response = await loadData();
        if (active) {
          setItems(response);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load data.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadItems();

    return () => {
      active = false;
    };
  }, [loadData]);

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        actions={
          createPermission && createLabel && createTitle ? (
            <CanAccess permission={createPermission}>
              <PlaceholderDialog label={createLabel} title={createTitle} />
            </CanAccess>
          ) : null
        }
      />
      <Card>
        <CardContent className="pt-6">
          {isLoading ? (
            <TableLoading />
          ) : error ? (
            <DataError message={error} />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  {columns.map((column) => (
                    <TableHead key={column.key}>{column.title}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.length ? (
                  items.map((item) => (
                    <TableRow key={rowKey(item)}>
                      {columns.map((column) => (
                        <TableCell key={column.key}>
                          {column.render(item)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      {emptyMessage}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
}
