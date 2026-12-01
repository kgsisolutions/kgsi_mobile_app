import { router } from "expo-router";
import { Placeholder } from "../../components/ui";
import { useSession } from "../../lib/session";

export default function Profile() {
  const { signOut } = useSession();
  return (
    <Placeholder
      kicker="KGSI / EMPLOYEE"
      title="Profile"
      onSignOut={() => {
        signOut();
        router.replace("/");
      }}
    />
  );
}
