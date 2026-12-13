// Layout - the shared frame of every page (NESTED ROUTES).
// <Outlet /> is the empty spot where React Router puts the current page.
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ unreadCount }) {
  const { pathname } = useLocation();

  // every time the page (URL) changes, scroll back to the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar unreadCount={unreadCount} />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
