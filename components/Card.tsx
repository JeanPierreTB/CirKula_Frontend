import {
  StyleSheet,
  Text,
  View,
  Image,
} from 'react-native';

import Icon from 'react-native-vector-icons/FontAwesome';
import CardProps from '../interfaces/CardProps';

function Card({image,name,distance,openingTime,departureTime}:CardProps){
    return (
        <View style={styles.card}>
            <View style={styles.containerImage}>
                <Image source={{uri:image}} style={styles.img} />
            </View>
            <View>
                <View style={styles.firstColumn}>
                    <Text>{name}</Text>
                    <View style={styles.containerTextIcon}>
                        <Icon name="map-marker" size={20} color="#C4C4C4" />
                        <Text style={styles.text}>{distance}km</Text>
                    </View>
                </View>
                <View style={styles.secondColumn}>
                    <Icon name="clock-o" size={20} color="#C4C4C4" />
                    <Text style={styles.text}>{openingTime} / {departureTime}</Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card:{
        marginBottom:15,
        borderRadius:5,
        padding:10,
        backgroundColor:'#fff',
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 7 }, 
        shadowOpacity: 0.15, 
        shadowRadius: 5, 
        elevation: 2,
    },
    containerImage:{
        height:100,
    },
    img:{
        width:'100%',
        height:'100%',
    },
    firstColumn:{
        marginTop:10,
        flex:1,
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
    },
    secondColumn:{
        flex:1,
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'flex-end',
        gap:5,
    },
    containerTextIcon:{
        flexDirection:'row',
        alignItems:'center',
        gap:5
    },
    text:{
        color:'#C4C4C4'
    },
})

export default Card;

