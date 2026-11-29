import { Suspense } from "react";
import { supabase } from "../lib/supabase";
import HomeClient from "./HomeClient";

export const metadata = { title: "আমার খাতা — কবিতা ও গল্পের ঘর" };

export default async function HomePage() {
  const [{ data: posts }, { data: recentComments }] = await Promise.all([
    supabase.from("posts").select("*").order("created_at", { ascending: false }),
    supabase.from("comments").select("id,name,text,created_at,posts(title)").order("created_at", { ascending: false }).limit(5),
  ]);

  return (
    <Suspense fallback={<p className="text-center py-12" style={{ color: "var(--muted)" }}>লোড হচ্ছে...</p>}>
      <HomeClient initialPosts={posts || []} recentComments={recentComments || []} avatarUrl={null} />
    </Suspense>
  );
}
