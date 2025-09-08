import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, ScrollView } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.ScrollView}
        contentContainerStyle={{
          flexGrow: 1, // this is key
          alignItems: "center",
          justifyContent: "center",
        }}>
        <View style={styles.card}>
          <Image
            source={{
              uri: "https://avatars.githubusercontent.com/u/21361891?v=4",
            }}
            style={styles.image}
          />
          <Text style={styles.title}>Erin Apollo Ballinger</Text>
          <Text style={styles.description}>A silly little computer freak making stuff.</Text>
          <Text style={styles.subHeader}>
            ★ FUN
            <Text
              style={{
                fontSize: 10,
              }}>
              ?
            </Text>{" "}
            FACTS ★
          </Text>
          <View>
            <Text style={styles.contact}>★ I am certified to fly NG30 Helium Balloons</Text>
            <Text style={styles.contact}>★ I have stolen a stop sign</Text>
            <Text style={styles.contact}>★ I fell while roller skating the other day.</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  subHeader: {
    fontSize: 15,
  },
  image: {
    width: 300,
    aspectRatio: 1 / 1,
    borderRadius: 20,
    marginBottom: 8,
  },
  container: {
    flex: 1,
    backgroundColor: "#f0f0d0",
    justifyContent: "center",
    alignItems: "stretch",
    gap: 40,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 3,
  },
  description: {
    fontSize: 18,
    color: "#333",
    marginBottom: 15,
    maxWidth: 220,
    textAlign: "center",
  },
  contact: {
    color: "#555",
  },
});
