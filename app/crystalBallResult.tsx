import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const CrystalBallResult: React.FC = () => {
  const { totalFloors, breakingFloor, determinedFloor, totalDrops } = useLocalSearchParams();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push({ pathname: "/" })} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Simulation Results</Text>
      </View>
      <ScrollView style={styles.main} contentContainerStyle={{ paddingBottom: 20 }}>
        <View style={styles.grid}>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Breaking Floor</Text>
            <Text style={styles.cardValue}>{determinedFloor}</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Total Drops</Text>
            <Text style={styles.cardValue}>{totalDrops}</Text>
          </View>
          <View style={styles.secretCard}>
            <Text style={styles.secretLabel}>Secret Breaking Floor</Text>
            <Text style={styles.secretValue}>{breakingFloor}</Text>
          </View>
        </View>
        <Text style={styles.description}>
          The simulation has completed. The breaking floor was found to be {determinedFloor},
          requiring a total of {totalDrops} drops. The secret breaking floor was {breakingFloor},
          confirming the accuracy of the simulation.
        </Text>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.runAgainButton}
          onPress={() =>
            router.push({
              pathname: "/crystalBallAnimation",
              params: { totalFloors, breakingFloor },
            })
          }
        >
          <Text style={styles.runAgainText}>Run Again</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.backButtonFooter}
          onPress={() => router.push({ pathname: "/" })}
        >
          <Text style={styles.backText}>Back to Setup</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CrystalBallResult;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f6f7f8" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e2e8f0",
  },
  backButton: { padding: 8 },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
  main: { flex: 1, padding: 16 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  card: {
    width: "48%",
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  cardLabel: { fontSize: 14, color: "#6b7280", marginBottom: 4 },
  cardValue: { fontSize: 28, fontWeight: "bold", color: "#111827" },
  secretCard: {
    width: "100%",
    backgroundColor: "#dbeafe",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#93c5fd",
    marginBottom: 12,
  },
  secretLabel: { fontSize: 14, color: "#3b82f6", marginBottom: 4 },
  secretValue: { fontSize: 28, fontWeight: "bold", color: "#3b82f6" },
  description: { fontSize: 14, color: "#374151", marginTop: 8 },
  footer: {
    flexDirection: "row",
    padding: 16,
    justifyContent: "space-between",
  },
  runAgainButton: {
    flex: 1,
    backgroundColor: "#13a4ec",
    paddingVertical: 14,
    borderRadius: 12,
    marginRight: 8,
    alignItems: "center",
  },
  runAgainText: { color: "white", fontWeight: "bold" },
  backButtonFooter: {
    flex: 1,
    backgroundColor: "#e5e7eb",
    paddingVertical: 14,
    borderRadius: 12,
    marginLeft: 8,
    alignItems: "center",
  },
  backText: { color: "#111827", fontWeight: "bold" },
});