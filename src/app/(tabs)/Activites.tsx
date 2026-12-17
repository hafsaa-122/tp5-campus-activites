
import { useLocalSearchParams } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  View
} from "react-native";

import CarteActivite from "../../components/CarteActivite";
import { activites } from "../../data/activites";

export default function ActivitesScreen() {
  const { categorie, disponibles } =
    useLocalSearchParams<{
      categorie?: string;
      disponibles?: string;
    }>();

  const activitesFiltrees = activites.filter((item) => {
    if (categorie && item.categorie !== categorie) {
      return false;
    }

    if (
      disponibles === "1" &&
      item.placesRestantes === 0
    ) {
      return false;
    }

    return true;
  });

  return (
    <View style={styles.container}>
      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite activite={item} />
        )}
        ListEmptyComponent={
          <Text style={styles.message}>
            Aucune activité trouvée.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  message: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
  },
});
