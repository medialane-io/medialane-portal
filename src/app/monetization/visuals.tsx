import { ArrowLeft, ArrowRight } from "lucide-react";

/* Visuals that belong to the Monetization page only. */

const SHARES: { name: string; note: string; tone: string; width: string }[] = [
  { name: "Seller", note: "The rest of the price", tone: "bg-[hsl(var(--brand-blue))]", width: "flex-[8]" },
  { name: "Creator royalty", note: "Set by the creator", tone: "bg-[hsl(var(--brand-purple))]", width: "flex-[1.6]" },
  { name: "Creators Fund", note: "1% platform fee", tone: "bg-[hsl(var(--brand-orange))]", width: "flex-[0.5]" },
];

/** One sale, split at the moment it settles. */
export function SaleSplit() {
  return (
    <figure aria-label="How one sale is split" className="w-full max-w-[34rem] rounded-[1.75rem] bg-background p-7 shadow-[0_30px_80px_-40px_hsl(var(--brand-orange)/0.6)] sm:p-9">
      <p className="font-display text-2xl font-semibold text-foreground">One sale, settled at once</p>
      <p className="mt-1 text-sm text-foreground/55">Each share is paid in the same transaction that delivers the asset</p>
      <div aria-hidden className="mt-8 flex h-14 gap-1.5">
        {SHARES.map((share) => (
          <span key={share.name} className={`${share.width} ${share.tone} rounded-xl first:rounded-l-2xl last:rounded-r-2xl`} />
        ))}
      </div>
      <dl className="mt-6 space-y-3">
        {SHARES.map((share) => (
          <div key={share.name} className="flex items-center gap-3">
            <span aria-hidden className={`h-3 w-3 shrink-0 rounded-full ${share.tone}`} />
            <dt className="font-medium text-foreground">{share.name}</dt>
            <dd className="ml-auto text-sm text-foreground/60">{share.note}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-7 flex flex-wrap gap-2" aria-label="Accepted currencies">
        {["USDC", "USDT", "ETH", "STRK", "WBTC"].map((currency) => (
          <span key={currency} className="rounded-full bg-[hsl(var(--brand-orange)/0.12)] px-3 py-1 text-xs font-semibold text-foreground/80">
            {currency}
          </span>
        ))}
      </p>
    </figure>
  );
}

/** The asset and the payment cross in a single transaction: both move, or neither does. */
export function SettlementLanes() {
  const lane = "flex items-center gap-3 rounded-2xl px-5 py-4 text-white";
  return (
    <figure aria-label="Settlement of a sale" className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,14rem)_minmax(0,1fr)] md:items-stretch">
      <div className="grid gap-4">
        <div className={`${lane} bg-[hsl(var(--brand-blue))]`}>
          <span className="font-display text-lg font-semibold">Seller</span>
          <span className="ml-auto text-sm text-white/80">sends the asset</span>
          <ArrowRight aria-hidden className="h-5 w-5" />
        </div>
        <div className={`${lane} bg-[hsl(var(--brand-purple))]`}>
          <ArrowLeft aria-hidden className="h-5 w-5" />
          <span className="text-sm text-white/80">receives the payment</span>
          <span className="ml-auto font-display text-lg font-semibold">Seller</span>
        </div>
      </div>
      <div className="scene-hero on-dark grid place-items-center rounded-2xl px-6 py-6 text-center">
        <div>
          <p className="font-display text-xl font-semibold">One transaction</p>
          <p className="mt-1 text-sm text-white/70">Both move, or neither does</p>
        </div>
      </div>
      <div className="grid gap-4">
        <div className={`${lane} bg-[hsl(var(--brand-blue))]`}>
          <ArrowRight aria-hidden className="h-5 w-5" />
          <span className="text-sm text-white/80">receives the asset</span>
          <span className="ml-auto font-display text-lg font-semibold">Buyer</span>
        </div>
        <div className={`${lane} bg-[hsl(var(--brand-purple))]`}>
          <span className="font-display text-lg font-semibold">Buyer</span>
          <span className="ml-auto text-sm text-white/80">sends the payment</span>
          <ArrowLeft aria-hidden className="h-5 w-5" />
        </div>
      </div>
    </figure>
  );
}
