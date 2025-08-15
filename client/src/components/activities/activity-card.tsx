import { Link } from "wouter";
import { Palette, Paintbrush, Wind, TreePine, Feather } from "lucide-react";

interface ActivityCardProps {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  tag: string;
  tagColor: string;
  href: string;
  animate?: string;
}

const iconMap = {
  palette: Palette,
  fill: Paintbrush,
  wind: Wind,
  tree: TreePine,
  feather: Feather,
};

export default function ActivityCard({
  id,
  title,
  description,
  icon,
  color,
  tag,
  tagColor,
  href,
  animate = ""
}: ActivityCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Palette;

  return (
    <Link href={href}>
      <div 
        className="bg-white rounded-2xl p-6 shadow-lg card-hover cursor-pointer"
        data-testid={`card-activity-${id}`}
      >
        <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-full flex items-center justify-center mb-4 mx-auto ${animate}`}>
          <IconComponent className="text-white w-5 h-5" />
        </div>
        <h4 className="text-xl font-medium text-charcoal mb-2 text-center">{title}</h4>
        <p className="text-charcoal/70 text-center mb-4">{description}</p>
        <div className="flex justify-center">
          <span className={`${tagColor} px-3 py-1 rounded-full text-sm`}>{tag}</span>
        </div>
      </div>
    </Link>
  );
}
