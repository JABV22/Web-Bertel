export function isInternalCourse(name: string) {
  const normalized = name.trim().toLowerCase();
  return normalized === "admin_bertel_curso" || normalized === "curso base - administradores y docentes";
}

export const emptyCourseMessage = "Este curso aún no tiene contenido educativo. Estará disponible cuando se habilite su material.";
