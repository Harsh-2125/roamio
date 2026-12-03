import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Plan your trip",
};

export default function PlanPage() {
  return (
    <Container className="py-20">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        The trip planner is still being built
      </h1>

      <p className="mt-4 max-w-xl text-lg leading-relaxed text-monsoon-800">
        The setup form, itinerary and map arrive in the next stages of
        development. Nothing on this page saves or plans anything yet.
      </p>

      <div className="mt-8">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </Container>
  );
}
