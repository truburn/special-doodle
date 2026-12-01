import { createBrowserRouter } from "react-router";
// App Layout Wrapper
import AppLayout from "./AppLayout";
// Individual Pages
import Home from "./Home";

const router = createBrowserRouter([
  {
    path: "/special-doodle",
    Component: AppLayout,
    children: [{ index: true, Component: Home }],
  },
]);

export default router;
