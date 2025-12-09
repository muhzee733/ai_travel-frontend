import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";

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
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-200">
          Checking access...
        </div>
      );
    }

    return <Component {...props} />;
  };
}
