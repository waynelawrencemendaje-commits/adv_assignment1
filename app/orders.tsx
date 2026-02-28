import React, { useState } from "react";
import {View, Text, Image, FlatList, StyleSheet, ScrollView, TextInput, TouchableOpacity, Modal, Alert, KeyboardAvoidingView,} from "react-native";
import SearchBar from "../components/SearchBar";

const Orders = () => {

  const [order, setOrder] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const cakes = [
    { id: "1", name: "Chocolate Cake" },
    { id: "2", name: "Strawberry Cake" },
    { id: "3", name: "Vanilla Cake" },
    { id: "4", name: "Red Velvet Cake" },
  ];

  const closeModal = () => {
    setModalVisible(false);
    Alert.alert("Modal Closed", "Your modal has been closed");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <KeyboardAvoidingView style={styles.card}>

        <Text style={styles.title}>Order Your Cake</Text>

        <SearchBar />

        <Text style={styles.subtitle}>Available Cakes</Text>

        <FlatList
          data={cakes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <Text style={styles.itemText}>{item.name}</Text>
            </View>
          )}
        />

        <TouchableOpacity
          style={styles.modalBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.btnText}>SHOW MODAL</Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>

      <Modal transparent visible={modalVisible} animationType="fade">

        <View style={styles.modalOverlay}>

          <View style={styles.modalBox}>

            <Text>This is a modal</Text>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={closeModal}
            >
              <Text style={styles.btnText}>CLOSE MODAL</Text>
            </TouchableOpacity>

          </View>

        </View>

      </Modal>

    </ScrollView>
  );
};

export default Orders;

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: "#f2f2f2",
    padding: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 20,
    elevation: 5,
  },

  image: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    marginVertical: 10,
    fontWeight: "bold",
  },

  listItem: {
    backgroundColor: "#ffe4e1",
    padding: 12,
    borderRadius: 10,
    marginVertical: 5,
  },

  itemText: {
    fontSize: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
  },

  modalBtn: {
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

  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalBox: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: 250,
    alignItems: "center",
  },

  closeBtn: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 10,
    width: "100%",
    marginTop: 10,
  },

});