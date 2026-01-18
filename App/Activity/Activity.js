import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Calendar,
  WeekCalendar,
  CalendarProvider,
  LocaleConfig,
} from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';

import styles from './Activity.styles';
import AddModal from './AddModal';

/* ===== ЛОКАЛИЗАЦИЯ ===== */
LocaleConfig.locales['ru'] = {
  monthNames: [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ],
  monthNamesShort: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
    'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
  dayNames: ['Воскресенье', 'Понедельник', 'Вторник',
    'Среда', 'Четверг', 'Пятница', 'Суббота'],
  dayNamesShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
};
LocaleConfig.defaultLocale = 'ru';

/* ===== MOCK DATA ===== */
const DATA = {
  '2026-01-10': [
    { id: '1', type: 'Завтрак', color: '#22C55E', calories: 450 },
    { id: '2', type: 'Обед', color: '#3B82F6', calories: 720 },
  ],
  '2026-01-11': [
    { id: '1', type: 'Ужин', color: '#F59E0B', calories: 600 },
  ],
};

/* ===== THEME ===== */
const calendarTheme = {
  backgroundColor: '#020617',
  calendarBackground: '#020617',
  dayTextColor: '#E5E7EB',
  monthTextColor: '#E5E7EB',
  arrowColor: '#22C55E',
  todayTextColor: '#22C55E',
  selectedDayBackgroundColor: '#22C55E',
  selectedDayTextColor: '#020617',
  textDisabledColor: '#334155',
  textDayFontSize: 13,
  textMonthFontSize: 16,
  textDayHeaderFontSize: 12,
};

export default function Activity() {
  const today = new Date().toISOString().split('T')[0];

  const [selectedDate, setSelectedDate] = useState(today);
  const [calendarMode, setCalendarMode] = useState('week'); // week | month
  const [viewMode, setViewMode] = useState('list'); // list | pie
  const [isModalVisible, setModalVisible] = useState(false);
  const [data, setData] = useState(DATA);

  const entries = data[selectedDate] || [];
  const totalCalories = entries.reduce((sum, item) => sum + item.calories, 0);

  // Добавление новой записи
  const handleAddEntry = (entry) => {
    const newEntry = { ...entry, id: Date.now().toString() };
    setData((prev) => {
      const prevEntries = prev[selectedDate] || [];
      return { ...prev, [selectedDate]: [...prevEntries, newEntry] };
    });
  };

  // Подтверждение удаления записи
  const confirmDelete = (item) => {
    Alert.alert(
      'Удалить запись',
      `Вы уверены, что хотите удалить ${item.type}?`,
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: () => {
            setData((prev) => {
              const updatedEntries = prev[selectedDate].filter(e => e.id !== item.id);
              return { ...prev, [selectedDate]: updatedEntries };
            });
          },
        },
      ]
    );
  };

  // renderItem для FlatList
  const renderEntry = ({ item }) => (
    <TouchableOpacity
      onLongPress={() => confirmDelete(item)}
      style={styles.card}
    >
      <View style={[styles.cardIndicator, { backgroundColor: item.color }]} />
      <View>
        <Text style={styles.cardTitle}>{item.type}</Text>
        <Text style={styles.cardCalories}>{item.calories} kcal</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />

      <CalendarProvider date={selectedDate} onDateChanged={setSelectedDate}>
        <View style={styles.container}>

          {/* ===== Переключение Неделя / Месяц ===== */}
          <View style={styles.calendarToggle}>
            <TouchableOpacity
              style={[styles.calendarToggleButton,
              calendarMode === 'week' && styles.calendarToggleActive]}
              onPress={() => setCalendarMode('week')}
            >
              <Text style={[styles.calendarToggleText,
              calendarMode === 'week' && styles.calendarToggleTextActive]}>
                Неделя
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.calendarToggleButton,
              calendarMode === 'month' && styles.calendarToggleActive]}
              onPress={() => setCalendarMode('month')}
            >
              <Text style={[styles.calendarToggleText,
              calendarMode === 'month' && styles.calendarToggleTextActive]}>
                Месяц
              </Text>
            </TouchableOpacity>
          </View>

          {/* ===== Календарь ===== */}
          <View style={styles.calendarWrapper}>
            {calendarMode === 'month' ? (
              <Calendar
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={{ [selectedDate]: { selected: true } }}
                theme={calendarTheme}
              />
            ) : (
              <WeekCalendar
                firstDay={1}
                onDayPress={(day) => setSelectedDate(day.dateString)}
                markedDates={{ [selectedDate]: { selected: true } }}
                theme={calendarTheme}
              />
            )}
          </View>

          {/* ===== Сводка ===== */}
          <View style={styles.summaryContainer}>
            <View>
              <Text style={styles.summaryLabel}>Всего за день</Text>
              <Text style={styles.summaryValue}>{totalCalories} kcal</Text>
            </View>

            <View style={styles.tabBarButtons}>
              <View style={styles.toggleWrapper}>
                <TouchableOpacity
                  style={[styles.toggleButton,
                  viewMode === 'pie' && styles.toggleButtonActive]}
                  onPress={() => setViewMode('pie')}
                >
                  <Ionicons
                    name="pie-chart"
                    size={20}
                    color={viewMode === 'pie' ? '#020617' : '#94A3B8'}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.toggleButton,
                  viewMode === 'list' && styles.toggleButtonActive]}
                  onPress={() => setViewMode('list')}
                >
                  <Ionicons
                    name="list"
                    size={20}
                    color={viewMode === 'list' ? '#020617' : '#94A3B8'}
                  />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.tabButton}
                onPress={() => setModalVisible(true)}
              >
                <Ionicons name="add" size={24} color="#020617" />
              </TouchableOpacity>
            </View>
          </View>

          {/* ===== Контент ===== */}
          {viewMode === 'list' ? (
            <View style={{ maxHeight: calendarMode === 'month' ? '33%' : '60%', flexGrow: 0 }}>
              <FlatList
                data={entries}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={<Text style={styles.empty}>Нет записей за этот день</Text>}
                renderItem={renderEntry}
              />
            </View>
          ) : (
            <View style={[styles.pieContainer, { maxHeight: calendarMode === 'month' ? '33%' : '60%' }]}>
              <Text style={styles.empty}>Диаграмма (в разработке)</Text>
            </View>
          )}
        </View>
      </CalendarProvider>

      {/* ===== AddModal ===== */}
      <AddModal
        visible={isModalVisible}
        onClose={() => setModalVisible(false)}
        date={selectedDate}
        onAddEntry={handleAddEntry}
      />

    </SafeAreaView>
  );
}
