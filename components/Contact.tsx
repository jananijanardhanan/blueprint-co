import ContactForm from "./ContactForm";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <SectionHeading
          title="Got something to build? Tell us about it."
          intro="Two or three sentences is plenty. We reply within two working days."
        />
        <ContactForm />
      </div>
    </section>
  );
}
