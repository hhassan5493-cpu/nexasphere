import Link from "next/link";
export default function NotFound(){return <main className="not-found"><strong>404</strong><h1>Page not found</h1><p className="muted">The page may have moved or the address may be incorrect.</p><Link className="admin-link" href="/">Return home</Link></main>}
