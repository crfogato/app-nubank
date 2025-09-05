import { Pressable, Text, View, StyleSheet } from "react-native";
import Icon from "@expo/vector-icons/FontAwesome6";

type Props = {
  icon: string;
  label: string;
  onPress: () => void;
  badge?: string;
};

export const ButtonAction = ({ icon, label, onPress, badge }: Props) => {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.menu}>
        <Icon style={styles.icon} name={icon} />
      </View>

      {badge && (
        <View style={styles.bg}>
          <Text style={styles.h2bg}>{badge}</Text>
        </View>
      )}

      <Text style={styles.h1}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 80,
    marginRight: 5,
    marginLeft: 5,
  },
  menu: {
    backgroundColor: "#dcdcdc",
    height: 80,
    width: 80,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 24,
  },
  h1: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 12,
    textAlign: "center",
  },
  bg: {
    backgroundColor: "#8308d1",
    borderRadius: 5,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -24,
  },
  h2bg: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "500",
  },
});
