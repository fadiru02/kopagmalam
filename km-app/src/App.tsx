import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Shell } from "./components/layout/Shell";
import { LoginPage } from "./pages/LoginPage";
import { OverviewPage } from "./pages/OverviewPage";
import { CashPage } from "./pages/CashPage";
import { ReceiptPage } from "./pages/ReceiptPage";
import { QueuePage } from "./pages/QueuePage";
import { MenuPage } from "./pages/MenuPage";
import { MenuNewPage } from "./pages/MenuNewPage";
import { InventoryPage } from "./pages/InventoryPage";
import { ReportsPage } from "./pages/ReportsPage";
import { SettingsPage } from "./pages/SettingsPage";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    path: "/",
    element: <Shell />,
    children: [
      { index: true, element: <OverviewPage /> },
      { path: "overview", element: <OverviewPage /> },
      { path: "cash", element: <CashPage /> },
      { path: "receipt/:orderId", element: <ReceiptPage /> },
      { path: "queue", element: <QueuePage /> },
      { path: "menu", element: <MenuPage /> },
      { path: "menu/new", element: <MenuNewPage /> },
      { path: "inventory", element: <InventoryPage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
]);

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
