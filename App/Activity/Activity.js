import { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, LocaleConfig, CalendarProvider } from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';
import styles from './Activity.styles';
import AddModal from './AddModal';

const DATA = {
  '2026-01-10': [
    { id: '1', title: 'Завтрак', calories: 450 },
    { id: '2', title: 'Обед', calories: 720 },
  ],
  '2026-01-11': [
    { id: '1', title: 'Ужин', calories: 600 },
  ],
};
LocaleConfig.locales['Ru'] = {
  monthNames: [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Mай', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ],
  monthNamesShort: ['Янв.', 'Февр.', 'Март', 'Апр', 'Май', 'Июнь', 'Июль.', 'Авг', 'Сент.', 'Окт.', 'Нояб.', 'Дек.'],
  dayNames: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
  dayNamesShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
};
LocaleConfig.defaultLocale = 'Ru';
export default function Activity() {
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [viewMode, setViewMode] = useState('list');
  const [isModalVisible, setModalVisible] = useState(false);
  const entries = DATA[selectedDate] || [];
  const totalCalories = entries.reduce((sum, item) => sum + item.calories, 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#020617" />
      <CalendarProvider date={selectedDate} onDateChanged={setSelectedDate}>
        <View style={styles.container}>
          {/* Календарь */}
          <Calendar
            markedDates={{ [selectedDate]: { selected: true } }}
            onDayPress={(day) => setSelectedDate(day.dateString)}
            theme={{
              backgroundColor: '#020617',
              calendarBackground: '#020617',
              dayTextColor: '#E5E7EB',
              monthTextColor: '#E5E7EB',
              arrowColor: '#22C55E',
              todayTextColor: '#22C55E',
              selectedDayBackgroundColor: '#22C55E',
              selectedDayTextColor: '#020617',
              textDisabledColor: '#334155',
            }}
            style={styles.calendar}
          />

          {/* Сводка + кнопки */}
          <View style={styles.summaryContainer}>
            <View>
              <Text style={styles.summaryLabel}>Всего за день</Text>
              <Text style={styles.summaryValue}>{totalCalories} kcal</Text>
            </View>

            {/* TabBar кнопки */}
            <View style={styles.tabBarButtons}>
              <View style={styles.toggleWrapper}>
                <TouchableOpacity style={[styles.toggleButton, viewMode === 'pie' && styles.toggleButtonActive,]} onPress={() => setViewMode('pie')}>
                  <Ionicons name="pie-chart" size={20} color={viewMode === 'pie' ? '#020617' : '#94A3B8'} />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.toggleButton, viewMode === 'list' && styles.toggleButtonActive,]} onPress={() => setViewMode('list')}>
                  <Ionicons name="list" size={20} color={viewMode === 'list' ? '#020617' : '#94A3B8'} />
                </TouchableOpacity>
              </View>
              <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.tabButton}>
                <Ionicons name="add" size={24} color="#020617" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Контент: список или pie chart */}
          {viewMode === 'list' ? (
            <FlatList
              data={entries}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.list}
              ListEmptyComponent={
                <Text style={styles.empty}>Нет записей за этот день</Text>
              }
              renderItem={({ item }) => (
                <View style={styles.card}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardCalories}>{item.calories} kcal</Text>
                </View>
              )}
            />
          ) : (
            <View style={styles.pieContainer}>
              <Text style={{ color: '#E5E7EB', textAlign: 'center', marginTop: 32 }}>
                Pie Chart отображение
              </Text>
            </View>
          )}
        </View>
      </CalendarProvider>
      <AddModal visible={isModalVisible} onClose={() => setModalVisible(false)} date={selectedDate} />
    </SafeAreaView>
  );
}
