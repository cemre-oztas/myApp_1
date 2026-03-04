import { Text, View, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [message, setMessage] = useState("Merhaba Cemre");

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>

      <Button
        title="Button"
        onPress={() => setMessage("Expo çalışıyor! ")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    marginBottom: 20,
  },
});