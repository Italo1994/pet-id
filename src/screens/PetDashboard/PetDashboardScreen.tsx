import React from 'react';
import { View } from 'react-native';

import { styles } from './PetDashboardStyle';
import { PetProfile } from '../../components/PetProfile/PetProfile';

export function PetDashboardScreen() {
  return (
    <View style={styles.container}>
        <PetProfile petName='Buddy' petId='123456789123477' />
    </View>
  );
}