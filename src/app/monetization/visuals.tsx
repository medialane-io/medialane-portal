/* Visuals that belong to the Monetization page only. */

const SHARES: { name: string; note: string; tone: string; width: string }[] = [
  { name: "Owner", note: "Listing price, after royalty", tone: "bg-[hsl(var(--brand-blue))]", width: "flex-[8]" },
  { name: "Creator royalty", note: "Optional, set by the creator", tone: "bg-[hsl(var(--brand-purple))]", width: "flex-[1.6]" },
  { name: "Creators Fund", note: "1%, paid by the buyer", tone: "bg-[hsl(var(--brand-orange))]", width: "flex-[0.5]" },
];

/** The shares of a payment when a user sells an asset. */
export function SaleSplit() {
  return (
    <figure aria-label="How a payment is split" className="w-full max-w-[34rem] rounded-[1.75rem] bg-background p-7 shadow-[0_30px_80px_-40px_hsl(var(--brand-orange)/0.6)] sm:p-9">
      <p className="font-display text-2xl font-semibold text-foreground">Payment</p>
      <p className="mt-1 text-sm text-foreground/55">When a user sells an asset</p>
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
