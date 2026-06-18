import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <div className="bg-muted p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-md group">
      <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary group-hover:text-white text-primary transition-colors duration-300">
        <Icon size={28} />
      </div>
      <h3 className="font-serif text-2xl text-card-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
