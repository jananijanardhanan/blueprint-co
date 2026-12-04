import SectionHeading from "./SectionHeading";
import ServiceShowcase from "./ServiceShowcase";

export default function Services() {
  return (
    <section id="services" className="border-t border-rule">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading
          title="From the first plan to the final inspection."
          intro="Every project moves through the same four stages as a building, so nothing gets lost between the drawing and the build."
        />
        <ServiceShowcase />
      </div>
    </section>
  );
}