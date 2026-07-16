import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, CheckBox } from 'react-native';
import estilo from './estilos';

function TelaAdicionarLivros({ navigation }) {
  const [nome, setNome] = useState('');
  const [autor, setAutor] = useState('');
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState({});
  const [proximoCodigo, setProximoCodigo] = useState(13); // Assume que o último código é 12.
  const categorias = ['Educacional', 'Biografia', 'História', 'Infantil', 'Popular'];

  const selecionarCategoria = (cat) => {
    const novaSelecao = {};
    novaSelecao[cat] = true;
    setCategoriasSelecionadas(novaSelecao);
  };

  const adicionarLivro = () => {
    if (!nome || !autor || Object.keys(categoriasSelecionadas).length === 0) {
      alert('Por favor, preencha todos os campos e selecione uma categoria.');
      return;
    }

    const categoria = Object.keys(categoriasSelecionadas)[0]; // Pega a categoria selecionada.
    const codigoGerado = String(proximoCodigo).padStart(3, '0'); // Código formatado como 001, 002, etc.

    // Atualiza o próximo código
    setProximoCodigo((prev) => prev + 1);

    // Navega para a tela de pesquisa e envia os dados
    navigation.navigate('TelaPesquisa', {
      novoLivro: { nome, autor, categoria, codigo: codigoGerado },
    });

    // Limpa os campos
    setNome('');
    setAutor('');
    setCategoriasSelecionadas({});
  };

  return (
    <View style={estilo.view7}>
      <Text style={{ color: 'white', fontSize: 30 }}>Adicionar Livros</Text>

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

      <Text style={{ color: 'white', fontSize: 18, marginVertical: 10 }}>Categoria:</Text>
      {categorias.map((cat) => (
        <View key={cat} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
          <CheckBox
            value={!!categoriasSelecionadas[cat]}
            onValueChange={() => selecionarCategoria(cat)}
          />
          <Text style={{ color: 'white', fontSize: 16, marginLeft: 8 }}>{cat}</Text>
        </View>
      ))}

      <Pressable onPress={adicionarLivro} style={{ marginTop: 20 }}>
        <Text style={estilo.botao1}>Adicionar Livro</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('tela_funcionario')}>
        <Text style={estilo.botao1}>Voltar</Text>
      </Pressable>
    </View>
  );
}

export default TelaAdicionarLivros;
