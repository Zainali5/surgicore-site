import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <div className="wrap" style={{ textAlign: "center", padding: "40px 0" }}>
        <div className="eyebrow">404</div>
        <h1 style={{ color: "var(--navy)" }}>Page not found</h1>
        <p className="lead" style={{ margin: "0 auto 24px" }}>The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link className="btn btn-primary" href="/products">Browse products</Link>{" "}
        <Link className="btn btn-outline" href="/">Go to home page</Link>
      </div>
    </section>
  );
}
