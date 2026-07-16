import { View, Text, Pressable, FlatList } from 'react-native';
import estilo from './estilos';

function TelaFila({ route, navigation }) {
  const livros = route.params?.livros || []; // Recebe os livros selecionados

  return (
    <View style={estilo.view7}>
      <Text style={estilo.texto}>Fila de Espera:</Text>
      {livros.length > 0 ? (
        <FlatList
          data={livros}
          keyExtractor={(item) => item}
          renderItem={({ item }) => <Text style={estilo.texto}>{item}</Text>}
        />
      ) : (
        <Text style={estilo.texto}>Nenhum livro selecionado.</Text>
      )}

      <Pressable onPress={() => navigation.navigate('usuario_leitor')}>
        <Text style={estilo.botao1}>Voltar</Text>
      </Pressable>
    </View>
  );
}

export default TelaFila;
