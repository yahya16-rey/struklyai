import { View, StyleSheet } from "react-native";
import { Link, Stack } from "expo-router";

export default function NotFoundScreen() {
  return (
      <>
	  <Stack.Screen options={{ title: "Oops! Not Found" }} />
          <View style={styles.container}>
            <Link href="/" style={styles.button}>
              Go to Home Screen!
            </Link>
          </View>
      </>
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
