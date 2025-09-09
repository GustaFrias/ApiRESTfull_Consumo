import React, {useState, useEffect} from 'react';
import { Text, View, Flatlist } from 'react-native';
import estilo from './components/estiloApp';

const request = async (callback) => {
    const response = await fetch ('https://swapi.dev/api/people/');
    const parsed = await response.json();
    callback(parsed.results);
}


export default function App() {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    request(setRegistros);
  },[])
  
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.superior}>
          StarWas
        </Text>
      </View>

      <Flatlist
      data={registros}
      keyExtractor={(item) => item.name.toString()}
      renderItem={({item}) =>
    <Text style={estilo.item}>
        <Text> Nome: {item.name}{'\n'}</Text>
        <Text> Nome: {item.mass}{'\n'}</Text>
        </Text>
        }/>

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
