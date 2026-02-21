import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  PermissionsAndroid, 
  Platform
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import Card from './components/Card';
import { getStores } from './services/store_services';
import StoreExtra from './interfaces/StoreExtra';

function App() {

  const [stores,setStores]=useState<StoreExtra[]>([]);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  async function requestLocationPermission() {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Permiso de ubicación",
            message: "Necesitamos tu ubicación para calcular la distancia a las tiendas",
            buttonPositive: "Aceptar",
            buttonNegative: "Cancelar",
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          fetchUserLocation();
        } else {
          console.log("Permiso denegado");
        }
      } 
    } catch (err) {
      console.warn(err);
    }
  }

  function fetchUserLocation() {
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchStores(latitude, longitude);
      },
      (error) => {
        console.log("Error obteniendo ubicación:", error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  }

  async function fetchStores(latitude: number, longitude: number) {
    try{
      const response=await getStores(latitude,longitude);
      setStores(response);
    }catch(e){
      console.log("Error",e)
    }
  }

  return (
      <View>
        <View style={styles.box}>
          <Text style={styles.text}>
            Tiendas 
          </Text>
        </View>
        <View style={styles.boxScroll}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {stores.map((store)=>(
              <Card
                key={store.id}
                image={store.bannerUrl}
                name={store.name}
                distance={store.distanceInKm}
                openingTime={store.openTime}
                departureTime={store.closeTime}
              >
              </Card>
            ))}
          </ScrollView>
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#02A9AB',
    padding: 20,
  },
  text: {
    textAlign:'center',
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  boxScroll:{
    marginTop:10,
    width:'90%',
    backgroundColor:'#F8F8F8',
    alignSelf:'center',
  },
});

export default App;
