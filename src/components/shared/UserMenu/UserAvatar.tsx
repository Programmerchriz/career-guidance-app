import { User } from "lucide-react";

interface UserAvatarProps {
  image?: string | null;
  name?: string | null;
}

export default function UserAvatar({ image, name }: UserAvatarProps) {
  if (image) {
    return (
      <img
        src={image}
        alt={name ?? "User"}
        className="h-10 w-10 rounded-full object-cover"
      />
    );
  }

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
      <User className="h-5 w-5" />
    </div>
  );
}
