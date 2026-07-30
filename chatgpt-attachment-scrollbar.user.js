// ==UserScript==
// @name         ChatGPT 附件滚动条
// @namespace    https://chatgpt.com/
// @version      1.1.0
// @description  在 ChatGPT 附件超出可见宽度时显示可拖动的横向滚动条。
// @author       Goodman
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @run-at       document-idle
// @grant        GM_addStyle
// @noframes
// ==/UserScript==

(() => {
  "use strict";

  const ENHANCED_CLASS = "chatgpt-attachment-scrollbar";
  const OVERFLOWING_CLASS = "chatgpt-attachment-scrollbar-overflowing";
  const CANDIDATE_SELECTOR = [
    ".horizontal-scroll-fade-mask",
    ".no-scrollbar.overflow-x-auto",
    '[class*="horizontal-scroll-fade-mask"]'
  ].join(",");
  const trackedStrips = new Set();
  const pendingCandidates = new Set();

  GM_addStyle(`
    body
      .chatgpt-attachment-scrollbar.chatgpt-attachment-scrollbar-overflowing {
      overflow-x: auto !important;
      padding-bottom: 12px !important;
      scrollbar-color: #d6d6d6 transparent !important;
      scrollbar-gutter: stable !important;
      scrollbar-width: auto !important;
      mask-image: none !important;
      -webkit-mask-image: none !important;
    }

    body
      .chatgpt-attachment-scrollbar.chatgpt-attachment-scrollbar-overflowing::-webkit-scrollbar {
      display: block !important;
      height: 10px !important;
    }

    body
      .chatgpt-attachment-scrollbar.chatgpt-attachment-scrollbar-overflowing::-webkit-scrollbar-track {
      background: transparent !important;
    }

    body
      .chatgpt-attachment-scrollbar.chatgpt-attachment-scrollbar-overflowing::-webkit-scrollbar-thumb {
      min-width: 44px;
      background: #d6d6d6 !important;
      background-clip: padding-box !important;
      border: 2px solid transparent !important;
      border-radius: 999px !important;
    }

    body
      .chatgpt-attachment-scrollbar.chatgpt-attachment-scrollbar-overflowing::-webkit-scrollbar-thumb:hover {
      background: #565656 !important;
      background-clip: padding-box !important;
    }
  `);

  function hasFileTileClass(element) {
    return (
      element instanceof HTMLElement &&
      Array.from(element.classList).some((name) => name.includes("file-tile"))
    );
  }

  function containsFileTile(element) {
    return (
      hasFileTileClass(element) ||
      element.querySelector('[class*="file-tile"]') !== null
    );
  }

  function isAttachmentStrip(element) {
    if (!(element instanceof HTMLElement)) {
      return false;
    }

    const overflowX = getComputedStyle(element).overflowX;
    if (
      !element.classList.contains("overflow-x-auto") &&
      overflowX !== "auto" &&
      overflowX !== "scroll"
    ) {
      return false;
    }

    return containsFileTile(element);
  }

  function updateOverflowState(element) {
    if (!element.isConnected || !trackedStrips.has(element)) {
      return;
    }

    const isOverflowing = element.scrollWidth > element.clientWidth + 1;
    element.classList.toggle(OVERFLOWING_CLASS, isOverflowing);
    element.dataset.chatgptAttachmentScrollbar = isOverflowing
      ? "visible"
      : "hidden";
  }

  const resizeObserver = new ResizeObserver((entries) => {
    entries.forEach(({ target }) => {
      updateOverflowState(target);
    });
  });

  function stopTracking(element) {
    if (!trackedStrips.delete(element)) {
      return;
    }

    resizeObserver.unobserve(element);
    element.classList.remove(ENHANCED_CLASS, OVERFLOWING_CLASS);
    delete element.dataset.chatgptAttachmentScrollbar;
  }

  function processCandidate(element) {
    if (
      !element.isConnected ||
      !element.matches(CANDIDATE_SELECTOR) ||
      !isAttachmentStrip(element)
    ) {
      stopTracking(element);
      return;
    }

    if (!trackedStrips.has(element)) {
      trackedStrips.add(element);
      element.classList.add(ENHANCED_CLASS);
      resizeObserver.observe(element);
    }

    updateOverflowState(element);
  }

  function queueCandidate(element) {
    if (element instanceof HTMLElement) {
      pendingCandidates.add(element);
    }
  }

  function queueClosestCandidate(node) {
    if (!(node instanceof Element)) {
      return;
    }

    if (trackedStrips.has(node) || node.matches(CANDIDATE_SELECTOR)) {
      queueCandidate(node);
    }

    queueCandidate(node.closest(CANDIDATE_SELECTOR));
  }

  function queueCandidatesIn(node) {
    if (!(node instanceof Element)) {
      return;
    }

    queueClosestCandidate(node);
    node.querySelectorAll(CANDIDATE_SELECTOR).forEach(queueCandidate);
  }

  function cleanUpDetachedStrips() {
    trackedStrips.forEach((element) => {
      if (!element.isConnected) {
        stopTracking(element);
      }
    });
  }

  let updateScheduled = false;
  let cleanupNeeded = false;

  function scheduleUpdate() {
    if (
      updateScheduled ||
      (!cleanupNeeded && pendingCandidates.size === 0)
    ) {
      return;
    }

    updateScheduled = true;
    requestAnimationFrame(() => {
      updateScheduled = false;

      if (cleanupNeeded) {
        cleanupNeeded = false;
        cleanUpDetachedStrips();
      }

      const candidates = Array.from(pendingCandidates);
      pendingCandidates.clear();
      candidates.forEach(processCandidate);
    });
  }

  document.querySelectorAll(CANDIDATE_SELECTOR).forEach(queueCandidate);
  scheduleUpdate();

  const mutationObserver = new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.type === "attributes") {
        queueClosestCandidate(record.target);
        return;
      }

      queueClosestCandidate(record.target);
      record.addedNodes.forEach(queueCandidatesIn);
      cleanupNeeded ||= record.removedNodes.length > 0;
    });

    scheduleUpdate();
  });
  mutationObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
    childList: true,
    subtree: true
  });

  document.addEventListener(
    "load",
    (event) => {
      queueClosestCandidate(event.target);
      scheduleUpdate();
    },
    true
  );
})();
