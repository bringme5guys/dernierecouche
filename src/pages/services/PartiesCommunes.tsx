import {
  ArrowRight,
  Boxes,
  Building2,
  CheckCircle2,
  ClipboardList,
  DoorOpen,
  Phone,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import AutresMetiers from "@/components/AutresMetiers";
import Seo from "@/components/Seo";
import { site } from "@/config/site";

const PATH = "/services/parties-communes-syndic";

const TITLE =
  "Nettoyage des parties communes à Lille et dans le Nord | Dernière Couche";

const DESCRIPTION =
  "Entretien des parties communes d'immeubles et de copropriétés à Lille et dans le Nord : halls, escaliers, local poubelle, parkings. Contrats pour syndics et bailleurs. Devis gratuit.";

/** Les postes couverts par un contrat d'entretien d'immeuble. */
const postes = [
  {
    icon: DoorOpen,
    title: "Halls et circulations",
    body: "Sols, portes, boîtes aux lettres, miroirs, interrupteurs et mains courantes. C'est la première image que se font les résidents et les visiteurs, et la première source de réclamations au conseil syndical.",
  },
  {
    icon: Building2,
    title: "Escaliers et paliers",
    body: "Balayage et lavage des marches, nez de marche, rampes et paliers, étage par étage. Nous adaptons la fréquence au niveau de passage réel plutôt qu'à un forfait uniforme.",
  },
  {
    icon: Trash2,
    title: "Local poubelle et containers",
    body: "Lavage et désinfection du local, nettoyage des bacs, sortie et rentrée des containers aux jours de collecte. C'est le poste qui génère le plus de plaintes quand il est négligé, et le plus facile à tenir quand il est cadré.",
  },
  {
    icon: Boxes,
    title: "Parkings et sous-sols",
    body: "Balayage mécanique des niveaux, dégagement des circulations, traitement des traces d'hydrocarbures. Une intervention plus lourde, généralement programmée une à quatre fois par an.",
  },
  {
    icon: Sparkles,
    title: "Vitrerie des communs",
    body: "Portes vitrées, impostes, fenêtres de cages d'escalier et sas d'entrée. Souvent oubliée des contrats, elle se chiffre à part et se programme par campagnes.",
  },
  {
    icon: ClipboardList,
    title: "Abords et locaux techniques",
    body: "Entrées d'immeuble, coursives, locaux vélos et poussettes, accès aux locaux techniques. Le périmètre se définit avec vous, lot par lot.",
  },
];

/** Ce qui détermine réellement la fréquence de passage. */
const facteursFrequence = [
  "Le nombre de lots et le nombre de cages à desservir",
  "La présence d'un ascenseur, qui change complètement le flux dans les escaliers",
  "Le mode de collecte : local poubelle, vide-ordures ou containers à sortir",
  "La part de locations courtes, qui multiplie les entrées et sorties",
  "La présence de commerces en pied d'immeuble",
  "L'existence d'espaces extérieurs ou d'un parking couvert",
];

const engagements = [
  {
    title: "Un interlocuteur, pas un standard",
    body: "Vous avez le nom et le numéro de la personne qui suit votre immeuble. Les demandes du conseil syndical ne se perdent pas dans une boîte générique.",
  },
  {
    title: "Des passages traçables",
    body: "Chaque intervention est consignée. Quand un copropriétaire affirme que le hall n'a pas été fait depuis quinze jours, la réponse est factuelle et non une parole contre une autre.",
  },
  {
    title: "Un périmètre écrit",
    body: "Ce qui est couvert, à quelle fréquence, et ce qui ne l'est pas. Les litiges en copropriété naissent presque toujours d'un contrat flou, pas d'un travail mal fait.",
  },
];

const faq = [
  {
    q: "À quelle fréquence faut-il faire nettoyer les parties communes ?",
    a: "Il n'y a pas de règle unique. Une petite copropriété sans ascenseur se tient souvent avec un passage hebdomadaire, tandis qu'un immeuble de plusieurs cages avec commerces en pied d'immeuble demande plusieurs passages par semaine. Un contrat calibré trop large coûte cher pour rien ; trop serré, il génère des réclamations toute l'année. Nous proposons une fréquence après avoir vu l'immeuble, pas avant.",
  },
  {
    q: "Comment se passe un changement de prestataire ?",
    a: "Deux points à anticiper. Le préavis de votre contrat actuel, qui court souvent sur trois mois. Et la situation du personnel : la convention collective des entreprises de propreté prévoit, sous conditions, la reprise des salariés affectés au site par l'entreprise entrante. Nous examinons ce point avec vous avant toute décision, et nous vous invitons à le faire valider par votre conseil : c'est ce qui bloque le plus souvent un changement décidé en assemblée générale.",
  },
  {
    q: "Qui sort les containers ?",
    a: "Nous, si c'est prévu au contrat, aux jours de collecte de votre commune. C'est une prestation à part entière et non un geste annexe : elle impose un passage à horaire contraint, parfois deux par semaine, et doit être chiffrée comme telle.",
  },
  {
    q: "Intervenez-vous sur les parkings et les sous-sols ?",
    a: "Oui, généralement en campagne ponctuelle plutôt qu'en passage régulier : balayage mécanique des niveaux, dégagement des circulations, traitement des traces au sol. La plupart des copropriétés programment une à quatre interventions par an.",
  },
  {
    q: "Travaillez-vous avec les syndics bénévoles ?",
    a: "Oui, comme avec les syndics professionnels et les bailleurs. Le devis et le compte rendu sont rédigés pour être présentés en assemblée générale sans retraitement.",
  },
  {
    q: "Et si une prestation est mal faite ?",
    a: "Signalez-la : nous repassons gratuitement sous 48 heures. Un contrat d'entretien se juge sur la durée, pas sur un passage isolé, et c'est pour cette raison que nous consignons les interventions.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Nettoyage des parties communes",
  serviceType: "Entretien d'immeubles et de copropriétés",
  description: DESCRIPTION,
  url: `${site.url}${PATH}`,
  provider: {
    "@type": "CleaningService",
    name: site.name,
    url: site.url,
    telephone: site.phone.display,
    areaServed: site.area.cities.map((name) => ({ "@type": "City", name })),
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Nord, Hauts-de-France",
  },
  audience: {
    "@type": "BusinessAudience",
    name: "Syndics de copropriété, bailleurs et gestionnaires immobiliers",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Postes couverts",
    itemListElement: postes.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: p.title },
    })),
  },
};

const PartiesCommunes = () => (
  <>
    <Seo title={TITLE} description={DESCRIPTION} path={PATH} jsonLd={jsonLd} />

    <div className="min-h-screen">
      <Header />

      <main>
        {/* Hero */}
        <section className="gradient-hero pt-32 pb-20 md:pt-40 md:pb-28 text-white">
          <div className="container-narrow">
            <p className="inline-block px-4 py-1.5 bg-white/10 text-white/90 text-sm font-medium rounded-full mb-6">
              Syndics, bailleurs et gestionnaires
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-balance">
              Nettoyage des parties communes et entretien d'immeubles
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mb-8 leading-relaxed">
              Halls, escaliers, local poubelle, parkings : l'entretien régulier
              des copropriétés et des immeubles de logements, à Lille et dans
              tout le Nord. Un périmètre écrit, une fréquence calibrée sur
              l'immeuble, et un interlocuteur qui répond.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Demander un devis gratuit
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href={site.phone.href}>
                  <Phone className="w-4 h-4 mr-2" />
                  {site.phone.display}
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Postes couverts */}
        <section className="section-padding">
          <div className="container-narrow">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Ce que couvre un contrat d'entretien
            </h2>
            <p className="text-muted-foreground text-lg mb-12 max-w-3xl">
              Le périmètre se décide immeuble par immeuble. Voici les postes
              que nous prenons en charge, séparément ou dans un contrat unique.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {postes.map((p) => (
                <Card key={p.title} className="border-border">
                  <CardContent className="p-6">
                    <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <p.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {p.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {p.body}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Fréquence */}
        <section className="section-padding bg-muted/50">
          <div className="container-narrow">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              La fréquence, le vrai sujet
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-3xl">
              C'est sur ce point que la plupart des contrats dérapent. Trop de
              passages et la copropriété paie pour rien ; pas assez, et le
              conseil syndical passe l'année à relancer. Ce que nous regardons
              avant de proposer un rythme :
            </p>

            <ul className="space-y-4 max-w-3xl">
              {facteursFrequence.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                  <span className="text-foreground leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Changer de prestataire */}
        <section className="section-padding">
          <div className="container-narrow max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Changer de prestataire sans tout bloquer
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              C'est la décision qui traîne le plus longtemps en copropriété.
              Elle se vote en assemblée générale, puis elle s'enlise sur deux
              points que personne n'a anticipés.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Le premier est le préavis du contrat en cours, souvent de trois
              mois, parfois assorti d'une tacite reconduction qu'il faut
              dénoncer dans une fenêtre précise. Vérifiez-le avant de voter,
              pas après.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Le second est la situation des salariés affectés à l'immeuble. La
              convention collective des entreprises de propreté prévoit, sous
              conditions, leur reprise par l'entreprise entrante. Ce n'est ni un
              obstacle ni un détail : c'est un point à instruire, et nous le
              faisons avec vous avant que vous ne vous engagiez.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Nous vous invitons à faire valider ces deux points par votre
              syndic ou votre conseil. Une entreprise qui vous pousse à signer
              sans les évoquer vous prépare un problème pour l'année suivante.
            </p>
          </div>
        </section>

        {/* Engagements */}
        <section className="section-padding gradient-navy text-white">
          <div className="container-narrow">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ce sur quoi nous nous engageons
            </h2>
            <p className="text-white/70 text-lg mb-10 max-w-3xl">
              Un contrat d'entretien ne se juge pas sur un passage, mais sur ce
              qu'il reste à la fin de l'année.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {engagements.map((e) => (
                <div key={e.title} className="bg-white/5 rounded-xl p-6">
                  <h3 className="font-display text-xl font-semibold mb-3">
                    {e.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">{e.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding">
          <div className="container-narrow max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-10">
              Questions fréquentes
            </h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faq.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`q-${i}`}
                  className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="text-left text-foreground font-medium hover:no-underline py-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Zone */}
        <section className="section-padding bg-muted/50">
          <div className="container-narrow max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Où nous intervenons
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Lille et la métropole, ainsi que le reste du département du Nord.
              Nous intervenons régulièrement à{" "}
              {site.area.cities.slice(1, 8).join(", ")} et dans les communes
              voisines. Pour un patrimoine réparti sur plusieurs communes, un
              contrat unique est généralement plus simple à suivre qu'un
              prestataire par immeuble.
            </p>
          </div>
        </section>

        <AutresMetiers courant="parties-communes" />

        <ContactSection />
      </main>

      <Footer />
    </div>
  </>
);

export default PartiesCommunes;
