import * as classes from "./AppLayout.css";
import { Outlet } from "react-router";

/*
 * The main application layout that divides the page into header, nav, main, and
 * footer sections. The main section is where the child routes will be rendered.
 */
const AppLayout = () => (
  <>
    <header className={classes.header}>Site Header</header>
    <nav className={classes.nav}>Site Navigation</nav>
    <main className={classes.main}>
      <Outlet />
    </main>
    <footer className={classes.footer}>Site Footer</footer>
  </>
);

export default AppLayout;
