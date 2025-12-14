import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import { SquarePen, Trash } from "lucide-react";

const getInitials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

const CardUser = ({ user, onEdit, onDelete, loading }) => {
  return (
    <li className="flex items-center justify-between rounded-md border px-3 py-2 gap-2">
      <div className="flex items-center gap-3 min-w-0">
        <Avatar className="h-9 w-9 shrink-0">
          <AvatarImage src={user.avatar || undefined} />
          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
        </Avatar>

        <div className="flex flex-col min-w-0 flex-1">
          <span className="font-medium truncate">{user.name}</span>
          <span className="text-sm text-muted-foreground truncate">
            {user.email}
          </span>
        </div>
      </div>

      <div className="flex gap-2 shrink-0">
        <Button size="icon" variant="secondary" onClick={() => onEdit(user)}>
          <SquarePen className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          variant="destructive"
          disabled={loading}
          onClick={() => onDelete(user.id)}
        >
          {loading ? <Spinner /> : <Trash className="h-4 w-4" />}
        </Button>
      </div>
    </li>
  );
};

export default CardUser;
