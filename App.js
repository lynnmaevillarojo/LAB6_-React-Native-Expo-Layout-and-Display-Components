import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const hobbies = ["Watching", "Gaming", "Badminton", "Cooking"];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        {/* STEP 2: local image */}
        <Image
          source={require("./assets/profile.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Lynn Mae Villarojo</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      {/* BODY */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.heading}>About Me</Text>
        <Text style={styles.paragraph}>
          Hi! I am a third-year IT student who loves building mobile apps and
          learning new tools. I enjoy solving problems, working with teams, and
          turning ideas into working projects.
        </Text>
        <Text style={styles.paragraph}>
          In my free time I like exploring new technologies, watching tutorials,
          and practicing what I learn by building small projects.
        </Text>
        <Text style={styles.paragraph}>
          I am currently learning React Native so that I can build apps that run
          on both Android and iOS using one codebase.
        </Text>

        <Text style={styles.heading}>Hobbies</Text>
        {hobbies.map((hobby) => (
          <Text key={hobby} style={styles.hobby}>
            • {hobby}
          </Text>
        ))}

        {/* STEP 3: online image */}
        <Text style={styles.heading}>Online Photo (uri)</Text>
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=600&h=400&fit=crop" }}
          style={styles.onlineImage}
        />
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Lynn Mae Villarojo</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#ffe4ec",
},
 header: {
  alignItems: "center",
  justifyContent: "center",
  padding: 20,
  backgroundColor: "#ffd6e0",
},
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 10,
  },
 name: {
  fontSize: 22,
  fontWeight: "bold",
  color: "#333",
},
course: {
  fontSize: 14,
  color: "#555",
},
  body: {
  flex: 1,
  backgroundColor: "#ffe4ec",
},
  bodyContent: {
    padding: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 12,
    marginBottom: 6,
    color: "#222",
  },
  paragraph: {
    fontSize: 14,
    color: "#444",
    marginBottom: 8,
  },
  hobby: {
    fontSize: 14,
    color: "#444",
    marginLeft: 8,
    marginBottom: 2,
  },
  onlineImage: {
    width: 300,
    height: 200,
    borderRadius: 10,
    marginVertical: 8,
  },
  footer: {
  padding: 12,
  alignItems: "center",
  backgroundColor: "#ffe4ec",
},
 footerText: {
  color: "#333",
  fontSize: 12,
},
});