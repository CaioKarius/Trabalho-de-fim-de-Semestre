import {View, Text, Pressable,l} from 'react-native'
import estilo from './estilos'
import React, { useState } from 'react';

function Tela1 ({navigation}){
  state ={
    visivel: false,
  }
  
  return(
    <View style = {estilo.view3}>

    <Text style = {{color:"white", fontSize:30}}> TELA USUÁRIO </Text>


    <View style = {{ alignSelf: 'flex-start', height: "80%"}}>

    <Pressable onPress = {() => navigation.navigate("solicitacao")}>
        <Text style = {estilo.botao3}> Solicitações </Text>
    </Pressable>

    <Pressable onPress = {onPress =() => navigation.navigate("agendamento")}>
        <Text style = {estilo.botao3}> Agendar </Text>
    </Pressable>

    <Pressable onPress = {onPress =() => navigation.navigate("tela_funcionario")}>
        <Text style = {estilo.botao3}> Sair </Text>
    </Pressable>
    
    </View>  

    <View style = {{backgroundColor: '#ffffff'}}>

    </View> 

    </View>    
  )
}
export default Tela1