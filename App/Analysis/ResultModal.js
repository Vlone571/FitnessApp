import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './ResultModal.styles';

export default function ResultModal({ visible, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.resultContainer}>

          {/* ===== Header ===== */}
          <View style={styles.header}>
            <Text style={styles.resultTitle}>Результат анализа</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={24} color="#020617" />
            </TouchableOpacity>
          </View>

          {/* ===== Food Row ===== */}
          <View style={styles.foodRow}>
            <Text style={styles.foodName}>Куриная грудка</Text>
            <Text style={styles.foodWeight}>150 г</Text>
          </View>

          {/* ===== Macros ===== */}
          <View style={styles.macrosRow}>
            <View style={styles.macroCard}>
              <Text style={styles.macroValue}>31 г</Text>
              <Text style={styles.macroLabel}>Белки</Text>
            </View>
            <View style={styles.macroCard}>
              <Text style={styles.macroValue}>3 г</Text>
              <Text style={styles.macroLabel}>Жиры</Text>
            </View>
            <View style={styles.macroCard}>
              <Text style={styles.macroValue}>0 г</Text>
              <Text style={styles.macroLabel}>Углеводы</Text>
            </View>
          </View>

          {/* ===== Calories ===== */}
          <View style={styles.caloriesCard}>
            <Text style={styles.caloriesLabel}>Калории</Text>
            <Text style={styles.caloriesValue}>165 kcal</Text>
          </View>

          {/* ===== Add Button ===== */}
          <TouchableOpacity style={styles.addButton} onPress={onClose}>
            <Text style={styles.addButtonText}>Добавить в дневник</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}
