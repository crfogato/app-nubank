import { Pressable, StyleSheet } from "react-native";
import Icon from "@expo/vector-icons/FontAwesome6";

type Props = {
  icon: string;
  onPress: () => void;
};

export const ButtonIcon = ({ icon, onPress }: Props) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Icon style={styles.circle} name={icon} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  circle: {
    fontSize: 22,
    color: "#fff",
    opacity: 0.5,
  },
});
