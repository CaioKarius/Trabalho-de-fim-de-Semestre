import React from 'react';
import { View, Text, Pressable } from 'react-native';
import estilo from './estilos';

function TelaLivrosSolicitados({ route,navigation }) {

  const { nomeLivro, autorLivro } = route.params || {};

  return (
    <View style={estilo.view3}>
      <Text style={{ color: 'white', fontSize: 30 }}>Livros Solicitados</Text>

      {nomeLivro && autorLivro ? (
        <View>
          <Text style={{ color: 'white', fontSize: 20 }}>{`Livro: ${nomeLivro}`}</Text>
          <Text style={{ color: 'white', fontSize: 20 }}>{`Autor: ${autorLivro}`}</Text>
        </View>
      ) : (
        <Text style={{ color: 'white', fontSize: 20 }}>Nenhum livro solicitado ainda.</Text>
      )}

      <Pressable onPress = {onPress =() => navigation.navigate("usuario_fun")}>
        <Text style = {estilo.botao3}> Sair </Text>
    </Pressable>
    </View>
  );
}

export default TelaLivrosSolicitados;
