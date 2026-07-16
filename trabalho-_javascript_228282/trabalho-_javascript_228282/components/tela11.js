import {View, Text, Button, Pressable,Image,ImageBackground, TextInput, Modal} from 'react-native'
import estilo from './estilos'
import React, { useState } from 'react';

function Tela1 ({navigation}){
  state ={
    visivel: false,
  }
  
  return(
    <View style = {estilo.view3}>

    <Text style = {{color:"white", fontSize:30}}> Livros Emprestados </Text>


 

    </View>    
  )
}
export default Tela1