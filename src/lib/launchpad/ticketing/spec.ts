import { LAUNCHPAD } from "@/lib/launchpad/services";
import { toUnixSeconds } from "@/lib/launchpad/issuance-form";
import { newCollectionSpec, type NewCollectionChoice } from "@/lib/launchpad/collection-choice";
import { baseTerms, withPreset, type SaleTerms } from "@/lib/launchpad/terms";

export type GroupChoice = { kind: "existing"; contractAddress: string } | NewCollectionChoice;

export interface TicketingForm {
  collection: GroupChoice;
  name: string;
  description: string;
  artwork: File | null;
  validFrom: string;
  validUntil: string;
  supply: string;
  recipients: string[];
  terms: SaleTerms;
}

export function ticketTerms(): SaleTerms {
  return { ...withPreset(baseTerms(LAUNCHPAD.ticketing.run), "All Rights Reserved"), aiPolicy: "Not Allowed", royalty: 0 };
}

export function existingChoice(group: { contractAddress: string }): GroupChoice {
  return { kind: "existing", contractAddress: group.contractAddress };
}

export function ticketingRunSpec(form: TicketingForm) {
  const validFrom = toUnixSeconds(form.validFrom);
  const validUntil = toUnixSeconds(form.validUntil);
  const supply = form.supply.trim();

  return {
    collection: form.collection.kind === "new" ? newCollectionSpec(form.collection) : form.collection,
    terms: { ...form.terms, transferable: "Allowed" as const },
    name: form.name.trim(),
    description: form.description,
    ...(form.artwork ? { artwork: { name: form.artwork.name, size: form.artwork.size, type: form.artwork.type } } : {}),
    ...(validFrom !== null ? { validFrom } : {}),
    ...(validUntil !== null ? { validUntil } : {}),
    ...(supply ? { supply: Number(supply) } : {}),
    guests: form.recipients,
  };
}
