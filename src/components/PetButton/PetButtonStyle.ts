import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    button: {
        width: 350,
        height: 50,
        borderRadius: 5,
        borderWidth: 0.5,
        color: '#000'
    },
    primary: {
        backgroundColor: '#2563eb',
        color: '#fff',
        borderRadius: 5
    },
    secondary: {
        color: '#000',
        fontWeight: 'normal'
    },
    buttonText: {
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        fontSize: 22,
        textAlign: 'center',
        color: '#fff',
        paddingVertical: 7
    }
})