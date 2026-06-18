import { Star } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  petType: string;
  stars: number;
}

export function TestimonialCard({ quote, name, petType, stars }: TestimonialCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-border flex flex-col h-full">
      <div className="flex mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={20}
            className={`${i < stars ? "fill-[#F0A500] text-[#F0A500]" : "text-border"}`}
          />
        ))}
      </div>
      <blockquote className="text-card-foreground text-lg leading-relaxed flex-grow mb-8 font-medium">
        "{quote}"
      </blockquote>
      <div className="mt-auto">
        <div className="font-bold text-card-foreground">{name}</div>
        <div className="text-muted-foreground text-sm mt-1">{petType}</div>
      </div>
    </div>
  );
}
