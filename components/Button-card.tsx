import { Pressable, Text, View, StyleSheet } from "react-native";
import Icon from "@expo/vector-icons/FontAwesome6";
import { ReactNode } from "react";

type Props = {
  title: string;
  onPress: () => void;
  children: ReactNode;
};

export const ButtonCard = ({ title, onPress, children }: Props) => {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.menu}>
        <Text style={styles.h1}>{title}</Text>
        <Icon style={styles.icon} name="chevron-right" />
      </View>
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 25,
    marginTop: 10,
  },
  menu: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  h1: {
    fontSize: 18,
    fontWeight: "bold",
  },
  icon: {
    fontSize: 16,
    marginRight: 10,
  },
});
