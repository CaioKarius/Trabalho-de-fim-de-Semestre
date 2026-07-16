import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Pressable, TextInput, Modal, CheckBox } from 'react-native';
import estilo from './estilos';


function TelaPesquisa({ navigation,route }) {
  const [visivel, setVisivel] = useState(false);
  const [categoria, setCategoria] = useState('');
  const [codigo, setCodigo] = useState('');
  const [nome, setNome] = useState('');
  const [autor, setAutor] = useState('');
  const [livrosFiltrados, setLivrosFiltrados] = useState([]);
  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState({});
  const [livrosSelecionados, setLivrosSelecionados] = useState([]);


  const livros = [
    ['Homem Mais Rico da Babilônia', 'George', 'Popular', '001'],
    ['Crepúsculo', 'Stephenie', 'Popular', '002'],
    ['Pai Rico Pai Pobre', 'Robert', 'Popular', '003'],
    ['Crônicas de Nárnia', 'Lewis', 'Infantil', '004'],
    ['Contos Irmãos Grimm', 'Irmãos Grimm', 'Infantil', '005'],
    ['História do Cristianismo', 'Paulo', 'História', '006'],
    ['História de Santos', 'Augusto', 'História', '007'],
    ['Império Asteca', 'Arlindo', 'História', '008'],
    ['Santos Dumont', 'Santos', 'Biografia', '009'],
    ['Mahatma Gandhi', 'Gandhi', 'Biografia', '010'],
    ['Matemática Elementar', 'Gelson ', 'Educacional', '011'],
    ['Português Intermediário', 'Pier', 'Educacional', '012'],
  ];
  useEffect(() => {
    if (route.params?.novoLivro) {
      const novoLivro = route.params.novoLivro;
      setLivros((prevLivros) => [...prevLivros, [novoLivro.nome, novoLivro.autor, novoLivro.categoria, novoLivro.codigo]]);
    }
  }, [route.params?.novoLivro]);

  const categorias = ['Educacional', 'Biografia', 'História', 'Infantil', 'Popular'];

  const realizarPesquisa = () => {
    const resultados = livros.filter(
      ([nomeLivro, autorLivro, categoriaLivro, codigoLivro]) =>
        (nome === '' || nomeLivro.toLowerCase().includes(nome.toLowerCase())) &&
        (autor === '' || autorLivro.toLowerCase().includes(autor.toLowerCase())) &&
        (codigo === '' || codigoLivro === codigo) &&
        (categoria === '' || categoriaLivro === categoria)
    );
    console.log('Resultados da Pesquisa:', resultados);
    setLivrosFiltrados(resultados);
    setVisivel(true);
  };

  const selecionarCategoria = (cat) => {
    const novaSelecao = {};
    novaSelecao[cat] = true;
    setCategoriasSelecionadas(novaSelecao);
    setCategoria(cat);
  };

  return (
    <View style={estilo.view6}>
      
      <Modal visible={visivel} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', padding: 20 }}>
          <Text style={{ color: 'white', fontSize: 24, marginBottom: 20 }}>Resultados:</Text>
          <FlatList data={livrosFiltrados} keyExtractor={(item) => item[3]} renderItem={({ item }) => (
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                <CheckBox value={livrosSelecionados.includes(item[3])} onValueChange={(isSelected) =>
                {setLivrosSelecionados((prev) => isSelected ? [...prev, item[3]] : prev.filter((id) => id !== item[3]));}}/>
                <Text style={{ color: 'white', marginLeft: 10 }}>
                  {`Nome: ${item[0]}, Autor: ${item[1]}`}
                </Text>
              </View>
            )}
          />
          <Pressable onPress={() => {console.log('Livros Selecionados:', livrosSelecionados);setVisivel(false);
          navigation.navigate('TelaFila', { livros: livrosSelecionados });}}>
            <Text style={estilo.botao1}>Adicionar</Text>
          </Pressable>

          <Pressable onPress={() => setVisivel(false)} style={{ marginTop: 20 }}>
            <Text style={estilo.botao1}>Fechar</Text>
          </Pressable>
        </View>
      </Modal>

 
      <Text style={{ color: 'white', fontSize: 30 }}>Pesquisa</Text>

      <TextInput style={estilo.txtInp} placeholder="Nome do Livro" value={nome} onChangeText={setNome}/>

      <TextInput
        style={estilo.txtInp}
        placeholder="Autor"
        value={autor}
        onChangeText={setAutor}
      />

      <TextInput
        style={estilo.txtInp}
        placeholder="Código"
        value={codigo}
        onChangeText={setCodigo}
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

  
      <Pressable onPress={realizarPesquisa} style={{ marginTop: 20 }}>
        <Text style={estilo.botao1}>Pesquisar</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('tela_leitor')}>
        <Text style={estilo.botao1}>Voltar</Text>
      </Pressable>
    </View>
  );
}

export default TelaPesquisa;
