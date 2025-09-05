import { View, Text, StyleSheet, SafeAreaView, StatusBar } from "react-native";
import { ProfileIcon } from "./profile-icon";
import { ButtonIcon } from "./button-icon";

export const Header = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerTop}>
        <ProfileIcon />
        <View style={styles.buttonGroup}>
          <ButtonIcon icon="eye-slash" onPress={() => {}} />
          <ButtonIcon icon="circle-question" onPress={() => {}} />
          <ButtonIcon icon="message" onPress={() => {}} />
        </View>
      </View>
      <View>
        <Text style={styles.h2}>Olá, Rodrigo</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#8308d1",
    justifyContent: "space-between",
    paddingHorizontal: 23,
    paddingTop: 60,
    paddingBottom: 30,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    opacity: 0.9,
  },
  buttonGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  h2: {
    fontSize: 18,
    color: "#fff",
    marginTop: 18,
  },
});
