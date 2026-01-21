import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ResultModal from './ResultModal';
import styles from './AnalysisScreen.styles';
import * as ImagePicker from 'expo-image-picker';

export default function AnalysisScreen() {
  const [resultVisible, setResultVisible] = useState(false);
  const [imageUri, setImageUri] = useState(null);

  useEffect(() => {
    (async () => {
      if (Platform.OS !== 'web') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          console.log('Доступ к галерее не предоставлен');
        }
      }
    })();
  }, []);

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Нет доступа', 'Разрешите доступ к галерее в настройках');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.9,
      });

      if (!result.canceled) {
        // newest expo returns assets array
        const uri = result.assets && result.assets[0] ? result.assets[0].uri : result.uri;
        setImageUri(uri);
      }
    } catch (e) {
      console.log('pickImage error', e);
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Нет доступа', 'Разрешите доступ к камере в настройках');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.9,
      });

      if (!result.canceled) {
        const uri = result.assets && result.assets[0] ? result.assets[0].uri : result.uri;
        setImageUri(uri);
      }
    } catch (e) {
      console.log('takePhoto error', e);
    }
  };
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Голова */}
      <View style={{ marginTop: 16 }}>
        <Text style={styles.title}>Анализ еды</Text>
        <Text style={styles.subtitle}>
          Загрузите фото блюда — ИИ определит состав
        </Text>
      </View>
      {/* Фото */}
      <View style={styles.previewCard}>
        <Image
          source={imageUri ? { uri: imageUri } : require('../../assets/Screenshot_30.jpg')}
          resizeMode="contain"
          style={styles.previewImage}
        />
        {/* Кнопки загрузки */}
      </View>
      <View style={styles.uploadCard}>
        <View style={styles.uploadButtons}>
          <TouchableOpacity style={styles.uploadIconButton} onPress={pickImage}>
            <Ionicons name="image-outline" size={24} color="#22C55E" />
            <Text style={styles.uploadIconText}>Галерея</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.uploadIconButton} onPress={takePhoto}>
            <Ionicons name="camera-outline" size={24} color="#22C55E" />
            <Text style={styles.uploadIconText}>Камера</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.analysisButton} onPress={() => setResultVisible(true)}>
          <Text style={styles.uploadSubtitle}>Анализировать</Text>
        </TouchableOpacity>
      </View>
      {/* Важно */}
      <View style={styles.warningCard}>
        <Ionicons name="alert-circle-outline" size={32} color="red" />
        <Text style={styles.warningText}>
          ИИ не гарантирует точность измерений
        </Text>
      </View>
      <ResultModal
        visible={resultVisible}
        onClose={() => setResultVisible(false)}
      />
    </SafeAreaView>
  );
}
