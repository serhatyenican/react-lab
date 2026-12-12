# react-lab

A small React + TypeScript app I built while learning React. It lists players,
lets you toggle their online status and shows a detail page per player.

Each part of the app exercises one React concept:

| Concept | Where |
|---|---|
| Components and props | `src/PlayerCard.tsx`, `src/OnlineCounter.tsx` |
| State and immutable updates | `src/usePlayers.ts` (`toggle`) |
| Fetching data with `useEffect` and `async`/`await` | `src/api.ts`, `src/usePlayers.ts` |
| Loading / failed / loaded as a discriminated union | `src/usePlayers.ts`, `src/RequireLoaded.tsx` |
| Custom hooks | `src/usePlayers.ts` |
| Context (shared state without prop drilling) | `src/players.ts`, `src/PlayersProvider.tsx` |
| Routing, URL parameters, layout routes | `src/App.tsx`, `src/pages/`, `src/RequireLoaded.tsx` |
| Tests with Vitest and Testing Library | `src/*.test.ts(x)` |

## Stack

- [React 19](https://react.dev) and TypeScript
- [Vite](https://vite.dev) for the dev server and build
- [React Router](https://reactrouter.com)
- [Vitest](https://vitest.dev), jsdom, [Testing Library](https://testing-library.com) and user-event
- [Oxlint](https://oxc.rs) for linting

## Running it

```sh
npm install
npm run dev      # start the dev server
npm test         # run the tests once
npm run build    # type-check and build for production
```

Player data is served from `public/players.json`.
