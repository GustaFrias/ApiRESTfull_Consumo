// App.js
import React, { useState, useEffect } from 'react';
import { Text, View, FlatList, ActivityIndicator } from 'react-native';
import estilo from './components/estiloApp';

export default function App() {
  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function buscar() {
      try {
        setErro('');
        setCarregando(true);
        const url = 'https://dropmail.me/api/graphql/web-test-20250910MgN2H?query=query%20%7Bdomains%20%7Bid%2C%20name%2C%20introducedAt%2C%20availableVia%7D%7D';
        const resp = await fetch(url);
        const json = await resp.json();
        setRegistros(json?.data?.domains || []);
      } catch (e) {
        setErro('Não foi possível carregar os dados :(');
      } finally {
        setCarregando(false);
      }
    }
    buscar();
  }, []);

  const renderItem = ({ item }) => (
    <View style={estilo.item}>
      <Text style={estilo.nome}>Nome: {item.name}</Text>
      <Text>Introduzido em: {item.introducedAt}</Text>
      <Text>Disponível via: {Array.isArray(item.availableVia) ? item.availableVia.join(', ') : '-'}</Text>
    </View>
  );

  return (
    <View style={estilo.container}>
      <Text style={estilo.superior}>Domínios temporários</Text>

      {carregando && (
        <View style={estilo.centro}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={estilo.muted}>Carregando...</Text>
        </View>
      )}

      {!!erro && !carregando && (
        <View style={estilo.centro}>
          <Text style={estilo.erro}>{erro}</Text>
        </View>
      )}

      {!carregando && !erro && (
        <FlatList
          data={registros}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 16 }}
        />
      )}
    </View>
  );
}
