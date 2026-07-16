import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import estilo from './estilos';

function TelaSolicitar({ navigation }) {
  const [nome, setNome] = useState('');
  const [autor, setAutor] = useState('');

  return (
    <View style={estilo.view6}>
      <Text style={{ color: 'white', fontSize: 30 }}>Solicitar</Text>

      <TextInput
        style={estilo.txtInp}
        placeholder="Nome do Livro"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={estilo.txtInp}
        placeholder="Autor"
        value={autor}
        onChangeText={setAutor}
      />

      <Pressable
        onPress={() =>
          navigation.navigate('LivrosSolicitados', { nomeLivro: nome, autorLivro: autor })
        }
      >
        <Text style={estilo.botao1}>Solicitar Livro</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('usuario_leitor')}>
        <Text style={estilo.botao1}>Voltar</Text>
      </Pressable>
    </View>
  );
}

export default TelaSolicitar;
