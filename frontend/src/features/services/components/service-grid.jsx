import ServiceCard from "./service-card";

/** Centra las tarjetas sobrantes, con cuatro columnas en escritorio y dos en móvil. */
export default function ServiceGrid({ services, t }) {
  return (
    <ul className="flex flex-wrap justify-center gap-3 md:gap-4">
      {services.map((service) => (
        <li key={service.id} className="w-full min-[360px]:w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
          <ServiceCard service={service} t={t} />
        </li>
      ))}
    </ul>
  );
}
