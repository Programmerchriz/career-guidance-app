import Section from "@/components/shared/Section";
import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    name: "Sarah Johnson",
    initials: "SJ",
    role: "Computer Science Student",
    quote:
      "The assessment helped me discover Software Engineering was the perfect fit for my interests.",
  },
  {
    name: "Michael Brown",
    initials: "MB",
    role: "Recent Graduate",
    quote:
      "The personalized learning roadmap gave me confidence and direction.",
  },
  {
    name: "Emily Davis",
    initials: "ED",
    role: "UI/UX Designer",
    quote:
      "Beautiful platform, simple to use, and the recommendations felt incredibly accurate.",
  },
];

export default function Testimonials() {
  return (
    <Section id="testimonials" className="py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-semibold text-primary">TESTIMONIALS</p>

        <h2 className="mt-4 text-4xl font-bold">Loved By Students</h2>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.name}
            {...testimonial}
            index={index}
          />
        ))}
      </div>
    </Section>
  );
}
