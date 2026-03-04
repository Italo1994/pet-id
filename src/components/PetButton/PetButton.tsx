import React, { Children, ReactNode } from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';

interface PetButtonInterface {
    label?: string;
    children?: ReactNode;
    onPress?: () => void;
}

import { styles } from './PetButtonStyle';

export function PetButton({...props}: PetButtonInterface) {
  return (
    <Pressable style={styles.button} onPress={props.onPress}>
        {props.children}
    </Pressable>
  );
}

export function PetButtonPrimary({...props}: PetButtonInterface) {
    return (
        <Pressable style={styles.primary}>
            {props.children}
        </Pressable>
    )
}

export function PetButtonTextPrimary({label, onPress}: PetButtonInterface) {
    return (
        <Text style={[styles.buttonText, styles.primary]}>{label}</Text>
    )
}

export function PetButtonTextSecondary({label, onPress}: PetButtonInterface) {
    return (
        <Text style={[styles.buttonText, styles.secondary]}>{label}</Text>
    )
}