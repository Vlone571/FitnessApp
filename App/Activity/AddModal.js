import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AddModal({ visible, onClose, date }) {
  const [title, setTitle] = useState('');
  const [calories, setCalories] = useState('');

  const handleSave = () => {
    console.log('Добавлено:', { title, calories, date });
    onClose();
  };

  return (
    <Modal animationType="slide" visible={visible} onRequestClose={onClose}>
      <View style={{ marginTop: 65 }}>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </Modal>
  );
}
