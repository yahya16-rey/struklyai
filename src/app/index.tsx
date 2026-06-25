import { Link } from "expo-router"; 
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello, Sistem aplikasi keuangan for umkm</Text>
      <Link href="/about" style={styles.button}>
        Go To About Screen
      </Link>
    </View>
  );
}

const styles =  StyleSheet.create({ container: {
  flex: 1,
  backgroundColor: '#25292e',
  alignItems: 'center',
  justifyContent: 'center',
},
text: {
  color: '#fff',
},
button: {
  marginTop: 20,
  padding: 10,
  backgroundColor: '#007AFF',
  borderRadius: 5,
  color: '#fff',
},
});
