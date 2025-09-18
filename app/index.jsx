import { View, Text, StyleSheet } from "react-native";
import React from "react";

const index = () => {
  return (
    <View>
      <Text style={styles.container}>index</Text>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({  
  container: {
    backgroundColor: "red",
  },
});
