
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

const NAVY = "#101A32";
const GOLD = "#D9B66F";

const courses = [
  { name: "JEE", detail: "Main + Advanced", icon: "✦" },
  { name: "NEET", detail: "Medical Entrance", icon: "✚" },
  { name: "CBSE", detail: "Classes 9–12", icon: "▤" },
  { name: "Olympiads", detail: "Competitive Excellence", icon: "♜" },
];

export default function App() {
  const [tab, setTab] = useState("Home");

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor={NAVY} barStyle="light-content" />

      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.star}>✦</Text>
        </View>
        <View>
          <Text style={styles.brand}>NORTH STAR</Text>
          <Text style={styles.subBrand}>THE NORTH STAR ACADEMY</Text>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.eyebrow}>THE NORTH STAR ACADEMY</Text>
        <Text style={styles.heading}>
          {tab === "Home"
            ? "Your future starts here."
            : tab === "Courses"
            ? "Choose your direction."
            : tab === "Tests"
            ? "Practice with purpose."
            : "Student profile"}
        </Text>

        {tab === "Home" && (
          <>
            <View style={styles.hero}>
              <Text style={styles.heroLabel}>LEARN WITH DIRECTION</Text>
              <Text style={styles.heroTitle}>Find your{"\n"}north star.</Text>
              <Text style={styles.heroText}>
                Strong foundations. Focused preparation. A future without limits.
              </Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => setTab("Courses")}
              >
                <Text style={styles.buttonText}>EXPLORE PROGRAMS →</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Our programs</Text>
            <View style={styles.grid}>
              {courses.map((course) => (
                <TouchableOpacity
                  key={course.name}
                  style={styles.course}
                  onPress={() => setTab("Courses")}
                >
                  <Text style={styles.courseIcon}>{course.icon}</Text>
                  <Text style={styles.courseName}>{course.name}</Text>
                  <Text style={styles.courseDetail}>{course.detail}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {tab === "Courses" && courses.map((course) => (
          <View key={course.name} style={styles.courseFull}>
            <Text style={styles.courseName}>{course.name}</Text>
            <Text style={styles.courseDetail}>{course.detail}</Text>
            <Text style={styles.small}>PROGRAM DETAILS COMING SOON</Text>
          </View>
        ))}

        {tab === "Tests" && (
          <View style={styles.courseFull}>
            <Text style={styles.courseName}>Physics Practice</Text>
            <Text style={styles.courseDetail}>
              Sample question: What is the SI unit of force?
            </Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                alert("Correct answer: Newton. This is a sample test.")
              }
            >
              <Text style={styles.buttonText}>VIEW SAMPLE ANSWER</Text>
            </TouchableOpacity>
          </View>
        )}

        {tab === "Profile" && (
          <View style={styles.courseFull}>
            <Text style={styles.courseName}>Student Portal</Text>
            <Text style={styles.courseDetail}>
              Student login and admission facilities will be added in a future release.
            </Text>
          </View>
        )}

        <Text style={styles.footer}>EXCELLENCE HAS A DIRECTION.</Text>
      </ScrollView>

      <View style={styles.navigation}>
        {["Home", "Courses", "Tests", "Profile"].map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setTab(item)}
            style={styles.navItem}
          >
            <Text style={[styles.navText, tab === item && styles.active]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F5F6F8" },
  header: {
    backgroundColor: NAVY,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  logo: {
    width: 42,
    height: 42,
    borderWidth: 1,
    borderColor: GOLD,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  star: { color: GOLD, fontSize: 27 },
  brand: { color: "white", fontSize: 15, fontWeight: "900", letterSpacing: 2 },
  subBrand: { color: "#AAB4C8", fontSize: 9, marginTop: 4, letterSpacing: 1 },
  content: { padding: 20 },
  eyebrow: { color: "#A27D3D", fontSize: 10, fontWeight: "900", letterSpacing: 2 },
  heading: { color: NAVY, fontSize: 27, fontWeight: "900", marginVertical: 18 },
  hero: { backgroundColor: NAVY, padding: 23, borderRadius: 20 },
  heroLabel: { color: GOLD, fontSize: 10, fontWeight: "900", letterSpacing: 2 },
  heroTitle: { color: "white", fontSize: 40, fontWeight: "900", marginTop: 20 },
  heroText: { color: "#C2CAD8", fontSize: 13, lineHeight: 21, marginTop: 12 },
  button: { backgroundColor: GOLD, padding: 15, borderRadius: 9, marginTop: 20, alignSelf: "flex-start" },
  buttonText: { color: NAVY, fontWeight: "900", fontSize: 11 },
  sectionTitle: { color: NAVY, fontSize: 19, fontWeight: "900", marginTop: 27, marginBottom: 13 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  course: { backgroundColor: "white", padding: 17, borderRadius: 15, width: "47%", flexGrow: 1, borderWidth: 1, borderColor: "#E8EAF0" },
  courseIcon: { color: GOLD, fontSize: 22 },
  courseName: { color: NAVY, fontSize: 22, fontWeight: "900", marginTop: 10 },
  courseDetail: { color: "#778198", fontSize: 12, marginTop: 6, lineHeight: 19 },
  courseFull: { backgroundColor: "white", padding: 20, borderRadius: 16, marginBottom: 14, borderWidth: 1, borderColor: "#E8EAF0" },
  small: { color: "#A27D3D", fontSize: 9, marginTop: 15, fontWeight: "900" },
  footer: { color: "#929BAC", fontSize: 9, textAlign: "center", marginVertical: 25, letterSpacing: 2 },
  navigation: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "white", paddingVertical: 16, borderTopWidth: 1, borderColor: "#E8EAF0" },
  navItem: { padding: 4 },
  navText: { color: "#929BAC", fontSize: 11, fontWeight: "700" },
  active: { color: "#A27D3D", fontWeight: "900" },
});
