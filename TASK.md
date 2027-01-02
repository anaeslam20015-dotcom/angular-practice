One shared dashboard store with signals and safe RxJS

## Why this task
Your interview was solid. The gaps were sharing state between pages, handling one failed request inside forkJoin, and cleaning up subscriptions. The starter has all three problems on purpose.

## What to build
DashboardStore in src/app/core/dashboard.store.ts (providedIn: 'root'):
- Signals: overview, stats, alerts, loading, errors (which parts failed).
- A computed signal, e.g. hasErrors.
- A load() method. If the data is already loaded, the News page must not request /overview again.
- Parallel requests with forkJoin: overview, stats and alerts together.
- /alerts always fails. Put catchError on each request so the others still show, and record which part failed.
- The page shows "Alerts are not available" instead of breaking.
- Refresh without leaks: refresh every 10 seconds only while the Overview page is open. Use takeUntilDestroyed() (or toSignal). Prove it: the console log stops after you go to News.
- ChangeDetectionStrategy.OnPush on both pages. Everything must still update.
- Remove all nested subscribe calls.

## Done when
- Overview shows overview and stats even though alerts fail.
- Opening News after Overview sends only /news (check the Network tab).
- The refresh stops when you leave Overview.
- Both pages use OnPush and read from the store.
- NOTES.md answers the questions below.

## NOTES.md
- forkJoin vs combineLatest: when do you use each?
- Signals vs RxJS: what did you keep in RxJS in this task, and why?
- What does OnPush change, and why did your pages still update?
