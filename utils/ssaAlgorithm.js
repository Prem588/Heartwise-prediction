/**
 * Improved Squirrel Search Algorithm (SSA) for Feature Selection
 * This is a simulation of the algorithm's output for visualization purposes.
 * In a real-world scenario, this would involve metaheuristic optimization
 * to find the optimal subset of features that maximizes predictive accuracy.
 */

export const allFeatures = [
  { name: "Age", importance: 0.85, status: "Selected" },
  { name: "Gender", importance: 0.45, status: "Dropped" },
  { name: "Cholesterol", importance: 0.92, status: "Selected" },
  { name: "Blood Pressure", importance: 0.88, status: "Selected" },
  { name: "Chest Pain Type", importance: 0.95, status: "Selected" },
  { name: "ECG", importance: 0.55, status: "Selected" },
  { name: "Diabetes", importance: 0.78, status: "Selected" },
  { name: "Smoking", importance: 0.82, status: "Selected" },
  { name: "Heart Rate", importance: 0.90, status: "Selected" },
  { name: "BMI", importance: 0.30, status: "Dropped" },
  { name: "Family History", importance: 0.40, status: "Dropped" },
  { name: "Physical Activity", importance: 0.60, status: "Selected" },
];

export const ssaStats = {
  originalFeatures: 14,
  selectedFeatures: 9,
  reductionPercentage: 35.7,
  accuracyImprovement: 4.2,
  executionTime: "124ms"
};

export const getFeatureImportanceData = () => {
  return allFeatures
    .sort((a, b) => b.importance - a.importance)
    .map(f => ({
      name: f.name,
      score: Math.round(f.importance * 100),
      color: f.status === "Selected" ? "var(--color-primary)" : "var(--color-slate-400)"
    }));
};

export const getComparisonData = () => [
  { name: "Base SSA", accuracy: 88.5, features: 11 },
  { name: "Improved SSA", accuracy: 92.7, features: 9 }
];
