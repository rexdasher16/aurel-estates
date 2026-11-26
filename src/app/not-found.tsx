import PageHeader from "@/components/PageHeader";
import Container from "@/components/ui/Container";
import LinkButton from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <main id="main">
      <PageHeader eyebrow="404" title="This page isn't here" description="The page you were looking for doesn't exist." />
      <Container className="py-16"><div className="flex gap-3"><LinkButton href="/">Back to home</LinkButton><LinkButton href="/properties" variant="outline">Browse properties</LinkButton></div></Container>
    </main>
  );
}
