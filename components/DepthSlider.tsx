"use client";

import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import {
  DEFAULT_DEPTH,
  DEPTH_STOPS,
  MAX_DEPTH,
  applyDepth,
  clampDepth,
  depthFromColorScheme,
  readStoredDepth,
  storeDepth,
} from "@/theme/depth";

const THUMB_INSET = 14;

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notify(): void {
  listeners.forEach((listener) => listener());
}

function getSnapshot(): number {
  const value = document.documentElement.getAttribute("data-depth");
  return value === null ? DEFAULT_DEPTH : clampDepth(Number(value));
}

function getServerSnapshot(): number {
  return DEFAULT_DEPTH;
}

function commitDepth(next: number): void {
  const clamped = clampDepth(next);
  applyDepth(clamped, document.documentElement);
  storeDepth(clamped);
  notify();
}

const TYPING_TARGETS = "input, textarea, select, [contenteditable]";

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target instanceof HTMLElement && target.isContentEditable) return true;
  return target.closest(TYPING_TARGETS) !== null;
}

export function DepthSlider() {
  const depth = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const descriptionId = useId();

  useEffect(() => {
    const initial =
      readStoredDepth() ??
      depthFromColorScheme(
        window.matchMedia("(prefers-color-scheme: dark)").matches,
      );
    applyDepth(initial, document.documentElement);
    notify();
  }, []);

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.defaultPrevented) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key !== "d" && event.key !== "D") return;
      if (isTypingTarget(event.target)) return;
      commitDepth(getSnapshot() + (event.shiftKey ? -1 : 1));
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function depthFromPointer(clientX: number): number {
    const track = trackRef.current;
    if (!track) return depth;
    const rect = track.getBoundingClientRect();
    const usable = rect.width - THUMB_INSET * 2;
    const ratio = (clientX - rect.left - THUMB_INSET) / usable;
    return clampDepth(ratio * MAX_DEPTH);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const steps: Record<string, number> = {
      ArrowLeft: depth - 1,
      ArrowDown: depth - 1,
      PageDown: depth - 1,
      ArrowRight: depth + 1,
      ArrowUp: depth + 1,
      PageUp: depth + 1,
      Home: 0,
      End: MAX_DEPTH,
    };
    if (!(event.key in steps)) return;
    event.preventDefault();
    commitDepth(steps[event.key]);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    commitDepth(depthFromPointer(event.clientX));
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    commitDepth(depthFromPointer(event.clientX));
  }

  function onPointerEnd(event: PointerEvent<HTMLDivElement>) {
    dragging.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  const percent = (depth / MAX_DEPTH) * 100;

  return (
    <div
      data-no-ripple
      className="bg-water-deep/80 border-muted/30 fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full border py-1 pr-2 pl-4 backdrop-blur"
    >
      <span
        aria-hidden="true"
        className="label text-muted hidden whitespace-nowrap sm:inline [@media(hover:none)]:hidden"
      >
        Press D to dive
      </span>
      <span aria-hidden="true" className="label text-muted">
        Depth
      </span>
      <span id={descriptionId} className="sr-only">
        Press D to move to a deeper stop, or Shift and D to move to a shallower
        one.
      </span>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Depth"
        aria-valuemin={0}
        aria-valuemax={MAX_DEPTH}
        aria-valuenow={depth}
        aria-valuetext={DEPTH_STOPS[depth].name}
        aria-keyshortcuts="D"
        aria-describedby={descriptionId}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className="focus-visible:outline-accent relative h-11 w-36 cursor-pointer touch-none rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <div
          aria-hidden="true"
          className="bg-muted absolute top-1/2 h-px -translate-y-1/2"
          style={{ left: THUMB_INSET, right: THUMB_INSET }}
        />
        {DEPTH_STOPS.map((stop, index) => (
          <span
            key={stop.name}
            aria-hidden="true"
            className="bg-muted absolute top-1/2 h-2 w-px -translate-y-1/2"
            style={{
              left: `calc(${THUMB_INSET}px + (100% - ${THUMB_INSET * 2}px) * ${index / MAX_DEPTH})`,
            }}
          />
        ))}
        <span
          aria-hidden="true"
          className="bg-accent border-text absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{
            left: `calc(${THUMB_INSET}px + (100% - ${THUMB_INSET * 2}px) * ${percent / 100})`,
          }}
        />
      </div>
    </div>
  );
}
