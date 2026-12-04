import MasterPlanView from "@/features/master-plan/master-plan-view";
import { getDictionary } from "@/locales";
import { getMasterPlanData } from "@/services/master-plan";

// Las fotos oficiales cargadas desde el admin se resuelven al visitar la página.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { masterPlan } = getDictionary(locale);
  return { title: `${masterPlan.title.join(" ")} | Premium Plaza`, description: masterPlan.intro };
}

/** Carga los proyectos de Plan Maestro y entrega su presentación a la vista de la sección. */
export default async function MasterPlanPage({ params }) {
  const { locale } = await params;
  return <MasterPlanView data={await getMasterPlanData(locale)} locale={locale} t={getDictionary(locale).masterPlan} />;
}
