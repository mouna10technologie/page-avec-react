import NavBar from "./NavBar";
import Body from "./Body";
import Carreau from "./Carreau";
import "./App.css";
function App() {
  let box = [
    [
      {
        image:
          "https://aplinet.fr/guide/wp-content/uploads/2024/01/71e3a01152806a7a12fe0a481fcc2469.png",
        titre: "développeur web ",
        description:
          "Un développeur web est un professionnel spécialisé dans la création et la maintenance de sites et d'applications web. Son rôle est de transformer des maquettes graphiques ou des besoins fonctionnels en un produit numérique interactif accessible via un navigateur internet.",
      },

      {
        image: "https://www.capcampus.com/img/u/1/developpeur-web.jpg",
        titre: "développeur web ",
        description:
          "Principales missions du développeur web : Développement Front-End (partie visible par l’utilisateur) Langages utilisés : HTML, CSS, JavaScript. Frameworks : React, Angular, Vue.js .Objectif : créer une interface utilisateur fluide et réactive",
      },

      {
        image:
          "https://www.opensourceforu.com/wp-content/uploads/2024/03/LLM-and-PE.jpg",
        titre: "développeur web ",
        description:
          "Full-Stack :Compétences en front-end et back-end ,Profil polyvalent très recherché, Maintenance et optimisation :Corriger les bugs ,Améliorer les performances et la sécurité du site.",
      },
    ],
    [
      {
        image:
          "https://tse3.mm.bing.net/th/id/OIP.OstKVQtZpupSkGV_Fw9vmAHaD8?pid=ImgDet&w=178&h=95&c=7&dpr=1.5&o=7&rm=3",
        titre: "développeur web ",
        description:
          "Pourquoi c’est un métier d’avenir ?Le web est partout (e-commerce, éducation, santé, médias…),Les compétences sont recherchées mondialement ,Il est possible de travailler à distance ou même en freelance.",
      },

      {
        image: "https://dottutorials.net/wp-content/uploads/2024/07/38.jpg",
        titre: "développeur web ",
        description:
          "Techniques : langages de programmation, gestion de bases de données, versioning (Git), sécurité web…Créatives : sens du design, ergonomie, UX/UI Logiques et analytiques : résolution de problèmes, algorithmes Soft skills : communication, gestion de projet, adaptabilité.",
      },

      {
        image:
          "https://tse1.mm.bing.net/th/id/OIP.ZecOqSH3yWJokggNrUtnTgHaHa?pid=ImgDet&w=178&h=178&c=7&dpr=1.5&o=7&rm=3",
        titre: "développeur web ",
        description:
          "Les développeurs web peuvent travailler :en entreprise (startup, PME, grande entreprise)en agence web en freelance ou même créer leurs propres produits/sites web",
      },
    ],

    [
      {
        image:
          "data:image/webp;base64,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",
        titre: "AI",
        description:
          "Dans la création de sites web, l’IA peut aider à concevoir automatiquement des pages, proposer des designs adaptés aux besoins des utilisateurs, générer du contenu ou même optimiser le site pour les moteurs de recherche.",
      },

      {
        image:
          "https://img.freepik.com/premium-photo/ai-brain-representing-artificial-intelligence_191555-8633.jpg",
        titre: "AI",
        description:
          " L’IA peut aussi recommander des mises en page adaptées, optimiser les performances du site (vitesse, SEO), traduire automatiquement le contenu, ou encore créer du texte, des images et même du code.",
      },

      {
        image:
          "https://tse4.mm.bing.net/th/id/OIP.u6-fEys3lIEH5L6bUx9NgwHaGN?pid=ImgDet&w=178&h=149&c=7&dpr=1.5&o=7&rm=3",
        titre: "AI",
        description:
          "Dans la création de sites web, l’IA peut aider à concevoir automatiquement des pages, proposer des designs adaptés aux besoins des utilisateurs, générer du contenu ou même optimiser le site pour les moteurs de recherche.",
      },
    ],

    [
      {
        image:
          "https://fiverr-res.cloudinary.com/images/t_main1,q_auto,f_auto,q_auto,f_auto/gigs/352123832/original/eb4e8c74542bdd5506020bf0c089fb66eac79a3c/high-performance-ai-web-app-bubble-app-bubble-saas-ai-integration-saas-app.jpeg",
        titre: "AI",
        description:
          "Dans le domaine de la création de sites web, l’IA joue un rôle de plus en plus important. Par exemple, des plateformes comme Wix ADI ou Bookmark utilisent l’IA pour générer automatiquement des sites web à partir des réponses fournies par l’utilisateur (secteur d’activité, préférences de style, contenu, etc.)",
      },

      {
        image:
          "https://www.deeptechnology.ai/wp-content/uploads/2024/01/ai-generated-8411276_1280.jpg",
        titre: "AI",
        description:
          "Grâce à l’IA, la création de sites web devient plus rapide, plus accessible, même pour ceux qui n’ont pas de compétences techniques. Cela permet aussi d’adapter le site aux besoins des visiteurs en temps réel, en personnalisant l’expérience utilisateur.",
      },

      {
        image:
          "https://tse3.mm.bing.net/th/id/OIP.M5-j-eOyAEFHvLlVgblF-QHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3",
        titre: "AI",
        description:
          "Grâce à l’IA, la création de sites web est devenue plus simple, plus rapide et plus performante. Même sans connaissances techniques, une personne peut aujourd’hui créer un site professionnel. L’IA continue d’évoluer et transforme profondément la manière dont les sites sont conçus, gérés et utilisés.",
      },
    ],
  ];

  return (
    <>
      <NavBar />
      <Body />
      <div>
        {box.map((Carr) => (
          <Carreau Carr={Carr} />
        ))}
      </div>
    </>
  );
}
export default App;
