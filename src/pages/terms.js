import Head from "next/head";

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>Terms & Conditions | Airtrail</title>
        <meta name="description" content="Airtrail terms and conditions placeholder." />
      </Head>
      <div className="min-h-screen bg-slate-950 px-4 py-12 text-slate-50">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="text-3xl font-semibold">Terms & Conditions</h1>
          <p className="text-slate-200/80">
            This is placeholder content for the Terms & Conditions. Replace with
            your rules for using the service, liability clauses, and other legal
            details.
          </p>
          <p className="text-slate-200/80">
            These terms will be updated with the final legal text before launch.
          </p>
        </div>
      </div>
    </>
  );
}
