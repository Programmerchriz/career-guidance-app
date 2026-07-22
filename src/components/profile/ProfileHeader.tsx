import AvatarPlaceholder from "./AvatarPlaceholder";
import type { User } from "@/types/user";

interface Props {
  user: User | null;
}

export default function ProfileHeader({ user }: Props) {
  return (
    <div className="flex flex-col items-center gap-5 rounded-3xl border bg-card p-10 text-center shadow-sm">
      <AvatarPlaceholder image={user?.avatarUrl} />

      <div>
        <h1 className="text-3xl font-bold">{user?.name ?? "Welcome"}</h1>

        <p className="text-muted-foreground">{user?.email}</p>
      </div>
    </div>
  );
}
