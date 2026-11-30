import { notFound } from "next/navigation";
import { findApartment, formatXOF } from "@/lib/apartments";
import PaymentChooser from "@/components/PaymentChooser";
import { Clock, MapPin, User as UserIcon } from "lucide-react";

export const metadata = { title: "Paiement de votre séjour" };

type Params = {
  order?: string;
  apt?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  amount?: string;
  name?: string;
  email?: string;
  phone?: string;
};

function nights(a?: string, b?: string) {
  if (!a || !b) return 0;
  const n = Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);
  return n > 0 ? n : 0;
}

export default function PaymentPage({ searchParams }: { searchParams: Params }) {
  const apt = searchParams.apt ? findApartment(searchParams.apt) : undefined;
  if (!apt || !searchParams.order || !searchParams.amount) notFound();

  const amount = Number(searchParams.amount);
  const nb = nights(searchParams.checkIn, searchParams.checkOut);
  const guests = Number(searchParams.guests || 2);

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 bg-paper-100/50 min-h-screen">
      <div className="container-x max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[10px] uppercase tracking-[0.35em] text-bronze">
            Paiement sécurisé
          </p>
          <h1 className="heading-xl mt-4">Finalisez votre séjour</h1>
          {searchParams.name && (
            <p className="subtitle mt-5">
              Bonjour {searchParams.name.split(" ")[0]}, votre réservation a été validée par notre équipe.
            </p>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Récap */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-bronze/25 bg-white shadow-card overflow-hidden">
              <div className="aspect-[4/3] relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={apt.images[0]} alt={apt.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.28em] text-bronze">
                  {apt.neighborhood}
                </p>
                <h2 className="mt-1 font-display font-black text-2xl uppercase text-ink-900">
                  {apt.name}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-500">
                  <MapPin className="h-3.5 w-3.5" /> {apt.city}, Sénégal
                </p>

                <div className="mt-5 space-y-3 text-sm border-t border-ink-100 pt-5">
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-bronze mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-ink-500">Arrivée</p>
                      <p className="text-ink-900 font-medium">
                        {searchParams.checkIn && new Date(searchParams.checkIn).toLocaleDateString("fr-FR")}
                        <span className="text-ink-500"> · dès {apt.checkInTime ?? "15:00"}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-bronze mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-ink-500">Départ</p>
                      <p className="text-ink-900 font-medium">
                        {searchParams.checkOut && new Date(searchParams.checkOut).toLocaleDateString("fr-FR")}
                        <span className="text-ink-500"> · avant {apt.checkOutTime ?? "11:00"}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <UserIcon className="h-4 w-4 text-bronze mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-ink-500">Voyageurs</p>
                      <p className="text-ink-900 font-medium">
                        {guests} personne{guests > 1 ? "s" : ""} · {nb} nuit{nb > 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-ink-100">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold uppercase text-ink-900">À payer</span>
                    <span className="font-display font-black text-2xl text-ink-900">
                      {formatXOF(amount)}
                    </span>
                  </div>
                  <p className="mt-2 text-[10px] uppercase tracking-widest text-ink-500">
                    Référence : {searchParams.order}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment chooser */}
          <div className="lg:col-span-3">
            <PaymentChooser
              apartment={apt}
              orderId={searchParams.order!}
              amount={amount}
              checkIn={searchParams.checkIn}
              checkOut={searchParams.checkOut}
              guests={guests}
              fullName={searchParams.name || ""}
              email={searchParams.email || ""}
              phone={searchParams.phone || ""}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
