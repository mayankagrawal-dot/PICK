"use client";

import { useEffect, useRef, useState } from "react";
import { buildDemoFocusSessions, buildDemoPickups } from "@/lib/demoData";
import { DAILY_GOAL, FOCUS_MINUTES, TREND_DAYS, TRIGGERS } from "@/lib/constants";
import { clearAllData, loadFocusSessions, loadPickups, saveFocusSessions, savePickups, uid } from "@/lib/storage";
import { computeStreak, getPickupsForDay } from "@/lib/stats";
import type { FocusSession, PickupEvent, Trigger } from "@/lib/types";
import { TrendChart, UrgeMap } from "./charts";
import { Confetti } from "./confetti";
import { FocusOverlay, FocusResultOverlay, type FocusResult } from "./focus-overlays";
import { LogHero, MobileLogBar } from "./log-hero";
import { ExperimentPanel, InsightsPanel, RecentList } from "./panels";
import { ReasonDialog } from "./reason-dialog";
import { DashboardSkeleton } from "./skeleton";
import { StatsGrid } from "./stats";

interface ActiveFocusSprint {
  sessionId: string;
  secondsLeft: number;
  interruptions: number;
}

/** True when a key press should be left to the focused control (buttons, inputs, links…). */
function isInteractive(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el || el === document.body) return false;
  return Boolean(
    el.closest("button, a, input, textarea, select, summary, dialog, [contenteditable='true'], [role='button'], [role='radio'], [role='checkbox'], [role='tab']")
  );
}

export function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [pickups, setPickups] = useState<PickupEvent[]>([]);
  const [focusSessions, setFocusSessions] = useState<FocusSession[]>([]);
  const [reasonOpen, setReasonOpen] = useState(false);
  const [activeSprint, setActiveSprint] = useState<ActiveFocusSprint | null>(null);
  const [focusResult, setFocusResult] = useState<FocusResult | null>(null);
  const [confetti, setConfetti] = useState(0);
  const [streakPulse, setStreakPulse] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const logButtonRef = useRef<HTMLButtonElement>(null);
  const prevStreak = useRef<number | null>(null);
  const userLogged = useRef(false);

  // Load from localStorage once, on mount, to avoid SSR/CSR hydration mismatches.
  useEffect(() => {
    setPickups(loadPickups());
    setFocusSessions(loadFocusSessions());
    setMounted(true);
    // The PWA "Log a pickup" shortcut opens /app?log=1 straight into the logger.
    const params = new URLSearchParams(window.location.search);
    if (params.get("log") === "1") {
      setReasonOpen(true);
      params.delete("log");
      const qs = params.toString();
      window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
    }
  }, []);

  useEffect(() => {
    if (mounted) savePickups(pickups);
  }, [pickups, mounted]);

  useEffect(() => {
    if (mounted) saveFocusSessions(focusSessions);
  }, [focusSessions, mounted]);

  const streak = computeStreak(pickups);

  // Celebrate when a pickup the user just logged extends their streak.
  useEffect(() => {
    if (!mounted) return;
    if (prevStreak.current !== null && userLogged.current && streak > prevStreak.current) {
      setStreakPulse((n) => n + 1);
      setConfetti((n) => n + 1);
      setAnnouncement(`Streak extended to ${streak} day${streak === 1 ? "" : "s"}.`);
    }
    prevStreak.current = streak;
    userLogged.current = false;
  }, [streak, mounted]);

  function addPickup(trigger: Trigger, intentional: boolean, focusSessionId: string | null = null) {
    userLogged.current = true;
    setPickups((prev) => [
      ...prev,
      { id: uid("pickup"), timestamp: new Date().toISOString(), trigger, intentional, focusSessionId },
    ]);
    const todayCount = getPickupsForDay(pickups, 0).length + 1;
    setAnnouncement(
      `Pickup logged. ${todayCount} today${
        todayCount === DAILY_GOAL + 1 ? " — past your goal, and that's okay. Noticing is the win." : "."
      }`
    );
  }

  function closeReason() {
    setReasonOpen(false);
    // Return focus to where the user started.
    requestAnimationFrame(() => logButtonRef.current?.focus({ preventScroll: true }));
  }

  // ---------- Space to log ----------

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.code !== "Space" || e.repeat) return;
      if (reasonOpen || activeSprint || focusResult) return;
      if (isInteractive(e.target)) return;
      e.preventDefault();
      setReasonOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reasonOpen, activeSprint, focusResult]);

  // ---------- focus sprint countdown ----------

  // Tick the clock down. Kept free of side effects so it's safe for
  // React 18 Strict Mode's double-invoked updaters in dev.
  useEffect(() => {
    if (!activeSprint) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setActiveSprint((prev) => (prev ? { ...prev, secondsLeft: Math.max(0, prev.secondsLeft - 1) } : prev));
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSprint?.sessionId]);

  // Once the clock hits zero, finish the sprint (a separate effect keeps
  // this side effect out of the state updater above).
  useEffect(() => {
    if (activeSprint && activeSprint.secondsLeft <= 0) {
      finishSprint(activeSprint, true);
      setActiveSprint(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSprint]);

  function startFocusSprint() {
    const sessionId = uid("focus");
    setFocusSessions((prev) => [
      ...prev,
      {
        id: sessionId,
        startedAt: new Date().toISOString(),
        durationMinutes: FOCUS_MINUTES,
        completed: false,
        pickupInterruptions: 0,
      },
    ]);
    setActiveSprint({ sessionId, secondsLeft: FOCUS_MINUTES * 60, interruptions: 0 });
  }

  function breakFocus() {
    if (!activeSprint) return;
    const interruptions = activeSprint.interruptions + 1;
    addPickup("Focus break", false, activeSprint.sessionId);
    setActiveSprint({ ...activeSprint, interruptions });
    setFocusSessions((prev) =>
      prev.map((s) => (s.id === activeSprint.sessionId ? { ...s, pickupInterruptions: interruptions } : s))
    );
  }

  function finishSprint(sprint: ActiveFocusSprint, completed: boolean) {
    setFocusSessions((prev) =>
      prev.map((s) => (s.id === sprint.sessionId ? { ...s, completed, pickupInterruptions: sprint.interruptions } : s))
    );

    if (completed && sprint.interruptions === 0) {
      setConfetti((n) => n + 1);
      setFocusResult({
        kind: "protected",
        title: "Sprint protected",
        message: "You protected the full focus block with zero pickups. That's the pattern you're building.",
      });
    } else if (completed) {
      setFocusResult({
        kind: "complete",
        title: "Sprint complete",
        message: `You finished the sprint with ${sprint.interruptions} pickup${
          sprint.interruptions === 1 ? "" : "s"
        } along the way. Progress, not perfection.`,
      });
    } else {
      setFocusResult({
        kind: "early",
        title: "Sprint ended early",
        message: "You exited early — that's okay. Every attempt still builds awareness. Try again when you're ready.",
      });
    }
  }

  function exitFocusSprint() {
    if (!activeSprint) return;
    const sprint = activeSprint;
    setActiveSprint(null);
    finishSprint(sprint, false);
  }

  // ---------- demo data / reset ----------

  function seedDemoData() {
    if (!window.confirm(`This replaces your current demo data with a simulated ${TREND_DAYS}-day history. Continue?`)) {
      return;
    }
    setPickups(buildDemoPickups());
    setFocusSessions(buildDemoFocusSessions());
    setAnnouncement(`Loaded ${TREND_DAYS} days of demo data.`);
  }

  function resetAllData() {
    if (!window.confirm("Clear all demo pickup and focus session data?")) return;
    clearAllData();
    setPickups([]);
    setFocusSessions([]);
    setAnnouncement("All data cleared.");
  }

  if (!mounted) return <DashboardSkeleton />;

  return (
    <>
      <div className="flex flex-col gap-4 sm:gap-5">
        <LogHero
          ref={logButtonRef}
          streak={streak}
          streakPulse={streakPulse}
          onLog={() => setReasonOpen(true)}
          onSeedDemo={seedDemoData}
        />
        <StatsGrid pickups={pickups} />
        <UrgeMap pickups={pickups} />
        <TrendChart pickups={pickups} />
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[1.2fr_1fr]">
          <InsightsPanel pickups={pickups} />
          <ExperimentPanel onStartFocus={startFocusSprint} />
        </div>
        <RecentList pickups={pickups} onReset={resetAllData} />
      </div>

      <MobileLogBar onLog={() => setReasonOpen(true)} />

      <ReasonDialog
        open={reasonOpen}
        onClose={closeReason}
        onSubmit={(trigger, intentional) => {
          addPickup(trigger, intentional);
          closeReason();
        }}
        onSkip={() => {
          addPickup(TRIGGERS[Math.floor(Math.random() * TRIGGERS.length)], false);
          closeReason();
        }}
      />

      {activeSprint && (
        <FocusOverlay
          secondsLeft={activeSprint.secondsLeft}
          interruptions={activeSprint.interruptions}
          onBreak={breakFocus}
          onExit={exitFocusSprint}
        />
      )}

      {focusResult && <FocusResultOverlay result={focusResult} onClose={() => setFocusResult(null)} />}

      <Confetti fireKey={confetti} />
      <p aria-live="polite" role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
