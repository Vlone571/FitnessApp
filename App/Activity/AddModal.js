import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './AddModal.styles'; // отдельный файл стилей

export default function AddModal({ visible, onClose, date, onAddEntry }) {
  const [title, setTitle] = useState('');
  const [calories, setCalories] = useState('');

  const handleAdd = () => {
    if (!title || !calories) return;

    // Передаем данные родителю
    onAddEntry?.({ title, calories: Number(calories), date });

    // Сбрасываем поля
    setTitle('');
    setCalories('');

    // Закрываем модалку
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.modalContainer}
      >
        <View style={styles.modalContent}>
          {/* Заголовок */}
          <Text style={styles.modalTitle}>Добавить запись</Text>
          <Text style={styles.modalDate}>Дата: {date}</Text>

          {/* Поля ввода */}
          <TextInput
            placeholder="Название"
            placeholderTextColor="#94A3B8"
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />
          <TextInput
            placeholder="Калории"
            placeholderTextColor="#94A3B8"
            value={calories}
            onChangeText={setCalories}
            keyboardType="numeric"
            style={styles.input}
          />

          {/* Кнопки */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Ionicons name="close" size={20} color="#E5E7EB" />
              <Text style={styles.buttonText}>Отмена</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
              <Ionicons name="checkmark" size={20} color="#020617" />
              <Text style={styles.buttonTextAdd}>Добавить</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
