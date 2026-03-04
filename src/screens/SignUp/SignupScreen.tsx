import React from 'react';
import { Pressable, Text, View, Image } from 'react-native';

import { styles } from './SignupStyle';
import { PetInput } from '../../components/PetInput/PetInput';
import { PetButton, PetButtonPrimary, PetButtonTextPrimary } from '../../components/PetButton/PetButton';

import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../src/@types/navigation'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PetTitle } from '../../components/PetTitle/PetTitle';

type NavProps = NativeStackNavigationProp<RootStackParamList>;

export function SignUpScreen() {
  const navigation = useNavigation<NavProps>();
  
  return (
    <View style={styles.container}>
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Image 
          source={require('../../../assets/tutor-pet.png')} 
          style={{width: 120, height: 200}}
          resizeMode='cover'
        />
      </View>
      <View>
        <Text style={{justifyContent: 'center', alignItems: 'center', fontSize: 22, marginBottom: 25}}>CADASTRAR TUTOR</Text>
      </View>
      <View style={styles.informations}>
        <View style={styles.viewField}>
          <Text style={styles.label}>Nome completo</Text>
          <PetInput />
        </View>
        <View style={styles.viewField}>
          <Text style={styles.label}>E-mail</Text>
          <PetInput />
        </View>
        <View style={styles.viewField}>
          <Text style={styles.label}>Senha</Text>
          <PetInput />
        </View>
        <View style={styles.viewField}>
          <Text style={styles.label}>Confirmar senha</Text>
          <PetInput />
        </View>
        <PetButton onPress={() => { navigation.navigate("getstarted") } }>
          
            <PetButtonTextPrimary label='Continuar' />
          
        </PetButton>
        <Pressable style={styles.loginArea} onPress={() => { navigation.navigate("login") }}>
          <Text style={{marginBottom: 30}}>Já tem uma conta? Log in</Text>
        </Pressable>
      </View>
    </View>
  );
}