import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap" style={{ textAlign: "center" }}>
        <div className="eyebrow">Error 404</div>
        <h1>Page not found</h1>
        <p className="lead" style={{ margin: "0 auto 28px" }}>The page you&apos;re looking for doesn&apos;t exist or has moved. Try browsing our instruments or searching by name or code.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link className="btn btn-primary" href="/products">Browse instruments</Link>
          <Link className="btn btn-outline" href="/">Go to the home page</Link>
        </div>
      </div>
    </section>
  );
}
