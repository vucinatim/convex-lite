import { useMutation, useQuery } from "@/hooks/use-convex-lite";
import { createFileRoute } from "@tanstack/react-router";
import { api } from "convex/_generated/api";

export const Route = createFileRoute("/counters")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data: counter } = useQuery(api.counters.getCounter);
  const { mutate: incrementCounter } = useMutation(
    api.counters.incrementCounter
  );
  return (
    <div className="flex flex-col gap-2">
      <div>Counter: {counter?.value}</div>
      <button onClick={() => incrementCounter()}>Increment</button>
    </div>
  );
}
