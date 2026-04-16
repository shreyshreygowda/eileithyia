import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View, Image } from "react-native";

const logoAsset = require("./assets/logo.png");

const BASELINE = {
  swelling: 1.1,
  sleep: 7.2,
  discomfort: 2,
  riskHistory: [24, 26, 29, 31, 34]
};

function scoreFrom(swelling, sleep, discomfort) {
  const swellingRisk = Math.max(0, swelling - 1.0) * 28;
  const sleepRisk = Math.max(0, 8 - sleep) * 5;
  const discomfortRisk = discomfort * 4.2;
  return Math.max(0, Math.min(100, Math.round(swellingRisk + sleepRisk + discomfortRisk)));
}

export default function App() {
  const [swelling, setSwelling] = useState(BASELINE.swelling);
  const [sleep, setSleep] = useState(BASELINE.sleep);
  const [discomfort, setDiscomfort] = useState(BASELINE.discomfort);
  const [riskHistory, setRiskHistory] = useState(BASELINE.riskHistory);
  const [showLogoFallback, setShowLogoFallback] = useState(false);

  const score = useMemo(() => scoreFrom(swelling, sleep, discomfort), [swelling, sleep, discomfort]);
  const recoveryScore = 100 - score;
  const state = score >= 55 ? "Call nurse now" : score >= 30 ? "Monitor closely" : "Recovery on track";
  const uterineTone = (54 + discomfort * 1.8 + swelling * 2.4).toFixed(1);
  const hrv = (58 - discomfort * 2.6 - Math.max(0, swelling - 1.0) * 6.2).toFixed(1);
  const bars = riskHistory.slice(-10);

  useEffect(() => {
    setRiskHistory((prev) => [...prev.slice(-9), score]);
  }, [score]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        {showLogoFallback ? (
          <View style={styles.logoFallback}>
            <Text style={styles.logoFallbackText}>E</Text>
          </View>
        ) : (
          <Image source={logoAsset} style={styles.logo} onError={() => setShowLogoFallback(true)} />
        )}
        <View>
          <Text style={styles.brand}>Eileithyia</Text>
          <Text style={styles.subtitle}>Postpartum Recovery Companion</Text>
          <Text style={styles.version}>Mobile Demo v1.0</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Maternal App: Recovery Monitor</Text>
        <Text style={styles.score}>{recoveryScore}</Text>
        <Text style={styles.state}>{state}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Sensory Edge Feed</Text>
        <Text style={styles.metric}>Uterine tension signal: {uterineTone}</Text>
        <Text style={styles.metric}>Swelling change: {swelling.toFixed(1)}%</Text>
        <Text style={styles.metric}>Maternal HRV proxy: {hrv} ms</Text>
        <Text style={styles.metric}>Sleep last night: {sleep.toFixed(1)} hrs</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.graphHeader}>
          <Text style={styles.graphTitle}>Uterine-Cardiac Risk Trend</Text>
          {showLogoFallback ? (
            <View style={styles.graphLogoFallback}>
              <Text style={styles.logoFallbackText}>E</Text>
            </View>
          ) : (
            <Image source={logoAsset} style={styles.graphLogo} onError={() => setShowLogoFallback(true)} />
          )}
        </View>
        <View style={styles.sparkWrap}>
          {bars.map((v, i) => (
            <View key={`bar-${i}`} style={[styles.sparkBar, { height: Math.max(10, v) }]} />
          ))}
        </View>
        <Text style={styles.metric}>Each bar is a 5-min risk window from live swelling, HRV, and discomfort.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Actionable Result</Text>
        <Text style={styles.metric}>
          {score >= 55
            ? "Risk trend rising. Open telehealth triage now."
            : score >= 30
            ? "Mild desync drift. Increase hydration + repeat check-in."
            : "Baseline synchronized. Keep passive monitoring on."}
        </Text>
        <Text style={styles.metric}>Discomfort level: {discomfort}/10</Text>
      </View>

      <View style={styles.row}>
        <Pressable style={styles.btn} onPress={() => setSwelling((v) => v + 0.4)}>
          <Text style={styles.btnText}>Bleed Proxy +</Text>
        </Pressable>
        <Pressable
          style={styles.btn}
          onPress={() => {
            setSleep((v) => Math.min(10, v + 0.8));
            setDiscomfort((v) => Math.max(0, v - 1));
            setSwelling((v) => Math.max(0.8, +(v - 0.1).toFixed(1)));
          }}
        >
          <Text style={styles.btnText}>Recovery +</Text>
        </Pressable>
      </View>
      <View style={styles.row}>
        <Pressable style={styles.btn} onPress={() => setDiscomfort((v) => Math.min(10, v + 1))}>
          <Text style={styles.btnText}>Tone Stress +</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.reset]}
          onPress={() => {
            setSwelling(BASELINE.swelling);
            setSleep(BASELINE.sleep);
            setDiscomfort(BASELINE.discomfort);
            setRiskHistory(BASELINE.riskHistory);
          }}
        >
          <Text style={styles.btnText}>Reset</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: "#f8f8fb"
  },
  header: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 14
  },
  logo: {
    width: 66,
    height: 66,
    borderRadius: 14
  },
  logoFallback: {
    width: 66,
    height: 66,
    borderRadius: 14,
    backgroundColor: "#e3dcff",
    alignItems: "center",
    justifyContent: "center"
  },
  logoFallbackText: {
    color: "#7f5ada",
    fontWeight: "800",
    fontSize: 22
  },
  brand: {
    fontSize: 28,
    fontWeight: "700",
    color: "#181824"
  },
  subtitle: {
    color: "#5f6079"
  },
  version: {
    marginTop: 2,
    color: "#8a8db2",
    fontSize: 12,
    fontWeight: "600"
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#3f2e8a",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2
  },
  label: {
    color: "#63658a",
    marginBottom: 8
  },
  score: {
    fontSize: 52,
    fontWeight: "700",
    color: "#9f76f5"
  },
  state: {
    marginTop: 4,
    color: "#2a2f48",
    fontWeight: "600"
  },
  metric: {
    marginBottom: 6,
    color: "#222333"
  },
  sparkWrap: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    height: 90,
    marginBottom: 10,
    marginTop: 4,
    backgroundColor: "#f4f8ff",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingBottom: 8
  },
  sparkBar: {
    flex: 1,
    borderRadius: 8,
    backgroundColor: "#9f76f5"
  },
  graphHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },
  graphTitle: {
    color: "#63658a",
    fontWeight: "700",
    marginBottom: 2
  },
  graphLogo: {
    width: 30,
    height: 30,
    borderRadius: 6,
    opacity: 0.75
  },
  graphLogoFallback: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#e3dcff",
    alignItems: "center",
    justifyContent: "center"
  },
  row: {
    flexDirection: "row",
    gap: 10
  },
  btn: {
    flex: 1,
    backgroundColor: "#a775ff",
    borderRadius: 999,
    paddingVertical: 12,
    marginTop: 6
  },
  reset: {
    backgroundColor: "#6bd2f7"
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700"
  }
});
