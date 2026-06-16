"use client";

import { useEffect, useState } from "react";

import { CanAccess } from "@/components/auth/can-access";
import { PermissionGuard } from "@/components/auth/permission-guard";
import { DataError, TableLoading } from "@/components/data-state";
import { PageHeader } from "@/components/page-header";
import { PlaceholderDialog } from "@/components/placeholder-dialog";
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
import { getRoles } from "@/lib/api";
import type { Role } from "@/lib/types";

export default function RolesPage() {
  return (
    <PermissionGuard permission="ROLE_READ">
      <RolesContent />
    </PermissionGuard>
  );
}

function RolesContent() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRoles() {
      try {
        const response = await getRoles();
        if (active) {
          setRoles(response.roles);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load roles.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadRoles();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHeader
        title="Roles"
        description="Role definitions and their permissions."
        actions={
          <CanAccess permission="ROLE_ASSIGN">
            <PlaceholderDialog
              label="Assign role"
              title="Assign role"
              description="Role assignment is available from the users workflow when the backend endpoint is connected."
            />
          </CanAccess>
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
                  <TableHead>Code</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Permissions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.length ? (
                  roles.map((role) => (
                    <TableRow key={role.id ?? role.code}>
                      <TableCell className="font-medium">{role.code}</TableCell>
                      <TableCell>{role.name ?? "-"}</TableCell>
                      <TableCell>{role.description ?? "-"}</TableCell>
                      <TableCell>
                        <div className="flex max-w-lg flex-wrap gap-1">
                          {role.permissions?.length ? (
                            role.permissions.map((permission) => (
                              <Badge key={permission.code} variant="secondary">
                                {permission.code}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-muted-foreground">None</span>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      No roles found.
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
