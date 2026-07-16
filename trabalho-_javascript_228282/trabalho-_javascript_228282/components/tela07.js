import { View, Text, Pressable, FlatList } from 'react-native';
import estilo from './estilos';

function Tela1({ route, navigation }) {
  
  const livros = route.params?.livros || [];

  return (
    <View style={estilo.view7}>
      <Text style={estilo.texto}>Solicitação::</Text>
      {livros.length > 0 ? (
        <FlatList data={livros}keyExtractor={(item) => item}renderItem={({ item }) => <Text style={estilo.texto}>{item}</Text>}/>
      ) : (
        <Text style={estilo.texto}>Nenhum livro selecionado.</Text>
      )}

      <Pressable onPress={() => navigation.navigate("usuario_leitor")}>
        <Text style={estilo.botao1}>Voltar</Text>
      </Pressable>
    </View>
  );
}

export default Tela1;
