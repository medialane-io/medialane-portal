/* Visuals that belong to the AI agents page only. */

const EXCHANGE: { from: "agent" | "api"; status?: string; text: string }[] = [
  { from: "agent", text: "Request the license and AI policy of a work." },
  { from: "api", status: "402 Payment Required", text: "Credits needed. Price in USDC and payment address attached." },
  { from: "agent", text: "Send USDC from its own wallet, then repeat the request with proof of payment." },
  { from: "api", status: "200 OK", text: "The license and AI policy, plus credits left for the next calls." },
];

/** The x402 exchange as a conversation between an agent and the API. */
export function AgentExchange() {
  return (
    <figure aria-label="An agent paying for a call with x402" className="w-full max-w-[34rem] space-y-3">
      {EXCHANGE.map((turn, index) => {
        const agent = turn.from === "agent";
        return (
          <div key={index} className={`flex ${agent ? "justify-start" : "justify-end"}`}>
            <div
              className={`max-w-[85%] rounded-[1.5rem] px-5 py-4 ${
                agent ? "rounded-bl-md bg-white text-black" : "rounded-br-md bg-[hsl(var(--brand-maeve))] text-white"
              }`}
            >
              <p className={`text-xs font-semibold ${agent ? "text-black/50" : "text-white/75"}`}>{agent ? "Agent" : "Medialane API"}</p>
              {turn.status ? <p className="mt-1 font-display text-lg font-semibold">{turn.status}</p> : null}
              <p className={`mt-1 text-pretty text-[0.9375rem] leading-relaxed ${agent ? "text-black/80" : "text-white/90"}`}>{turn.text}</p>
            </div>
          </div>
        );
      })}
    </figure>
  );
}
