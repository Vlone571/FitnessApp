import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import styles from './PickerModal.styles';

export default function PickerModal({
  visible,
  title,
  value,
  options,
  onChange,
  onClose,
}) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity style={styles.tabButton} onPress={onClose}>
              <Text style={styles.done}>Готово</Text>
            </TouchableOpacity>
          </View>
          <Picker
            selectedValue={value}
            onValueChange={onChange}
          >
            {options.map(item => (
              <Picker.Item
                key={item.value}
                label={item.label}
                value={item.value}
                color='white'
              />
            ))}
          </Picker>
        </View>
      </View>
    </Modal>
  );
}
