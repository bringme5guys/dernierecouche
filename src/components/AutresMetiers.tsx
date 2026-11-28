import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { metiers } from "@/config/site";

/**
 * Renvoie vers les autres métiers depuis une page de service.
 * Seuls ceux qui ont déjà une page sont liés : les autres sont cités,
 * pour que le visiteur sache qu'ils existent sans tomber sur un lien mort.
 */
const AutresMetiers = ({ courant }: { courant: string }) => {
  const autres = metiers.filter((m) => m.slug !== courant);
  const avecPage = autres.filter((m) => m.path);
  const sansPage = autres.filter((m) => !m.path);

  return (
    <section className="section-padding">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
          Nos autres métiers
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-3xl">
          Un même interlocuteur pour l'ensemble de vos besoins de propreté.
        </p>

        {avecPage.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            {avecPage.map((m) => (
              <Link
                key={m.slug}
                to={m.path as string}
                className="group block bg-card border border-border rounded-xl p-6 hover:border-primary/30 hover:shadow-md transition-all"
              >
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {m.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {m.description}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-medium">
                  En savoir plus
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        )}

        {sansPage.length > 0 && (
          <p className="text-muted-foreground leading-relaxed">
            Nous intervenons également sur ces métiers, dont la page est en
            préparation :{" "}
            <span className="text-foreground">
              {sansPage.map((m) => m.title.toLowerCase()).join(", ")}
            </span>
            . Décrivez-nous votre besoin dans le formulaire ci-dessous.
          </p>
        )}
      </div>
    </section>
  );
};

export default AutresMetiers;
