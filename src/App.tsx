import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { GreetingExperience } from "@/components/GreetingExperience";

function Home() {
  return <GreetingExperience />;
}

function GreetingBySlug() {
  const { slug } = useParams();
  const [data, setData] = useState<{ recipient_name: string; sender_name: string } | null>(null);

  useEffect(() => {
    if (!slug) return;
    supabase
      .from("greetings")
      .select("recipient_name, sender_name")
      .eq("slug", slug)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!error && data) setData(data);
      });
  }, [slug]);

  return (
    <GreetingExperience
      recipientName={data?.recipient_name ?? null}
      senderName={data?.sender_name ?? null}
    />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tabrik/:slug" element={<GreetingBySlug />} />
      </Routes>
    </BrowserRouter>
  );
}
