import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "../Header/Header";

export default function Layout() {
  return (
    <div className="page min-h-screen py-20 tablet:py-30">
      <Header />
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
}
