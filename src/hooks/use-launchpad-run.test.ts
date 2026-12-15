import { afterAll, afterEach, beforeEach, describe, expect, mock, test } from "bun:test";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import type { LaunchpadRun, RunReport } from "@medialane/sdk";
import { MissingFilesError } from "@/lib/launchpad/engine";

const real = {
  navigation: { ...(await import("next/navigation")) },
  wallet: { ...(await import("@/hooks/use-wallet-native-session")) },
  account: { ...(await import("@/hooks/use-portal-account")) },
  client: { ...(await import("@/hooks/use-runs-client")) },
};

const runOf = (id: string, status = "DRAFT", spec: object = {}) => ({ id, status, spec, quote: null }) as unknown as LaunchpadRun;
const reportOf = (id: string, status: RunReport["status"]) => ({ id, status, spec: {}, quote: null, refunded: 0, finishedAt: "" }) as unknown as RunReport;

let params = new URLSearchParams();
const replace = mock((url: string) => {
  params = new URL(url, "https://x.example").searchParams;
});
const router = { replace };
const refresh = mock(() => undefined);
const signer = { address: "0x1" };
const client = {
  get: mock(async (id: string) => runOf(id)),
  create: mock(async () => runOf("new")),
  update: mock(async (id: string) => runOf(id)),
  cancel: mock(async (id: string) => reportOf(id, "CANCELLED")),
};

mock.module("next/navigation", () => ({ ...real.navigation, useRouter: () => router, usePathname: () => "/launchpad/ip-ticketing", useSearchParams: () => params }));
mock.module("@/hooks/use-wallet-native-session", () => ({ ...real.wallet, useWalletNativeSession: () => ({ address: "0x1", signer, hasWallet: true, isDeployed: true }) }));
mock.module("@/hooks/use-portal-account", () => ({ ...real.account, usePortalSession: () => ({ account: { creditBalance: 10 }, refresh }) }));
mock.module("@/hooks/use-runs-client", () => ({ ...real.client, useRunsClient: () => client }));

const { useLaunchpadRun } = await import("./use-launchpad-run");

afterAll(() => {
  mock.module("next/navigation", () => real.navigation);
  mock.module("@/hooks/use-wallet-native-session", () => real.wallet);
  mock.module("@/hooks/use-portal-account", () => real.account);
  mock.module("@/hooks/use-runs-client", () => real.client);
});

const execute = mock<(run: LaunchpadRun, context: { files: Map<string, File> }) => Promise<LaunchpadRun | RunReport>>(async (run) => reportOf(run.id, "COMPLETED"));
const describeEvent = () => "Working";
const artwork = new File(["a"], "art.png", { type: "image/png" });

const start = (files = new Map<string, File>()) =>
  renderHook(() => useLaunchpadRun({ service: "ip-ticketing", describe: describeEvent, files, execute }));

beforeEach(() => {
  params = new URLSearchParams();
  for (const fn of [replace, refresh, client.get, client.create, client.update, client.cancel, execute]) fn.mockClear();
});
afterEach(cleanup);

describe("a launchpad run", () => {
  test("opens the run named in the address", async () => {
    params = new URLSearchParams("run=r1");
    const { result } = start();
    await waitFor(() => expect(result.current.run?.id).toBe("r1"));
  });

  test("says why a run could not be opened", async () => {
    params = new URLSearchParams("run=r1");
    client.get.mockImplementationOnce(async () => {
      throw new Error("Run not found");
    });
    const { result } = start();
    await waitFor(() => expect(result.current.error).toBe("Run not found"));
    expect(result.current.phase).toBe("idle");
  });

  test("the first save creates a run and puts it in the address", async () => {
    const { result } = start();
    await act(async () => result.current.save({ name: "x" }));
    expect(client.create).toHaveBeenCalledWith("ip-ticketing", { name: "x" });
    expect(replace).toHaveBeenCalledWith("/launchpad/ip-ticketing?run=new");
    expect(result.current.run?.id).toBe("new");
  });

  test("saving again updates the same draft", async () => {
    const { result } = start();
    await act(async () => result.current.save({ name: "x" }));
    await act(async () => result.current.save({ name: "y" }));
    expect(client.create).toHaveBeenCalledTimes(1);
    expect(client.update).toHaveBeenCalledWith("new", { name: "y" });
  });

  test("knows when the form no longer matches what was saved", async () => {
    const { result } = start();
    await act(async () => result.current.save({ guests: ["a@x.com"] }));
    expect(result.current.unsaved({ guests: ["a@x.com"] })).toBe(false);
    expect(result.current.unsaved({ guests: ["b@x.com"] })).toBe(true);
    expect(result.current.unsaved(null)).toBe(true);
  });

  test("a failed save leaves the changes unsaved", async () => {
    const { result } = start();
    await act(async () => result.current.save({ name: "x" }));
    client.update.mockImplementationOnce(async () => {
      throw new Error("Offline");
    });
    await act(async () => result.current.save({ name: "y" }));
    expect(result.current.unsaved({ name: "y" })).toBe(true);
  });

  test("a reopened draft can be paid for while the form is empty", async () => {
    params = new URLSearchParams("run=r1");
    const { result } = start();
    await waitFor(() => expect(result.current.run?.id).toBe("r1"));
    expect(result.current.unsaved(null)).toBe(false);
    expect(result.current.unsaved({ name: "x" })).toBe(true);
  });

  test("cancelling refreshes the balance", async () => {
    const { result } = start();
    await act(async () => result.current.save({}));
    await act(async () => result.current.cancel());
    expect(result.current.status).toBe("CANCELLED");
    expect(refresh).toHaveBeenCalled();
  });

  test("starting over leaves the old run behind, even if it was still loading", async () => {
    params = new URLSearchParams("run=r1");
    const { result, rerender } = start();
    await waitFor(() => expect(result.current.run?.id).toBe("r1"));
    let finish: (run: LaunchpadRun) => void = () => {};
    client.get.mockImplementationOnce(() => new Promise((resolve) => (finish = resolve)));
    act(() => result.current.startOver());
    rerender();
    await act(async () => finish(runOf("r1", "COMPLETED")));
    expect(result.current.run).toBeNull();
    expect(replace).toHaveBeenLastCalledWith("/launchpad/ip-ticketing");
  });

  test("a file the run is missing can be attached after it is paid for", async () => {
    execute.mockImplementationOnce(async () => {
      throw new MissingFilesError(["art.png"]);
    });
    const { result } = start();
    await act(async () => result.current.start(runOf("r1", "PAID")));
    expect(result.current.missing).toEqual(["art.png"]);
    act(() => result.current.attach([artwork]));
    expect(result.current.missing).toEqual([]);
    await act(async () => result.current.start(result.current.run as LaunchpadRun));
    expect(execute.mock.calls[1]![1].files.get("art.png")).toBe(artwork);
    expect(result.current.status).toBe("COMPLETED");
  });
});
