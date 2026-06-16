"use client";

import { useEffect, useState } from "react";

import { PermissionGuard } from "@/components/auth/permission-guard";
import { DataError, TableLoading } from "@/components/data-state";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getPermissions } from "@/lib/api";
import type { Permission } from "@/lib/types";

export default function PermissionsPage() {
  return (
    <PermissionGuard permission="PERMISSION_READ">
      <PermissionsContent />
    </PermissionGuard>
  );
}

function PermissionsContent() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadPermissions() {
      try {
        const response = await getPermissions();
        if (active) {
          setPermissions(response.permissions);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load permissions.",
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadPermissions();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHeader
        title="Permissions"
        description="Permission list endpoint placeholder. Frontend RBAC still uses permissions from GET /auth/me."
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
                  <TableHead>Code</TableHead>
                  <TableHead>Module</TableHead>
                  {/* <TableHead>Name</TableHead> */}
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissions.length ? (
                  permissions.map((permission) => (
                    <TableRow key={permission.id ?? permission.code}>
                      <TableCell>
                        <Badge variant="outline">{permission.code}</Badge>
                      </TableCell>
                      <TableCell>{permission.module ?? "-"}</TableCell>
                      {/* <TableCell>{permission.name ?? "-"}</TableCell> */}
                      <TableCell>{permission.description ?? "-"}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      No permission list endpoint connected yet.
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

