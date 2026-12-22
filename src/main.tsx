import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "kodajetic/fonts.css";
import "kodajetic/styles.css";
import "kodajetic.css";
import "./index.css";
import { router } from "./routes/index.tsx";
import { LogoProvider, Toaster } from "kodajetic";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./redux/store.ts";
import { refreshUser } from "./redux/auth/operations.ts";
import IconReadJourney from "./components/Logo/IconReadJourney.tsx";
import IconReadJourneyMark from "./components/Logo/IconReadJourneyMark.tsx";
const logo = {
  name: "ReadJourney",
  lockup: {
    default: <IconReadJourney />,
    onLight: <IconReadJourney />,
    neutralOnDark: <IconReadJourney />,
    neutralOnLight: <IconReadJourney />,
  },
  mark: { default: <IconReadJourneyMark /> },
};
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LogoProvider logo={logo}>
      <Provider store={store}>
        {/* Saved tokens are back before the app shows; then the user is loaded. */}
        <PersistGate
          persistor={persistor}
          onBeforeLift={() => {
            void store.dispatch(refreshUser());
          }}
        >
          <RouterProvider router={router} />
        </PersistGate>
      </Provider>
      <Toaster placement="top-end" />
    </LogoProvider>
  </StrictMode>,
);
