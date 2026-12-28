import Link from "next/link";
import Logo from "@/components/site/Logo";

export const metadata = {
  title: "Página no encontrada / Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-start justify-center gap-6 px-[clamp(20px,5vw,72px)] text-lg">
      <Logo size={96} />
      <h1 className="text-5xl font-bold tracking-tight">
        Esta puerta no abre
        <span lang="en" className="mt-2 block text-3xl">
          This door doesn&rsquo;t open
        </span>
      </h1>
      <p className="flex flex-wrap gap-6 font-bold underline underline-offset-4">
        <Link href="/es">Volver al inicio</Link>
        <Link href="/en" lang="en">
          Back to home
        </Link>
      </p>
    </main>
  );
}
