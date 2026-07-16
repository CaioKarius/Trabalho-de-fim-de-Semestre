import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import estilo from './estilos';

function Tela2({ route, navigation }) {
  const livros = route.params?.livros || [];

  return (
    <View style={estilo.view7}>
      <Text style={estilo.texto}>Livros Requisitados:</Text>
      <FlatList
        data={livros}
        keyExtractor={(item) => item}
        renderItem={({ item }) => <Text style={estilo.texto}>Código: {item}</Text>}
      />
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={estilo.botao1}>Voltar</Text>
      </Pressable>
    </View>
  );
}

export default Tela2;
