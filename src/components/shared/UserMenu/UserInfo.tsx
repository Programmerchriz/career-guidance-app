interface UserInfoProps {
  name?: string | null;
  email?: string | null;
}

export default function UserInfo({ name, email }: UserInfoProps) {
  return (
    <div className="space-y-1">
      <p className="truncate font-semibold">{name ?? "New User"}</p>

      <p className="truncate text-xs text-muted-foreground">{email}</p>
    </div>
  );
}
