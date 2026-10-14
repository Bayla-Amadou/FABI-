import Link from "next/link";
import { XCircle } from "lucide-react";
import { site } from "@/lib/site";

export const metadata = { title: "Paiement non abouti" };

export default function PaymentErrorPage({
  searchParams,
}: {
  searchParams: { order?: string };
}) {
  const order = searchParams?.order;
  return (
    <section className="pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="container-x max-w-xl mx-auto text-center">
        <XCircle className="mx-auto h-16 w-16 text-red-500" strokeWidth={1.5} />
        <div className="mt-8 flex items-center gap-3 justify-center">
          <span className="h-px w-8 bg-bronze" />
          <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">Paiement non abouti</span>
          <span className="h-px w-8 bg-bronze" />
        </div>
        <h1 className="heading-xl mt-6">Une erreur est survenue.</h1>
        <p className="subtitle mt-6">
          Votre paiement n'a pas été confirmé. Aucun montant n'a été débité. Vous pouvez réessayer ou nous contacter directement.
        </p>
        {order && (
          <p className="mt-6 text-xs uppercase tracking-[0.28em] text-ink-500">
            Référence : <span className="text-ink-800">{order}</span>
          </p>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/apartments" className="btn-bronze">Réessayer</Link>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Nous contacter
          </a>
        </div>
      </div>
    </section>
  );
}
