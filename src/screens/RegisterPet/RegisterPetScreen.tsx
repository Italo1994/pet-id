import React, { useEffect, useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';

import { styles } from './RegisterPetStyles';
import { PetInput } from '../../components/PetInput/PetInput';
import { PetButton, PetButtonPrimary, PetButtonTextPrimary } from '../../components/PetButton/PetButton';
import { PetSpeciesSelect } from '../../components/PetSelect/PetSelect';
import PetBirthdayPicker from '../../components/PetBirthdayPicker/PetBirthdayPicker';

import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../src/@types/navigation'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavProps = NativeStackNavigationProp<RootStackParamList>;

export function RegisterPetScreen() {
  const navigation = useNavigation<NavProps>();

  const [species, setSpecies] = useState("");
  const [birthday, setBirthday] = useState<Date | null>(null);
  const [microchipId, setMicrochipId] = useState("");

  function generateMicrochipId() {
    return Math.floor(100000000000000 + Math.random() * 900000000000000).toString();
  }

  useEffect(() => {
    setMicrochipId(generateMicrochipId());
  }, []);
    
  return (
    <View style={styles.container}>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
            <Image 
                source={require('../../../assets/logo.png')} 
                style={{width: 120, height: 100}}
                resizeMode='cover'
            />
        </View>
        <View>
            <Text style={{justifyContent: 'center', alignItems: 'center', fontSize: 22, marginBottom: 25}}>CADASTRAR PET</Text>
        </View>
        <View style={styles.informations}>
            <View style={styles.viewField}>
                <Text style={styles.label}>Nome do animal</Text>
                <PetInput />
            </View>
            <View style={styles.viewField}>
                <Text style={styles.label}>Espécie</Text>
                <PetSpeciesSelect value={species} onChange={setSpecies} />
            </View>
            <View style={styles.viewField}>
                <Text style={styles.label}>Raça</Text>
                <PetInput />
            </View>
            <View style={styles.viewField}>
                <Text style={styles.label}>Data de Nascimento</Text>
                <PetBirthdayPicker
                    value={birthday || new Date()}
                    onChange={setBirthday}
                />
            </View>
            <View style={styles.viewField}>
                <Text style={styles.label}>Microchip ID</Text>
                <PetInput editable={false} placeholder={microchipId} />
            </View>
            <PetButton onPress={() => { navigation.navigate("petdashboard") } }>
                <PetButtonTextPrimary label='Registrar' onPress={() => { navigation.navigate("petdashboard") }} />
            </PetButton> 
        </View>
    </View>
  );
}