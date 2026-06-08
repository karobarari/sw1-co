import Container from "@/components/ui/Container";

const props = [
  {
    title: "Fine Fragrances",
    text: "Crafted with quality ingredients.",
  },
  {
    title: "Vegan & Cruelty Free",
    text: "Ethical by choice, not by trend.",
  },
  {
    title: "Made in London",
    text: "Proudly blended and bottled in the UK.",
  },
  {
    title: "Complimentary Delivery",
    text: "Complimentary delivery on all orders.",
  },
];

export default function ValueProps() {
  return (
    <section className="border-y border-line">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {props.map((p, i) => (
            <div
              key={p.title}
              className={`px-2 py-8 md:px-6 ${
                i !== 0 ? "md:border-l md:border-line" : ""
              }`}
            >
              <p className="label">{p.title}</p>
              <p className="mt-2 text-sm text-ink-soft">{p.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
