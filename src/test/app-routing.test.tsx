import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("Rasmalai pages", () => {
  it.each(["/letter", "/proposal"])("has a page at %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });
});

describe("GitHub Pages repository navigation", () => {
  it.each([
    ["/my-rasmalai/", "/"],
    ["/my-rasmalai/letter", "/letter"],
    ["/my-rasmalai/proposal", "/proposal"],
  ])("matches %s inside /my-rasmalai/", (path, routeId) => {
    const router = createRouter({
      routeTree,
      basepath: "/my-rasmalai/",
      history: createMemoryHistory({ initialEntries: [path] }),
      context: { queryClient: new QueryClient() },
    });
    expect(router.matchRoutes(router.latestLocation.pathname).at(-1)?.routeId).toBe(routeId);
    expect(router.buildLocation({ to: routeId }).publicHref).toBe(path);
  });
});
