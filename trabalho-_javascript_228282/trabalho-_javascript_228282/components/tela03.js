import {View, Text, Pressable} from 'react-native'
import estilo from './estilos'

function Tela1 ({navigation}){
  state ={
    visivel: false,
  }
  
  return(
    <View style = {estilo.view5}>

    <Text style = {{color:"white", fontSize:30}}> TELA FUNCIONÁRIO </Text>


    <Pressable onPress = {onPress =() => navigation.navigate("usuario_fun")}>
        <Text style = {estilo.botao3}> Usuário </Text>
    </Pressable>

    <Pressable onPress = {onPress =() => navigation.navigate("add_livros")}>
        <Text style = {estilo.botao3}> Adicionar </Text>
    </Pressable>

    <Pressable onPress = {onPress =() => navigation.navigate("login")}>
        <Text style = {estilo.botao3}> Sair </Text>
    </Pressable>
    
    </View>    
  )
}
export default Tela1