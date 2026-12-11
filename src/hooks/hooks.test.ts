import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { mockApi } from "../test/helpers";
import { useDebouncedValue } from "./useDebouncedValue";
import { useFetch } from "./useFetch";
import { useLocalStorage } from "./useLocalStorage";

afterEach(() => vi.useRealTimers());

describe("useFetch", () => {
  it("goes from loading to data", async () => {
    mockApi(() => ({ body: ["listing"] }));
    const { result } = renderHook(() => useFetch<string[]>("/listings"));
    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.data).toEqual(["listing"]));
    expect(result.current.isLoading).toBe(false);
  });

  it("reports an error and recovers after retry", async () => {
    let status = 500;
    mockApi(() => ({ status, body: ["listing"] }));
    const { result } = renderHook(() => useFetch<string[]>("/listings"));
    await waitFor(() => expect(result.current.error).toBeDefined());
    status = 200;
    act(() => result.current.retry());
    await waitFor(() => expect(result.current.data).toEqual(["listing"]));
    expect(result.current.error).toBeUndefined();
  });
});

describe("useLocalStorage", () => {
  it("restores the saved value after remounting", () => {
    const first = renderHook(() => useLocalStorage("key", 0));
    act(() => first.result.current[1](5));
    first.unmount();
    const second = renderHook(() => useLocalStorage("key", 0));
    expect(second.result.current[0]).toBe(5);
  });

  it("falls back to the initial value when the stored one is broken", () => {
    localStorage.setItem("key", "{broken");
    const { result } = renderHook(() => useLocalStorage("key", "initial"));
    expect(result.current[0]).toBe("initial");
  });
});

describe("useDebouncedValue", () => {
  it("changes only after the delay", () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ value }) => useDebouncedValue(value, 300), {
      initialProps: { value: "к" },
    });
    rerender({ value: "кофе" });
    act(() => vi.advanceTimersByTime(299));
    expect(result.current).toBe("к");
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("кофе");
  });
});
