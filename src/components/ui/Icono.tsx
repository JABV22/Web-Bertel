import {
  Award, BookMarked, BookOpen, Brain, Building2, Calculator, ChartColumn, ClipboardCheck, Compass,
  FileText, GraduationCap, HeartHandshake, Hourglass, Landmark, Languages, Laptop, Layers, Library,
  Lightbulb, ListChecks, MessageCircle, Microscope, MonitorPlay, NotebookPen, PenLine, Presentation,
  Puzzle, Rocket, Scale, School, Search, ShieldCheck, Sprout, Target, Timer, TrendingUp, UserCheck, Users,
  type LucideProps,
} from "lucide-react";
import type { NombreIcono } from "@/content/servicios";

const mapa: Record<NombreIcono, React.ComponentType<LucideProps>> = {
  Award, BookMarked, BookOpen, Brain, Building2, Calculator, ChartColumn, ClipboardCheck, Compass,
  FileText, GraduationCap, HeartHandshake, Hourglass, Landmark, Languages, Laptop, Layers, Library,
  Lightbulb, ListChecks, MessageCircle, Microscope, MonitorPlay, NotebookPen, PenLine, Presentation,
  Puzzle, Rocket, Scale, School, Search, ShieldCheck, Sprout, Target, Timer, TrendingUp, UserCheck, Users,
};

/** Icono resuelto por nombre, para contenidos que viven en datos y no en JSX. */
export function Icono({ nombre, ...props }: { nombre: NombreIcono | string } & LucideProps) {
  const Componente = mapa[nombre as NombreIcono] ?? Lightbulb;
  return <Componente aria-hidden {...props} />;
}
