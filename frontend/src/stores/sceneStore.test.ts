import { beforeEach, describe, expect, it, vi } from "vitest";
import { DIVE_TIMEOUT_MS, useSceneStore } from "@/stores/sceneStore";

describe("useSceneStore.dive", () => {
  beforeEach(() => {
    vi.useRealTimers();
    useSceneStore.setState({
      tier: "high",
      ready: true,
      reducedMotion: false,
      isDiving: false,
      overlayOpacity: 0,
      diveRunner: null,
    });
  });

  it("resolves immediately when the tier is 'off'", async () => {
    const runner = vi.fn(() => new Promise<void>(() => {}));
    useSceneStore.setState({ tier: "off", diveRunner: runner });

    await useSceneStore.getState().dive();

    expect(runner).not.toHaveBeenCalled();
    expect(useSceneStore.getState().isDiving).toBe(false);
  });

  it("resolves within the hard timeout even if the animation never completes", async () => {
    vi.useFakeTimers();
    const neverEndingRunner = vi.fn(() => new Promise<void>(() => {}));
    useSceneStore.setState({ diveRunner: neverEndingRunner });

    let resolved = false;
    const divePromise = useSceneStore
      .getState()
      .dive()
      .then(() => {
        resolved = true;
      });

    await vi.advanceTimersByTimeAsync(DIVE_TIMEOUT_MS - 10);
    expect(resolved).toBe(false);

    await vi.advanceTimersByTimeAsync(10);
    await divePromise;
    expect(resolved).toBe(true);
    expect(neverEndingRunner).toHaveBeenCalledTimes(1);
  });

  it("ignores a second dive call while one is already running", async () => {
    let finishFirst!: () => void;
    const runner = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finishFirst = resolve;
        }),
    );
    useSceneStore.setState({ diveRunner: runner });

    const first = useSceneStore.getState().dive();
    const second = useSceneStore.getState().dive();

    await second;
    finishFirst();
    await first;

    expect(runner).toHaveBeenCalledTimes(1);
  });
});
