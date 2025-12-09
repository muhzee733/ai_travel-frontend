import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { LoadingScreen } from "@/components/LoadingScreen";

export function withAuth(Component) {
  return function Protected(props) {
    const { status } = useSession();
    const router = useRouter();

    useEffect(() => {
      if (status === "unauthenticated") {
        const target = encodeURIComponent(router.asPath || "/dashboard");
        router.replace(`/login?callbackUrl=${target}`);
      }
    }, [router, status]);

    if (status === "loading") {
      return <LoadingScreen message="Checking access..." />;
    }

    if (status === "unauthenticated") {
      return <LoadingScreen message="Redirecting to login..." />;
    }

    return <Component {...props} />;
  };
}
