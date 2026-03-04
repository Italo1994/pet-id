import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 5,
        rowGap: 10,
        
    },
    viewField: {
        width: '100%',
        paddingVertical: 0,
        rowGap: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    informations: {
        rowGap: 20,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontWeight: 'bold',
        alignSelf: 'flex-start',
        paddingLeft: 30
    },
    loginArea: {
        marginVertical: 10,
        padding: 5
    }
})