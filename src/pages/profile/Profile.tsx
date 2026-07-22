import Section from "@/components/shared/Section";

import ProfileHeader from "@/components/profile/ProfileHeader";
import ProfileForm from "@/components/profile/ProfileForm";
import AccountSettings from "@/components/profile/AccountSettings";

import { useAuth } from "@/hooks/useAuth";

export default function Profile() {
  const { user } = useAuth();

  return (
    <Section className="py-20">
      <div className="mx-auto max-w-5xl space-y-8">
        <ProfileHeader user={user} />

        <ProfileForm />

        <AccountSettings />
      </div>
    </Section>
  );
}
