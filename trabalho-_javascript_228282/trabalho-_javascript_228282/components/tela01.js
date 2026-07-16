import { View, Text, Pressable, Switch, TextInput, Modal } from 'react-native';
import estilo from './estilos';
import { useState } from 'react';

function Tela1({ navigation }) {
  const [visivel, setVisivel] = useState(false);
  const [isFuncionario, setIsFuncionario] = useState(false);
  const [codigo, setCodigo] = useState("");
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");


  const [users, setUsers] = useState([
    { tipo: 'Funcionario', nome: 'Caio', senha: '123456', codigo: '987654' },
    { tipo: 'Leitor', nome: 'Joao', senha: 'abc1r1', codigo: null },
  ]);

  const login = () => {

    const tipo = isFuncionario ? 'Funcionario' : 'Leitor';
    const user = users.find(
      u =>
        u.tipo === tipo &&
        u.nome === usuario &&
        u.senha === senha &&
        (isFuncionario ? u.codigo === codigo : true)
    );

    if (user) {
      alert('Login bem-sucedido!');
      navigation.navigate(isFuncionario ? 'tela_funcionario' : 'tela_leitor');
    } else {
      alert('Erro', 'Usuário ou senha inválidos!');
    }
  };

  const registroFeito = () => {
    
    const novoUsuario = {
      tipo: isFuncionario ? 'Funcionario' : 'Leitor',
      nome: usuario,
      senha,
      codigo: isFuncionario ? codigo : null,
    };

    setUsers([...users, novoUsuario]);
    setVisivel(false);
    alert('Registro realizado com sucesso!');
    setUsuario('');
    setSenha('');
    setCodigo('');
  };

  return (
    <View style={estilo.view1}>
     
      <Modal visible={visivel} animationType="slide" onRequestClose={() => setVisivel(false)}>
        <View style={estilo.view2}>
          <Text style={estilo.texto}>Área de Cadastro</Text>

          <TextInput
            style={estilo.txtInp}
            placeholder="E-Mail"
            value={usuario}
            onChangeText={setUsuario}
          />
          <TextInput
            style={estilo.txtInp}
            placeholder="Senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />
          {isFuncionario && (
            <TextInput
              style={estilo.txtInp}
              placeholder="Código"
              value={codigo}
              onChangeText={setCodigo}
            />
          )}

          <Pressable onPress={registroFeito}>
            <Text style={estilo.botao2}>Cadastrar</Text>
          </Pressable>

          <Pressable onPress={() => setVisivel(false)}>
            <Text style={estilo.botao2}>Voltar</Text>
          </Pressable>
        </View>
      </Modal>

  
      <Text style={estilo.texto}>BIBLIOTECA MUNICIPAL DE SANTOS</Text>

      <TextInput
        style={estilo.txtInp}
        placeholder="E-Mail"
        value={usuario}
        onChangeText={setUsuario}
      />
      <TextInput
        style={estilo.txtInp}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />
      {isFuncionario && (
        <TextInput
          style={estilo.txtInp}
          placeholder="Código"
          secureTextEntry
          value={codigo}
          onChangeText={setCodigo}
        />
      )}

      <View style={estilo.view4}>
        <Switch value={!isFuncionario} onValueChange={() => setIsFuncionario(false)}/>
        <Text style={estilo.texto}>Leitor</Text>

        <Switch value={isFuncionario} onValueChange={() => setIsFuncionario(true)}/>
        <Text style={estilo.texto}>Funcionário</Text>
        
      </View>

      <Pressable onPress={() => setVisivel(true)}>
        <Text style={estilo.botao1}>Cadastrar</Text>
      </Pressable>

      <Pressable onPress={login}>
        <Text style={estilo.botao1}>Logar</Text>
      </Pressable>
    </View>
  );
}

export default Tela1;
