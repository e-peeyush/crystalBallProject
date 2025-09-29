// app/crystalBallResult.tsx
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useCrystalBallSolver } from "./serviceCrystelBall";

const CrystalBallSimulation: React.FC = () => {
  const { totalFloors, breakingFloor } = useLocalSearchParams();
  const n = parseInt(totalFloors as string);
  const f = parseInt(breakingFloor as string);
  const { state, runSimulation, reset, nextStep, prevStep, stepMode } = useCrystalBallSolver(n, f);
  const router = useRouter();

  useEffect(() => {
    if (!stepMode) {
      runSimulation();
    }
  }, []);

  useEffect(() => {
    if (state.breakingFloor !== null) {
      router.push({
        pathname: "/crystalBallResult",
        params: {
          totalFloors,
          breakingFloor,
          determinedFloor: state.breakingFloor.toString(),
          totalDrops: state.drops.toString(),
        },
      });
    }
  }, [state.breakingFloor]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Two Crystal Balls</Text>
        <Text style={styles.subtitle}>Visualizing the algorithm to find the breaking point.</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Building Floors</Text>
        {state.floors.map((floor) => {
          let bgStyle = styles.floorDefault;
          let textColor = styles.floorTextDefault;
          let statusElement;

          if (floor.isTested && floor.didBreak) {
            bgStyle = styles.floorBroken;
            textColor = styles.floorTextBroken;
            statusElement = (
              <View style={styles.statusRow}>
                <MaterialIcons name="error" size={16} color="#ef4444" />
                <Text style={styles.statusBroken}>Broken</Text>
              </View>
            );
          } else if (floor.isTested) {
            bgStyle = styles.floorTested;
            textColor = styles.floorTextPrimary;
            statusElement = (
              <View style={styles.statusRow}>
                <MaterialIcons name="check-circle" size={16} color="#13a4ec" />
                <Text style={styles.statusTested}>Tested</Text>
              </View>
            );
          } else {
            statusElement = <Text style={styles.statusUntested}>Untested</Text>;
          }

          return (
            <Animated.View
              key={floor.id}
              entering={FadeIn}
              exiting={FadeOut}
              style={[styles.floorCard, bgStyle]}
            >
              <Text style={[styles.floorLabel, textColor]}>Floor {floor.id}</Text>
              {statusElement}
            </Animated.View>
          );
        })}
      </ScrollView>
      {stepMode && (
        <View style={styles.stepControls}>
          <TouchableOpacity style={styles.stepButton} onPress={prevStep}>
            <Text style={styles.stepButtonText}>Previous Step</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.stepButton} onPress={nextStep}>
            <Text style={styles.stepButtonText}>Next Step</Text>
          </TouchableOpacity>
        </View>
      )}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => {
            reset();
            router.push({ pathname: "/" });
          }}
        >
          <Text style={styles.resetButtonText}>Back to Setup</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CrystalBallSimulation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f8",
  },
  header: {
    backgroundColor: "rgba(246,247,248,0.9)",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e2e8f0",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#6b7280",
    marginTop: 4,
  },
  scrollContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },
  floorCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  floorDefault: {
    backgroundColor: "#f1f5f9",
  },
  floorTested: {
    backgroundColor: "rgba(19,164,236,0.2)",
  },
  floorBroken: {
    backgroundColor: "rgba(239,68,68,0.2)",
  },
  floorLabel: {
    fontSize: 16,
    fontWeight: "500",
  },
  floorTextDefault: {
    color: "#374151",
  },
  floorTextPrimary: {
    color: "#13a4ec",
  },
  floorTextBroken: {
    color: "#ef4444",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statusTested: {
    fontSize: 12,
    fontWeight: "500",
    color: "#13a4ec",
    marginLeft: 4,
  },
  statusBroken: {
    fontSize: 12,
    fontWeight: "500",
    color: "#ef4444",
    marginLeft: 4,
  },
  statusUntested: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6b7280",
  },
  stepControls: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 16,
  },
  stepButton: {
    backgroundColor: "#13a4ec",
    padding: 12,
    borderRadius: 8,
  },
  stepButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  footer: {
    borderTopWidth: 1,
    borderColor: "#e2e8f0",
    backgroundColor: "#f6f7f8",
    paddingVertical: 8,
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