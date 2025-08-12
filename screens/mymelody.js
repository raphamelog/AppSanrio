import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button} from 'react-native';

export default function mymelody() {
  return (
<View style={styles.container}>
      <Text>my melody</Text>

<Image 
  source={require('../assets/mymelody.png')} style={styles.imagem}
   />
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffd9e5ff',
    alignItems: 'center',
    justifyContent: 'center',

  },
    imagem: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  }
  
});
