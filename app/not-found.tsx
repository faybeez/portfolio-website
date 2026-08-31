import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="label-mono text-amber-600">404</p>
      <h1 className="mt-4 font-sans text-display-2 font-medium tracking-tight text-ink">
        Page not <span className="font-serif italic text-amber-600">found</span>.
      </h1>
      <p className="mt-4 max-w-md text-ink-600">The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.</p>
      <Link href="/" className="link-underline label-mono mt-8 inline-block text-ink">← Back to home</Link>
    </div>
  );
}
