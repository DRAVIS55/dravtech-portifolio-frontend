import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "./routeTree.gen";

import "./styles.css";

const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// Remove the #splash div once React has mounted
function removeSplash() {
  const splash = document.getElementById("splash");
  const splashBar = document.getElementById("splash-bar-wrap");
  if (splash) splash.remove();
  if (splashBar) splashBar.remove();
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// Remove splash after React paints the first frame
requestAnimationFrame(() => requestAnimationFrame(removeSplash));
