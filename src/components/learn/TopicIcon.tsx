import { BookOpen, Utensils, Heart, Baby, Gem, Flower2, Users, HandHeart, Trees } from "lucide-react";
import type { Topic } from "@/data/learn";

const icons = { book: BookOpen, utensils: Utensils, heart: Heart, baby: Baby, rings: Gem, hijab: Flower2, parents: Users, elderly: HandHeart, paradise: Trees };

const TopicIcon = ({ icon, className }: { icon: Topic["icon"]; className?: string }) => {
  const Icon = icons[icon];
  return <Icon className={className} />;
};

export default TopicIcon;
