export default function NotFound() {
  return (
    <main className="notfound">
      <div className="notfound-inner">
        <div className="kicker" style={{ color: "#75d9b3" }}>
          ERROR 404
        </div>
        <p className="notfound-code" aria-hidden="true">
          404
        </p>
        <h1>Page not found.</h1>
        <p>
          The page you&apos;re looking for doesn&apos;t exist or is no longer
          available.
        </p>
        <div className="notfound-rule" />
      </div>
    </main>
  );
}
