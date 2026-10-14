import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";

export const metadata = { title: "Paiement confirmé" };

export default function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: { order?: string };
}) {
  const order = searchParams?.order;
  return (
    <section className="pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="container-x max-w-xl mx-auto text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" strokeWidth={1.5} />
        <div className="mt-8 flex items-center gap-3 justify-center">
          <span className="h-px w-8 bg-bronze" />
          <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">Paiement confirmé</span>
          <span className="h-px w-8 bg-bronze" />
        </div>
        <h1 className="heading-xl mt-6">Merci pour votre réservation.</h1>
        <p className="subtitle mt-6">
          Un conseiller FABI vous contacte dans les prochaines heures pour finaliser votre séjour.
        </p>
        {order && (
          <p className="mt-6 text-xs uppercase tracking-[0.28em] text-ink-500">
            Référence : <span className="text-ink-800">{order}</span>
          </p>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-bronze">Retour à l'accueil</Link>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Discuter sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
