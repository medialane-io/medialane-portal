"use client";

import { createContext, useContext } from "react";

/** Whether this device holds the signed-in account's wallet. Set by the wallet layer; false while signed out. */
export const WalletStatusContext = createContext(false);

export const useHasWallet = () => useContext(WalletStatusContext);
