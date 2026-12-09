import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sec sec--hero nf">
      <div className="wrap nf__wrap">
        <h1 className="h-display h-display--md">This page has left the stage</h1>
        <Link href="/" className="btn btn--gold">
          Back to home
        </Link>
      </div>
    </section>
  );
}
