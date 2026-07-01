import { StyleSheet, StatusBar,  Button, TouchableOpacity, Text, View, Image, ImageBackground, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  console.log(Platform.OS);
  
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        style={styles.bgImage}
        source={require("./assets/innova.jpg")}
      />
      <Text style={styles.heroText}>Shop Where Your Nature Matters!</Text>
      <View style={styles.logoContainer}>
        <Image
          style={styles.logoImage}
          source={require("./assets/logoinnova.png")}
        />
      </View>
      <TouchableOpacity title='Login'  style={styles.login}>
        <Text style={styles.textSign}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity title='SignUp' style={styles.signup}>
        <Text style={styles.textSign}>Signup</Text>
      </TouchableOpacity>

      <Button
        title="Learn More"
        color="#841584"
        accessibilityLabel="Learn more about this purple button"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  bgImage: {
    flex: 1,
    resizeMode: "cover",
  },
  logoImage: {
    width: 100,
    height: 30,
    resizeMode: "none",
  },
  logoContainer: {
    position: "absolute",
    alignSelf: "center",
    alignItems: "center",
    top: Platform.OS === "android" ? 65 : 105,
    left: Platform.OS === "android" ? 65 : "40%",
    padding: 10,
  },
  login: {
    backgroundColor: "#685c5ced",
    height: 80,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  signup: {
    backgroundColor: "#685c5c46",
    height: 70,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  textSign: {
    fontSize: 20,
    color: "white",
    fontWeight: "bold",
  },
  heroText: {
    backgroundColor: "transparent",
    width: "100%",
    textAlign: "center",
    fontSize: 30,
    color: "#12400aff",
    fontWeight: "bold",
    position: "absolute",
    top: Platform.OS === "android" ? 200 : 270,
  }
});
