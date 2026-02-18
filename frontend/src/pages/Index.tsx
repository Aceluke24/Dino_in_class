import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import CamperCard from "@/components/CamperCard";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

interface Camper {
  id: number;
  name: string;
  username: string;
  emoji: string;
}

async function fetchCampers(): Promise<Camper[]> {
  const res = await fetch(`${API_URL}/api/campers`);
  if (!res.ok) throw new Error("Failed to fetch campers");
  return res.json();
}

async function updateCamperUsername(id: number, username: string): Promise<Camper> {
  const res = await fetch(`${API_URL}/api/campers/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username }),
  });
  if (!res.ok) throw new Error("Failed to update username");
  return res.json();
}

const Index = () => {
  const queryClient = useQueryClient();
  const { data: campers = [], isLoading, error } = useQuery({ queryKey: ["campers"], queryFn: fetchCampers });

  const mutation = useMutation({
    mutationFn: ({ id, username }: { id: number; username: string }) => updateCamperUsername(id, username),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["campers"] }),
  });

  const updateUsername = (id: number, newUsername: string) => {
    mutation.mutate({ id, username: newUsername });
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <p className="text-destructive">Could not load campers. Is the backend running?</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <p className="text-muted-foreground">Loading campers…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="py-10 text-center">
        <p className="text-4xl mb-2">🦕</p>
        <h1 className="font-display text-4xl font-bold text-foreground">
          Dino Discovery Camp
        </h1>
        <p className="mt-2 text-muted-foreground text-lg">
          Summer 2026 · Enrolled Campers
        </p>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16 space-y-4">
        {campers.map((c) => (
          <CamperCard
            key={c.id}
            name={c.name}
            username={c.username}
            emoji={c.emoji}
            onSave={(newUsername) => updateUsername(c.id, newUsername)}
          />
        ))}
      </main>
    </div>
  );
};

export default Index;
