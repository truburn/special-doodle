import { Outlet } from "react-router";
import * as classes from "./AppLayout.css";
import { useCurrentHandle } from "@/utils/handle";

/*
 * The main application layout that divides the page into header, nav, main, and
 * footer sections. The main section is where the child routes will be rendered.
 */
const AppLayout = () => {
  const handle = useCurrentHandle();

  return (
    <>
      <header className={classes.header}>Site Header</header>
      <nav className={classes.nav}>Site Navigation</nav>
      {handle.pageTitle && (
        <h2 className={classes.pageTitle}>{handle.pageTitle}</h2>
      )}
      <main className={classes.main}>
        <Outlet />
      </main>
      <footer className={classes.footer}>Site Footer</footer>
    </>
  );
};

export default AppLayout;
