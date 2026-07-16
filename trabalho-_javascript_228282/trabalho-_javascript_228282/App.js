import { Text, SafeAreaView, StyleSheet } from 'react-native';
import {NavigationContainer} from '@react-navigation/native'
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import Tela01 from './components/tela01'
import Tela02 from './components/tela02'
import Tela03 from './components/tela03'
import Tela04 from './components/tela04'
import Tela05 from './components/tela05'
import Tela06 from './components/tela06'
import Tela07 from './components/tela07'
import Tela08 from './components/tela08'
import Tela09 from './components/tela09'
import Tela10 from './components/tela10'
import Tela11 from './components/tela11'
import Tela12 from './components/tela12'
import Tela13 from './components/tela13'


const Stack = createNativeStackNavigator()

export default function App(){
  const tela = <NavigationContainer initialRouteName = "login">

    <Stack.Navigator initialRouteName = "login"
    screenOptions = {{headerShown: false}}>
    
    <Stack.Screen name = "login" component = {Tela01}/>
    <Stack.Screen name = "tela_leitor" component = {Tela02}/>
    <Stack.Screen name = "tela_funcionario" component = {Tela03}/>
    <Stack.Screen name = "pesq_lei" component = {Tela04}/>
    <Stack.Screen name = "agendamento" component = {Tela05}/>
    <Stack.Screen name = "usuario_leitor" component = {Tela06}/>

    <Stack.Screen name = "emprestimo" component = {Tela07}/>
    <Stack.Screen name = "fila" component = {Tela08}/>
    <Stack.Screen name = "solicitar" component = {Tela09}/>
    
    <Stack.Screen name = "usuario_fun" component = {Tela10}/>
    <Stack.Screen name = "livros_empr" component = {Tela11}/>
    <Stack.Screen name = "solicitacao" component = {Tela12}/>
    <Stack.Screen name = "add_livros" component = {Tela13}/>


  </Stack.Navigator>

  </NavigationContainer>

  return(tela);
}
