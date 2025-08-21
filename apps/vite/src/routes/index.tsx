import { createFileRoute } from "@tanstack/react-router";
import Card from "@repo/ui/card";
import Button from "@repo/ui/button";
import Dialog from "@repo/ui/dialog";

export const Route = createFileRoute("/")({
  component: App
});

function App() {
  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col gap-4 items-center justify-center">
        <h1 className="text-primary">Hello World</h1>

        <Card title="Hello World" href="https://www.google.com">
          This is a card
        </Card>

        <Button variant="outline">Hello World</Button>

        <Dialog />
      </div>
    </div>
  );
}
