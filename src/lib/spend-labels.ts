const LABELS: Record<string, string> = {
  "wallet:deploy": "Recipient accounts",
  "intent:mint": "Items created",
  "issuance:emission": "Assets sent",
  "intent:create-tier": "Ticket types created",
  "intent:create-collection": "Collections created",
  "metadata:upload-file": "Files stored",
  "metadata:upload-json": "Details stored",
  "paymaster:invoke-build": "Processing",
  "paymaster:invoke-execute": "Processing",
  "paymaster:deploy-build": "Account setup",
  "paymaster:deploy-execute": "Account setup",
  "rpc:call": "Network reads",
  "price:read": "Price lookups",
  "auth:email-send": "Emails sent",
  read: "API reads",
};

export function labelForAction(actionKey: string): string {
  const known = LABELS[actionKey];
  if (known) return known;
  const tail = actionKey.includes(":") ? actionKey.slice(actionKey.indexOf(":") + 1) : actionKey;
  const words = tail.replace(/[-_]/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
