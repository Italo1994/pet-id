import { Text } from "react-native";
import { styles } from './PetTitleStyle';

interface PetTitleInterface {
    label: string;
}

export function PetTitle({label}: PetTitleInterface) {
    return (
        <Text style={styles.themedText}>{label}</Text>
    )
}