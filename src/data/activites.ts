

export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  capacite: number;
  inscrits: number;
  placesRestantes: number;
  lieu: string;
  description: string;
};

export const activites: Activite[] = [
  {
    id: "a1",
    titre: "Atelier Expo",
    categorie: "atelier",
    capacite: 12,
    inscrits: 9,
    placesRestantes: 3,
    lieu: "Salle informatique",
    description: "Atelier pratique pour découvrir Expo et React Native."
  },
  {
    id: "a2",
    titre: "Initiation Git",
    categorie: "atelier",
    capacite: 18,
    inscrits: 18,
    placesRestantes: 0,
    lieu: "Salle 2",
    description: "Découverte de Git et des commandes de base."
  },
  {
    id: "a3",
    titre: "Conférence IA",
    categorie: "conference",
    capacite: 60,
    inscrits: 45,
    placesRestantes: 15,
    lieu: "Amphithéâtre",
    description: "Présentation des nouvelles technologies en intelligence artificielle."
  },
  {
    id: "a4",
    titre: "Visite laboratoire",
    categorie: "visite",
    capacite: 15,
    inscrits: 12,
    placesRestantes: 3,
    lieu: "Laboratoire informatique",
    description: "Visite et découverte des équipements du laboratoire."
  },
  {
    id: "a5",
    titre: "UX mobile",
    categorie: "atelier",
    capacite: 20,
    inscrits: 11,
    placesRestantes: 9,
    lieu: "Salle 3",
    description: "Atelier de conception d'interfaces mobiles."
  },
  {
    id: "a6",
    titre: "Forum stages",
    categorie: "forum",
    capacite: 80,
    inscrits: 70,
    placesRestantes: 10,
    lieu: "Hall principal",
    description: "Rencontre avec les entreprises et découverte des opportunités de stage."
  }
];
