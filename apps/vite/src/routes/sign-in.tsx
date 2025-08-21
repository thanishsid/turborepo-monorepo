import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sign-in")({
  component: RouteComponent
});

function RouteComponent() {
  return (
    <div className="container mx-auto p-4">
      <h1>Sign In</h1>
    </div>
  );
}
