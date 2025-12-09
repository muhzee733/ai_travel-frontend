import Head from "next/head";

export default function UserAgreement() {
  return (
    <>
      <Head>
        <title>User Agreement | Airtrail</title>
        <meta name="description" content="Airtrail user agreement placeholder." />
      </Head>
      <div className="min-h-screen bg-slate-950 px-4 py-12 text-slate-50">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="text-3xl font-semibold">User Agreement</h1>
          <p className="text-slate-200/80">
            This is placeholder content for the User Agreement. Replace with your
            actual terms about account usage, responsibilities, acceptable use,
            and limitations.
          </p>
          <p className="text-slate-200/80">
            Users should review and accept the final agreement before using the
            service.
          </p>
        </div>
      </div>
    </>
  );
}
