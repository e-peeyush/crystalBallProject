import { useState } from "react";
import { Alert } from "react-native";

interface Floor {
  id: number;
  isTested: boolean;
  didBreak: boolean | null;
}

interface SimulationState {
  floors: Floor[];
  currentFloor: number | null;
  drops: number;
  breakingFloor: number | null;
  isRunning: boolean;
}

export const useCrystalBallSolver = (totalFloors: number, secretBreakingFloor: number) => {
  const initialFloors = () =>
    Array.from({ length: totalFloors }, (_, i) => ({
      id: i + 1,
      isTested: false,
      didBreak: null,
    }));

  const [state, setState] = useState<SimulationState>({
    floors: initialFloors(),
    currentFloor: null,
    drops: 0,
    breakingFloor: null,
    isRunning: false,
  });

  const [stepMode, setStepMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<{ floor: number; didBreak: boolean; drops: number }[]>([]);

  const reset = () => {
    setState({
      floors: initialFloors(),
      currentFloor: null,
      drops: 0,
      breakingFloor: null,
      isRunning: false,
    });
    setSteps([]);
    setCurrentStep(0);
    setStepMode(false);
  };

  const markFloor = (id: number, didBreak: boolean, drops: number) => {
    setSteps((prev) => [...prev, { floor: id, didBreak, drops }]);
    setState((prev) => ({
      ...prev,
      floors: prev.floors.map((f) => (f.id === id ? { ...f, isTested: true, didBreak } : f)),
      currentFloor: id,
      drops,
    }));
  };

  const runSimulation = async (stepByStep: boolean = false) => {
    if (totalFloors <= 0 || secretBreakingFloor < 0 || secretBreakingFloor >= totalFloors) {
      Alert.alert("Invalid Input", "Ensure total floors > 0 and 0 <= breaking floor < total floors.");
      return;
    }

    setStepMode(stepByStep);
    setState((s) => ({ ...s, isRunning: !stepByStep }));
    let drops = 0;
    let k = 0;
    let low = 1;
    let high = totalFloors;

    // First ball: Drop at k*(k+1)/2
    while (low <= high) {
      k++;
      const testFloor = Math.min((k * (k + 1)) / 2, high);
      drops++;
      markFloor(testFloor, testFloor >= secretBreakingFloor + 1, drops);
      if (stepByStep) {
        setCurrentStep(steps.length + 1);
        return;
      }
      await new Promise((r) => setTimeout(r, 1000));
      if (testFloor >= secretBreakingFloor + 1) {
        high = testFloor - 1;
        break;
      }
      low = testFloor + 1;
    }

    // Second ball: Linear search from (k-1)*k/2 + 1 to high
    const prevStep = ((k - 1) * k) / 2;
    for (let i = prevStep + 1; i <= high; i++) {
      drops++;
      markFloor(i, i >= secretBreakingFloor + 1, drops);
      if (stepByStep) {
        setCurrentStep(steps.length + 1);
        return;
      }
      await new Promise((r) => setTimeout(r, 1000));
      if (i >= secretBreakingFloor + 1) {
        setState((s) => ({ ...s, breakingFloor: i - 1, isRunning: false }));
        return;
      }
    }

    setState((s) => ({ ...s, breakingFloor: high, isRunning: false }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      runSimulation(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setState((prev) => ({
        ...prev,
        floors: prev.floors.map((f) =>
          f.id > steps[currentStep - 1].floor ? { ...f, isTested: false, didBreak: null } : f
        ),
        currentFloor: steps[currentStep - 1].floor,
        drops: steps[currentStep - 1].drops,
      }));
    }
  };

  return { state, runSimulation, reset, nextStep, prevStep, stepMode, currentStep, steps };
};