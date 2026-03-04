import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";

import { styles } from './PetBirthdayDateStyle'

type Props = {
  value: Date | null;
  onChange: (date: Date) => void;
};

export default function PetBirthdayPicker({ value, onChange }: Props) {
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);

  const handleChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setDate(selectedDate);
      onChange(selectedDate);
    }
    setShow(false);
  };

  return (
    <View style={styles.input}>
      <TouchableOpacity onPress={() => setShow(true)}>
        <Text>{date.toLocaleDateString("pt-BR")}</Text>
      </TouchableOpacity>

      {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={handleChange}
        />
      )}
    </View>
  );
}