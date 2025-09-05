import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Header } from "../components/header";
import { ButtonCard } from "../components/Button-card";
import { ButtonAction } from "../components/button-action";
import { ButtonGeneral } from "../components/button-general";
import Icon from "@expo/vector-icons/FontAwesome6";

export default function Screen() {
  return (
    <ScrollView style={styles.container}>
      <Header />

      <ButtonCard title="Conta" onPress={() => {}}>
        <Text style={styles.saldo}>R$: 10.897.536,21</Text>
      </ButtonCard>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={{ paddingRight: 15 }}
      >
        <ButtonAction icon="pix" label="Pix" onPress={() => {}} />
        <ButtonAction icon="barcode" label="Pagar" onPress={() => {}} />
        <ButtonAction
          icon="hand-holding-dollar"
          label="Pegar Emprestado"
          badge="R$: 150.000"
          onPress={() => {}}
        />
        <ButtonAction
          icon="money-bill-transfer"
          label="Transferir"
          onPress={() => {}}
        />
        <ButtonAction icon="receipt" label="Deposito" onPress={() => {}} />
      </ScrollView>

      <View style={styles.areageneral}>
        <ButtonGeneral onPress={() => {}}>
          <View style={styles.areacard}>
            <Icon style={styles.card} name="credit-card" />
            <Text style={styles.h1card}>Meus Cartões</Text>
          </View>
        </ButtonGeneral>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 15 }}
      >
        <View style={styles.areageneral2}>
          <ButtonGeneral onPress={() => {}}>
            <View style={styles.h1text}>
              <Text>Você tem</Text>
              <Text style={styles.h2card}>100.000,00</Text>
              <Text>disponiveis para empréstimo</Text>
            </View>
          </ButtonGeneral>
        </View>
        <View style={styles.areageneral2}>
          <ButtonGeneral onPress={() => {}}>
            <Text style={styles.h3card}>Guarde seu dinheiro aqui</Text>
            <Text>Toque para saber mais</Text>
          </ButtonGeneral>
        </View>
      </ScrollView>

      <View style={styles.bar}></View>

      <ButtonCard title="Cartão de crédito" onPress={() => {}}>
        <Text style={styles.h8card}>Fatura atual</Text>
        <Text style={styles.h9card}>R$: 25.988,00</Text>
        <Text style={styles.h8card}>Limite Disponível: R$: 130.000,00</Text>
      </ButtonCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: 80,
  },
  saldo: {
    fontSize: 18,
    fontWeight: "500",
  },
  scroll: {
    marginLeft: 15,
  },
  areageneral: {
    padding: 20,
    marginTop: 15,
  },
  areacard: {
    flexDirection: "row",
    alignItems: "center",
  },
  card: {
    fontSize: 28,
    color: "#000",
  },
  h1card: {
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 17,
  },
  areageneral2: {
    marginLeft: 20,
    width: 280,
    height: 120,
  },
  h1text: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 1,
  },
  h2card: {
    fontWeight: "700",
  },
  h3card: {
    fontWeight: "bold",
    color: "#8308d1",
  },
  bar: {
    height: 1,
    width: "100%",
    backgroundColor: "#dcdcdc",
  },
  h8card: {
    fontSize: 15,
    color: "gray",
  },
  h9card: {
    fontSize: 18,
    fontWeight: "500",
  },
});
