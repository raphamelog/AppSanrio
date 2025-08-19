import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, FlatList} from 'react-native';

export default function mymelody() {
  return (
<View style={styles.container}>
      <Text>hellokitty</Text>

<Image 
  source={require('../assets/hellokitty.png')} style={styles.imagem}
   />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',

  },
  imagem: {
    width: 300,
    height: 300,
    resizeMode: 'contain',



  }
  
});
