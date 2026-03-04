import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  TextInput,
  StyleSheet,
} from "react-native";

import { PET_SPECIES } from "../../data/petSpecies";

import { styles } from './PetSelectStyles'

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function PetSpeciesSelect({ value, onChange }: Props) {
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState("");

  const selected = PET_SPECIES.find((s) => s.id === value);

  const filtered = PET_SPECIES.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Input Fake */}
      <TouchableOpacity style={styles.input} onPress={() => setVisible(true)}>
        <Text>
          {selected ? `${selected.icon} ${selected.label}` : "Selecione a espécie"}
        </Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={visible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Escolha a espécie</Text>

          <TextInput
            placeholder="Buscar espécie..."
            style={styles.search}
            value={search}
            onChangeText={setSearch}
          />

          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.item}
                onPress={() => {
                  onChange(item.id);
                  setVisible(false);
                }}
              >
                <Text style={styles.icon}>{item.icon}</Text>
                <Text style={styles.label}>{item.label}</Text>
              </TouchableOpacity>
            )}
          />

          <TouchableOpacity onPress={() => setVisible(false)}>
            <Text style={styles.close}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </>
  );
}