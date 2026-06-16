"use client";

import { useEffect, useState } from "react";
import { MoreHorizontal } from "lucide-react";

import { CanAccess } from "@/components/auth/can-access";
import { PermissionGuard } from "@/components/auth/permission-guard";
import { DataError, TableLoading } from "@/components/data-state";
import { PageHeader } from "@/components/page-header";
import { PlaceholderDialog } from "@/components/placeholder-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getUsers } from "@/lib/api";
import type { User } from "@/lib/types";

export default function UsersPage() {
  return (
    <PermissionGuard permission="USER_READ">
      <UsersContent />
    </PermissionGuard>
  );
}

function UsersContent() {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      try {
        const response = await getUsers({ page: 0, size: 20 });
        if (active) {
          setUsers(response.users);
          setTotal(response.total);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load users.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadUsers();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHeader
        title="Users"
        description={`User accounts from Auth service${total ? ` (${total} total)` : ""}.`}
        actions={
          <CanAccess permission="USER_CREATE">
            <PlaceholderDialog
              label="Create user"
              title="Create user"
              description="The create user form can be wired to POST /auth/users when needed."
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
                  <TableHead>Username</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Roles</TableHead>
                  <TableHead className="w-12 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.length ? (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.username}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{user.status ?? "UNKNOWN"}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {user.roles?.length ? (
                            user.roles.map((role) => (
                              <Badge key={role.code} variant="secondary">
                                {role.code}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-muted-foreground">None</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal />
                              <span className="sr-only">Open user actions</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <CanAccess permission="USER_UPDATE">
                              <DropdownMenuItem>Edit</DropdownMenuItem>
                            </CanAccess>
                            <CanAccess permission="ROLE_ASSIGN">
                              <DropdownMenuItem>Assign role</DropdownMenuItem>
                            </CanAccess>
                            <CanAccess permission="USER_DELETE">
                              <DropdownMenuItem variant="destructive">
                                Delete
                              </DropdownMenuItem>
                            </CanAccess>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      No users found.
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
