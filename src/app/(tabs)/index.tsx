
import { Link } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";

import { activites } from "../../data/activites";

export default function AccueilScreen() {
  const nombreActivites = activites.length;

  const nombreCompletes = activites.filter(
    (item) => item.placesRestantes === 0
  ).length;

  const nombreDisponibles = activites.filter(
    (item) => item.placesRestantes > 0
  ).length;

  const totalPlaces = activites.reduce(
    (total, item) => total + item.placesRestantes,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>
        CampusActivités
      </Text>

      <Text style={styles.sousTitre}>
        Programme du campus
      </Text>

      <View style={styles.stat}>
        <Text>Nombre d'activités : {nombreActivites}</Text>
        <Text>Activités complètes : {nombreCompletes}</Text>
        <Text>Activités disponibles : {nombreDisponibles}</Text>
        <Text>Places restantes : {totalPlaces}</Text>
      </View>

      <Link href="/activites" asChild>
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonText}>
            Toutes les activités
          </Text>
        </Pressable>
      </Link>

      <Link
        href={{
          pathname: "/activites",
          params: { disponibles: "1" },
        }}
        asChild
      >
        <Pressable style={styles.bouton}>
          <Text style={styles.boutonText}>
            Ateliers disponibles
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  titre: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 25,
  },
  sousTitre: {
    textAlign: "center",
    fontSize: 17,
    marginVertical: 20,
  },
  stat: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    gap: 12,
    marginBottom: 25,
  },
  bouton: {
    backgroundColor: "#2878c8",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  boutonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});
