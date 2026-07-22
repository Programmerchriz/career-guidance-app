import { User } from "lucide-react";

interface Props {
  image?: string | null;
}

export default function AvatarPlaceholder({ image }: Props) {
  if (image) {
    return (
      <img
        src={image}
        alt="Avatar"
        className="h-28 w-28 rounded-full border object-cover"
      />
    );
  }

  return (
    <div className="flex h-28 w-28 items-center justify-center rounded-full border bg-muted">
      <User className="h-10 w-10 text-muted-foreground" />
    </div>
  );
}
