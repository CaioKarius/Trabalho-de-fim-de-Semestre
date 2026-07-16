import {View, Text, Pressable} from 'react-native'
import estilo from './estilos'

function Tela1 ({navigation}){
  state ={
    visivel: false,
  }
  
  return(
    <View style = {estilo.view3}>

    <Text style = {{color:"white", fontSize:30}}> TELA USUÁRIO </Text>


    <View style = {{ alignSelf: 'flex-start', height: "80%"}}>

    <Pressable onPress = {() => navigation.navigate("pesq_lei")}>
        <Text style = {estilo.botao3}> Pesquisa </Text>
    </Pressable>

    <Pressable onPress = {onPress =() => navigation.navigate("usuario_leitor")}>
        <Text style = {estilo.botao3}> Usuário </Text>
    </Pressable>
    <Pressable onPress = {onPress =() => navigation.navigate("agendamento")}>
        <Text style = {estilo.botao3}> Agendados </Text>
    </Pressable>

    <Pressable onPress = {onPress =() => navigation.navigate("login")}>
        <Text style = {estilo.botao3}> Sair </Text>
    </Pressable>
    
    </View>  

    <View style = {{backgroundColor: '#ffffff'}}>

    </View> 

    </View>    
  )
}
export default Tela1