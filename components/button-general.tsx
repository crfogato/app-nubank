import { ReactNode } from "react";
import { Pressable, StyleSheet } from "react-native";

type Props = {
  children: ReactNode;
  onPress: () => void;
};

export const ButtonGeneral = ({ onPress, children }: Props) => {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#dcdcdc",
    padding: 25,
    borderRadius: 15,
  },
});
