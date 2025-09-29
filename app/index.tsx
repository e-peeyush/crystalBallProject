import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const CrystalBallScreen: React.FC = () => {
  const [totalFloors, setTotalFloors] = useState<string>("");
  const [breakingFloor, setBreakingFloor] = useState<string>("");

  const handleRun = () => {
    const n = parseInt(totalFloors);
    const f = parseInt(breakingFloor);
    if (isNaN(n) || n <= 0 || isNaN(f) || f < 0 || f >= n) {
      Alert.alert("Invalid Input", "Ensure total floors > 0 and 0 <= breaking floor < total floors.");
      return;
    }
    router.push({
      pathname: "/crystalBallAnimation",
      params: { totalFloors, breakingFloor },
    });
  };

  const handleReset = () => {
    setTotalFloors("");
    setBreakingFloor("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Two Crystal Balls</Text>
          <Text style={styles.subtitle}>Setup your simulation parameters</Text>
        </View>

        {/* Inputs */}
        <View style={styles.form}>
          <View>
            <Text style={styles.label}>Total Floors (n)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 100"
              keyboardType="numeric"
              value={totalFloors}
              onChangeText={setTotalFloors}
            />
          </View>

          <View>
            <Text style={styles.label}>Breaking Floor (f)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 87"
              keyboardType="numeric"
              value={breakingFloor}
              onChangeText={setBreakingFloor}
            />
          </View>

          {/* Buttons */}
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.runButton} onPress={handleRun}>
              <MaterialIcons name="science" size={20} color="white" />
              <Text style={styles.runButtonText}>Run Simulation</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <Text style={styles.resetButtonText}>Reset Simulation</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CrystalBallScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8",
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#101c22",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  form: {
    maxWidth: 400,
    width: "100%",
    alignSelf: "center",
    gap: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
    color: "#444",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  buttons: {
    marginTop: 20,
    gap: 12,
  },
  runButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#13a4ec",
    padding: 14,
    borderRadius: 8,
  },
  runButtonText: {
    color: "white",
    fontWeight: "bold",
    marginLeft: 8,
  },
  resetButton: {
    backgroundColor: "rgba(19, 164, 236, 0.2)",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  resetButtonText: {
    color: "#13a4ec",
    fontWeight: "bold",
  },
});