/// <reference types="vite/client" />

import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import { Layout } from "@/components/layout";
import { ThemeProvider } from "@/components/theme-provider";

import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import Users from "@/pages/users";
import Sales from "@/pages/sales";
import Settings from "@/pages/settings";

function ProtectedRoute({ component: Component, ...rest }: any) {
  return (
    <Route
      {...rest}
      component={(props: any) => {
        const { user } = useAuth();
        if (!user) return <Redirect to="/login" />;
        return (
          <Layout>
            <Component {...props} />
          </Layout>
        );
      }}
    />
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <ProtectedRoute path="/" component={Dashboard} />
      <ProtectedRoute path="/dashboard" component={Dashboard} />
      <ProtectedRoute path="/users" component={Users} />
      <ProtectedRoute path="/sales" component={Sales} />
      <ProtectedRoute path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="nexus-theme">
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </WouterRouter>
        <Toaster richColors position="top-right" />
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
