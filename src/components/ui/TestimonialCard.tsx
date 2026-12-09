import { Quote } from "lucide-react";
import { markets } from "@/content/site";
import {
  sampleTestimonialLabel,
  type Testimonial,
} from "@/content/testimonials";

export function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  const { name, role, market, quote, isSample } = testimonial;
  const country = markets.find((item) => item.code === market)?.name ?? market;

  return (
    <figure className="card card-border h-full border-base-300 bg-base-100">
      <div className="card-body">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Quote size={22} aria-hidden="true" className="text-primary" />
          {isSample && (
            <span className="badge badge-outline badge-sm">
              {sampleTestimonialLabel}
            </span>
          )}
        </div>
        <blockquote className="my-3 flex-1 leading-relaxed">
          <p>“{quote}”</p>
        </blockquote>
        <figcaption>
          <p className="font-semibold">{name}</p>
          <p className="mt-1 text-sm text-base-content/75">
            {role}, {country}
          </p>
        </figcaption>
      </div>
    </figure>
  );
}