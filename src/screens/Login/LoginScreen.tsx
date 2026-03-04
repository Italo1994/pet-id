import React, { useState } from 'react';

import { styles } from './LoginStyle';
import { Text, View, Pressable, Image } from 'react-native';
import { PetTitle } from '../../components/PetTitle/PetTitle';
import { PetInput } from '../../components/PetInput/PetInput';
import { PetButton, PetButtonPrimary, PetButtonTextPrimary, PetButtonTextSecondary } from '../../components/PetButton/PetButton';

import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../src/@types/navigation'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavProps = NativeStackNavigationProp<RootStackParamList>;


export function LoginScreen() {
    const navigation = useNavigation<NavProps>();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <View style={styles.container}>
            <View style={styles.formArea}>
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                    <Image 
                        source={require('../../../assets/logo.png')} 
                        style={{width: 220, height: 120}}
                        resizeMode='cover'
                    />
                    <PetTitle label='PetID' />
                </View>
                <View style={styles.informations}>
                    <PetInput 
                        placeholder='E-mail' 
                        value={email}
                        onChangeText={setEmail}
                        type="email"
                    />
                    <PetInput 
                        placeholder='Senha'
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={true}
                        type="password"
                    />
                    <Pressable onPress={()=> {}}>
                        <Text style={{ color: "#4F46E5", textAlign: 'right' }}>Esqueceu a senha?</Text>
                    </Pressable>
                    <View style={{rowGap: 10, marginTop: 10}}>
                        <PetButton>
                            <PetButtonPrimary>
                                <PetButtonTextPrimary label='Entrar' />
                            </PetButtonPrimary>
                        </PetButton>
                        <PetButton onPress={() => { navigation.navigate("signup") } }>
                            <PetButtonTextSecondary label='Inscrever-se' />
                        </PetButton>
                    </View>
                </View>
            </View>
        </View>
    )
}