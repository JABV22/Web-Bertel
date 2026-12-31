export function assessmentTitle(title: string) {
  return title.replace(
    /^Tercer simulacro grado 11 2026 - Sesión ([12])$/i,
    "Simulacro 3 grado 11 - Sesión $1",
  );
}
