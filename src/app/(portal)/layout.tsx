import { Suspense } from "react";
import { PortalBack } from "@/components/portal/PortalBack";
import { isTeacherPortal } from "@/services/teacher-supervision";
import { requireRole } from "@/services/auth";
import { PanelSidebar } from "@/components/panel/PanelSidebar";

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function PortalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { roles } = await requireRole(["estudiante", "profesor", "admin"]);

  return (
    <div className="portal">
      <PanelSidebar isAdmin={roles.includes("admin")} isTeacher={isTeacherPortal(roles)} isStudent={roles.includes("estudiante") && !roles.includes("admin") && !isTeacherPortal(roles)} />
      <div className="principal">
        <Suspense><PortalBack /></Suspense>
        {children}
      </div>
    </div>
  );
}
