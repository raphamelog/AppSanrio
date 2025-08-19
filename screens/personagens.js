import { useFocusEffect } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, FlatList} from 'react-native';

export default function App() {
    return (
        <View style ={style.container}>
            
                <Text style={style.titulo}>Personagens Sanrio</Text>
            
    <FlatList
        data={PersonagensSanrio}
        renderItem={({item})=>
            <View>
            <Text style={style.personagem}>{item.personagem}</Text>
            <Text style={style.ano}>Ano: {item.ano}</Text>
            <Image style={style.img} source={item.img}/>
            </View>
        }
    />
    
        <StatusBar style="auto"/>  
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: '#fff384ff',
        alignItems: 'center',
        justifyContent: 'center',
    },

    titulo:{
        fontSize: 30,
        
    },

    personagem: {
         fontSize: 30,
    },

    ano: {
         fontSize: 30,
    },

    img: {
        width: 300,
        height: 300,
        resizeMode: 'contain',
    },
})

const PersonagensSanrio = [
    {
        uid: 1,
        personagem: 'Hello kitty', 
        ano: '1974', 
        img:require('../assets/hellokitty.png')
    },
    {
        uid: 2,
        personagem: 'My Melody', 
        ano: '1975', 
        img:require('../assets/mymelody.png')
    },
    {
        uid: 3,
        personagem: 'Kuromi', 
        ano: '2005', 
        img:require('../assets/Kuromi.webp')
    },
    {
        uid: 4,
        personagem: 'Cinnamonroll', 
        ano: '2001', 
        img:require('../assets/cinnamoroll.png')
    },
    {
        uid: 5,
        personagem: 'Pompompurin', 
        ano: '1996', 
        img:require('../assets/Pompompurin.png')
    },


]









