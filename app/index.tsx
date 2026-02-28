import React from "react";
import {View, Text, Image, ScrollView, StyleSheet, TouchableOpacity,} from "react-native";
import SearchBar from "../components/SearchBar";
import { useRouter } from "expo-router";

const Home = () => {

  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.card}>

        <Image
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfs8JVd3XMnP5rA7aYxjeqX18g91iLQDa2ig&s"
          }}
          style={styles.image}
        />

        <Text style={styles.title}>Home Screen</Text>

        <SearchBar />

        <TouchableOpacity
          style={styles.ordersBtn}
          onPress={() => router.push("/orders")}
        >
          <Text style={styles.btnText}>GO TO ORDERS</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#f2f2f2",
    padding: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    elevation: 5,
  },

  image: {
    width: 140,
    height: 140,
    alignSelf: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 15,
    fontWeight: "bold",
  },

  ordersBtn: {
    backgroundColor: "#f88484",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  btnText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

});