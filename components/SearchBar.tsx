import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";

const SearchBar = () => {
  const [search, setSearch] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
  },
});