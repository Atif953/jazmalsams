import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-swiss-grid border-b border-[#E4E4E7]">
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <span className="rounded-full border border-[#E4E4E7] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-500">
          404 • Route Not Found
        </span>
        <h1 className="mt-6 font-heading text-4xl font-bold tracking-[-0.03em] text-[#09090B] sm:text-5xl">
          Page not available.
        </h1>
        <p className="mt-4 max-w-md text-[15px] text-zinc-600">
          The requested page is not part of the active route registry yet or may
          have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#09090B] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-zinc-800"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          <span>Return to Home</span>
        </Link>
      </Container>
    </section>
  );
}
