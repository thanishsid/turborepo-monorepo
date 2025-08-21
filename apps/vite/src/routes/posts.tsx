import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { trpc } from "@/utils/trpc";

export const Route = createFileRoute("/posts")({
  component: RouteComponent
});

function RouteComponent() {
  const { data, isPending, error } = useQuery(trpc.post.all.queryOptions());

  return (
    <div className="container mx-auto p-4">
      {isPending && <div>Loading...</div>}

      {error && <div>Error: {error.message}</div>}

      <div className="flex flex-col divide-y gap-6">
        {data?.map(post => (
          <div key={post.id} className="pb-6 flex flex-col items-center justify-center text-center">
            <div className="text-xl font-bold">{post.title}</div>
            <div>{post.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
