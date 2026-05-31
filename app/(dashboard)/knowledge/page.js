import { KnowledgeView } from "@/components/knowledge/KnowledgeView";
import { fetchKnowledge } from "@/lib/mock-data";

export const metadata = {
  title: "Knowledge Base | Golden Dragon CS",
};

export default async function KnowledgePage() {
  const articles = await fetchKnowledge();
  return <KnowledgeView articles={articles} />;
}
