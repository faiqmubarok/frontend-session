import { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "@/api/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";

import CardUser from "@/components/card-user";

export default function UserPage() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  // loading states
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // update modal state
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .finally(() => setLoadingUsers(false));
  }, []);

  // CREATE
  const handleAdd = async () => {
    if (!name) return;

    setSubmitting(true);
    const newUser = await createUser({
      name,
      email: `${name}@mail.com`,
      role: "student",
    });

    setUsers((prev) => [...prev, newUser]);
    setName("");
    setSubmitting(false);
  };

  // DELETE
  const handleDelete = async (id) => {
    setDeletingId(id);
    await deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setDeletingId(null);
  };

  // OPEN EDIT
  const openEditModal = (user) => {
    setSelectedUser(user);
    setEditName(user.name);
    setOpen(true);
  };

  // UPDATE
  const handleUpdate = async () => {
    setSubmitting(true);

    const updated = await updateUser(selectedUser.id, {
      ...selectedUser,
      name: editName,
    });

    setUsers((prev) =>
      prev.map((u) => (u.id === selectedUser.id ? updated : u))
    );

    setSubmitting(false);
    setOpen(false);
    setSelectedUser(null);
  };

  return (
    <div className="min-h-screen bg-background p-6 flex justify-center items-center">
      <Card className="mx-auto max-w-lg w-full">
        <CardHeader>
          <CardTitle>User Management</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* CREATE */}
          <div className="flex gap-2">
            <Input
              placeholder="Input name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button onClick={handleAdd} disabled={submitting}>
              {submitting ? <Spinner /> : "Add"}
            </Button>
          </div>

          {/* READ */}
          <ul className="space-y-2 overflow-y-auto pe-3 max-h-96">
            {loadingUsers ? (
              <div className="flex justify-center py-6">
                <Spinner className="h-6 w-6" />
              </div>
            ) : users.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No users found
              </p>
            ) : (
              users.map((user) => (
                <CardUser
                  key={user.id}
                  user={user}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                  loading={deletingId === user.id}
                />
              ))
            )}
          </ul>
        </CardContent>
      </Card>

      {/* UPDATE MODAL */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>

          <Input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="User name"
          />

          <DialogFooter>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={submitting}>
              {submitting ? <Spinner /> : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
