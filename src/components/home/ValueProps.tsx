import Container from "@/components/ui/Container";
import {
  BottleIcon,
  LeafIcon,
  FlagIcon,
  GiftIcon,
} from "@/components/icons/ValuePropIcons";

const props = [
  {
    icon: BottleIcon,
    title: "Fine Fragrances",
    text: "Crafted with quality ingredients.",
  },
  {
    icon: LeafIcon,
    title: "Vegan & Cruelty Free",
    text: "Ethical by choice, not by trend.",
  },
  {
    icon: FlagIcon,
    title: "Made in London",
    text: "Proudly blended and bottled in the UK.",
  },
  {
    icon: GiftIcon,
    title: "Complimentary Delivery",
    text: "Complimentary delivery on all orders.",
  },
];

export default function ValueProps() {
  return (
    <section className="border-y border-line ">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 px-2 md:px-6">
          {props.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className={`px-1 py-8 md:px-6 ${
                  i !== 0 ? "md:border-l md:border-line" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <Icon className="h-15 w-auto shrink-0 text-ink-soft" />
                  <div>
                    <p className="label">{p.title}</p>
                    <p className="mt-2 text-sm text-ink-soft">{p.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
