
import { StyleSheet, Text, View } from "react-native";

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Informations</Text>

      <Text>Faculté des Sciences Appliquées (FSA)</Text>

      <Text>Module : IAIL S5</Text>

      <Text>
        Les données de cette application sont locales.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    backgroundColor: "#f5f5f5",
  },
  titre: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
