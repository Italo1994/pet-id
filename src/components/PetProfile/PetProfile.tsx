import React from 'react';
import { View, Image, Text } from 'react-native';

import { styles } from './PetProfileStyle';

interface PetProfileProps {
    petName: string;
    petId: string;
}

export function PetProfile({...props}: PetProfileProps) {
  return (
    <View style={styles.container}>
        <Image 
            source={require('../../../assets/logo.png')} 
            style={{width: 120, height: 100}}
            resizeMode='cover'
        />
        <View style={styles.informations}>
            <Text>{props.petName}</Text>
            <Text>{props.petId}</Text>
        </View>
    </View>
  );
}