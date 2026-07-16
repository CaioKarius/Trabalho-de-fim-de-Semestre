import {View, Text, Pressable,l} from 'react-native'
import estilo from './estilos'

function Tela1 ({navigation}){
  state ={
    visivel: false,
  }
  
  return(
    <View style = {estilo.view1}>

    <Text style = {{color:"white", fontSize:30}}> TELA USUÁRIO </Text>


    <View style = {{ alignSelf: 'flex-start', height: "80%"}}>

    <Pressable onPress = {() => navigation.navigate("emprestimo")}>
        <Text style = {estilo.botao3}> Emprestimos </Text>
    </Pressable>

    <Pressable onPress = {onPress =() => navigation.navigate("fila")}>
        <Text style = {estilo.botao3}> Fila </Text>
    </Pressable>

    <Pressable onPress = {onPress =() => navigation.navigate("solicitar")}>
        <Text style = {estilo.botao3}> Solicitar </Text>
    </Pressable>
    
    <Pressable onPress = {onPress =() => navigation.navigate("tela_leitor")}>
        <Text style = {estilo.botao3}> Voltar </Text>
    </Pressable>

    </View>  

    <View style = {{backgroundColor: '#ffffff'}}>

    </View> 

    </View>    
  )
}
export default Tela1