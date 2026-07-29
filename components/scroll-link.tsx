"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

type ScrollLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  targetId: string;
};

let cancelActiveScroll: (() => void) | null = null;

function scrollToTarget(target: HTMLElement) {
  cancelActiveScroll?.();

  const root = document.documentElement;
  const startY = window.scrollY;
  const scrollMargin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const targetY = Math.max(0, target.getBoundingClientRect().top + startY - scrollMargin);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: targetY, behavior: "auto" });
    return;
  }

  const distance = targetY - startY;
  const duration = Math.min(850, Math.max(350, Math.abs(distance) * 0.3));
  const previousScrollBehavior = root.style.scrollBehavior;
  const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);
  let animationFrame = 0;
  let startTime = 0;

  root.style.scrollBehavior = "auto";

  function cleanup() {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
    window.removeEventListener("pointerdown", cancel);
    window.removeEventListener("keydown", cancelOnKey);
    root.style.scrollBehavior = previousScrollBehavior;
    if (cancelActiveScroll === cancel) cancelActiveScroll = null;
  }

  function cancel() {
    window.cancelAnimationFrame(animationFrame);
    cleanup();
  }

  function cancelOnKey(event: KeyboardEvent) {
    if (scrollKeys.has(event.key)) cancel();
  }

  function step(time: number) {
    if (!startTime) startTime = time;
    const progress = Math.min((time - startTime) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 4);
    window.scrollTo(0, startY + distance * easedProgress);

    if (progress < 1) {
      animationFrame = window.requestAnimationFrame(step);
    } else {
      cleanup();
    }
  }

  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  window.addEventListener("pointerdown", cancel, { passive: true });
  window.addEventListener("keydown", cancelOnKey);
  cancelActiveScroll = cancel;
  animationFrame = window.requestAnimationFrame(step);
}

export function ScrollLink({ targetId, onClick, ...props }: ScrollLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    scrollToTarget(target);
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    event.currentTarget.closest("details")?.removeAttribute("open");
  }

  return <a {...props} href={`#${targetId}`} onClick={handleClick} />;
}
