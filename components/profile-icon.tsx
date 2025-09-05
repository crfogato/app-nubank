import { View, Text, StyleSheet, Pressable } from "react-native";
import Icon from "@expo/vector-icons/FontAwesome6";

export const ProfileIcon = () => {
  return (
    <Pressable onPress={() => {}} style={styles.circle}>
      <Icon name="user" size={24} color="white" />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  circle: {
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: "#fff",
    opacity: 0.4,
  },
  h1: {
    color: "#fff",
    fontSize: 12,
  },
});
