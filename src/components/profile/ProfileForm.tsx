import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ProfileForm() {
  return (
    <form className="space-y-6 rounded-3xl border bg-card p-8">
      <Input placeholder="Full name" />

      <Input placeholder="Username" />

      <Input placeholder="Bio" />

      <Button>Save Changes</Button>
    </form>
  );
}
