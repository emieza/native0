import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import BookList from './components/BookList'

export default function App() {
  return (
    <View style={styles.container}>
      <h2>El meu primer React Native</h2>
      <Text>Comencem!</Text>
      <BookList />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
