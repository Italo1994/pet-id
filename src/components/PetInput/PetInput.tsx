import React from "react";
import { TextInput } from "react-native";

import { styles } from './PetInputStyle';

interface PetInputInterface {
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    secureTextEntry?: boolean;
    type?: string;
    editable?: boolean;
}

export function PetInput({...props}: PetInputInterface) {

    if(props.type === "email") {
        return <TextInput style={styles.input} placeholder={props.placeholder} editable={props.editable}></TextInput>
    } else if(props.type === "password") {
        return <TextInput style={styles.input} placeholder={props.placeholder} value={props.value} onChangeText={props.onChangeText} secureTextEntry={props.secureTextEntry} editable={props.editable}></TextInput>
    } else {
        return <TextInput style={styles.input} placeholder={props.placeholder} editable={props.editable}></TextInput>
    }
}