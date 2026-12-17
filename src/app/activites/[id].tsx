
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";

import { activites } from "../../data/activites";

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const router = useRouter();

  const activite = activites.find(
    (item) => item.id === id
  );

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.titre}>
          Activité introuvable
        </Text>

        <Pressable
          style={styles.bouton}
          onPress={() => router.replace("/(tabs)/activites")}
        >
          <Text style={styles.boutonText}>
            Retour aux activités
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>
        {activite.titre}
      </Text>

      <Text>Catégorie : {activite.categorie}</Text>
      <Text>Lieu : {activite.lieu}</Text>
      <Text>Description : {activite.description}</Text>
      <Text>Capacité : {activite.capacite}</Text>
      <Text>Inscrits : {activite.inscrits}</Text>
      <Text>
        Places restantes : {activite.placesRestantes}
      </Text>

      <Text style={styles.statut}>
        {activite.placesRestantes === 0
          ? "Complet"
          : "Disponible"}
      </Text>

      <Pressable
        style={styles.bouton}
        onPress={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.replace("/(tabs)/activites");
          }
        }}
      >
        <Text style={styles.boutonText}>
          Retour
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    gap: 15,
  },
  titre: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  statut: {
    fontWeight: "bold",
    color: "green",
  },
  bouton: {
    backgroundColor: "#2878c8",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  boutonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});
