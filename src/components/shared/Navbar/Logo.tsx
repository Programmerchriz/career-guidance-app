import { Link } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <BrainCircuit className="h-8 w-8 text-primary" />

      <span className="text-xl font-bold">Career Compass</span>
    </Link>
  );
}
