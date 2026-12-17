import { Link } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";

import { Activite } from "../data/activites";

type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {
  return (
    <Link
      href={{
        pathname: "/activites/[id]",
        params: { id: activite.id },
      }}
      asChild
    >
      <Pressable style={styles.lien}>
        <View style={styles.carte}>
          <Text style={styles.titre}>
            {activite.titre}
          </Text>

          <Text>Catégorie : {activite.categorie}</Text>
          <Text>Capacité : {activite.capacite}</Text>
          <Text>Inscrits : {activite.inscrits}</Text>
          <Text>
            Places restantes : {activite.placesRestantes}
          </Text>

          <Text style={styles.details}>
            Voir les détails →
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  lien: {
    margin: 10,
  },
  carte: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  titre: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  details: {
    color: "blue",
    marginTop: 10,
    fontWeight: "bold",
  },
});
