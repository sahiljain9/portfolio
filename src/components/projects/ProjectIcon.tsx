import {
  Code2,
  Database,
  AudioWaveform,
  ShoppingBag,
  Brain,
  Scan,
} from "lucide-react";

const icons = {
  code: Code2,
  database: Database,
  audio: AudioWaveform,
  shop: ShoppingBag,
  brain: Brain,
  scan: Scan,
};

interface ProjectIconProps {
  name: string;
  size?: number;
}

export default function ProjectIcon({
  name,
  size = 60,
}: ProjectIconProps) {
  const Icon = icons[name as keyof typeof icons] ?? Code2;

  return <Icon size={size} strokeWidth={1.3} />;
}
