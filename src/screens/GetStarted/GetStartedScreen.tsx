import React from 'react';
import { View, Text, Image } from 'react-native';

import { styles } from './GetStartedStyle';
import { PetTitle } from '../../components/PetTitle/PetTitle';
import { PetButton, PetButtonPrimary, PetButtonTextPrimary } from '../../components/PetButton/PetButton';

import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../@types/navigation'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavProps = NativeStackNavigationProp<RootStackParamList>;

export function GetStartedScreen() {
  const navigation = useNavigation<NavProps>();
  
  return (
    <View style={styles.container}>
        <PetTitle label="Começar" />
        <Text style={{fontSize: 24}}>Bem vindo ao PetID</Text>
        <Text style={{fontSize: 18}}>Vamos adicionar o seu primeiro pet</Text>

        <Image 
            source={require('../../../assets/logo.png')} 
            style={{width: 220, height: 120}}
            resizeMode='cover'
        />

        <PetButton onPress={() => { navigation.navigate("registerpet") } }>
          <PetButtonTextPrimary label='Avançar'  />
        </PetButton>
    </View>
  );
}