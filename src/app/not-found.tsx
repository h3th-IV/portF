import Link from "next/link";

export const metadata = { title: "404" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col justify-center px-4 font-mono sm:px-6">
      <p className="text-sm text-muted">
        <span className="text-signal">$</span> cd ./this-page
      </p>
      <p className="mt-2 text-sm text-warn">bash: cd: ./this-page: No such file or directory</p>
      <h1 className="mt-8 font-sans text-3xl font-semibold text-fg">404. Nothing lives here.</h1>
      <p className="mt-3 font-sans text-muted">Either the link is stale or I moved things. Probably the second one.</p>
      <Link href="/" className="mt-8 w-fit rounded-md border border-line-strong px-3.5 py-2 text-sm text-fg hover:border-signal hover:text-signal">
        cd ~
      </Link>
    </main>
  );
}
