import Link from "next/link";

export default function NotFound() {
  return (
    <div className="hero-in mx-auto max-w-6xl px-5 py-24 text-center">
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="mt-6 inline-block py-2 font-semibold underline decoration-sun decoration-2 underline-offset-4">
        Back to home
      </Link>
    </div>
  );
}
