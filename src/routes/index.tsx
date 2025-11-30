import { Button } from "@/components/ui/button";
import { browserLogger } from "@/lib/utils";

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  browserLogger("info", "Home component rendered", "index.tsx");
  return (
    <section className="p-8">
      <h1 className="text-3xl font-bold mb-4">
        Welcome to the Online Fitness Platform
      </h1>
      <p className="mb-4">
        This is the home page of your fitness platform built with TanStack
        Router and React.
      </p>
      <Button size={"lg"} className="px-4 py-2 bg-blue-500 text-white rounded">
        View Workouts
      </Button>
      <button
        type="button"
        onClick={() => {
          throw new Error("Sentry Test Error 2");
        }}
      >
        Break the world
      </button>
    </section>
  );
}
