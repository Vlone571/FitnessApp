import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import styles from './congratulation.styles';

export default function Congratulation({ visible, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Ionicons name="checkmark-circle" size={64} color="#22C55E" />

          <Text style={styles.title}>День закрыт</Text>

          <Text style={styles.text}>Ты выполнил норму КБЖУ и воды.</Text>
          <Text style={styles.text}>Отличная работа!</Text>

          <TouchableOpacity onPress={onClose} style={styles.button}>
            <Text style={styles.buttonText}>Понятно</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
