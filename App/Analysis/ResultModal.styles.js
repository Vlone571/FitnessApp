import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  resultContainer: {
    width: width * 0.92,
    backgroundColor: '#020617',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#1E293B',
    padding: 20,
    position: 'relative',
  },

  /* ===== Header ===== */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  resultTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#94A3B8',
  },

  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* ===== Food Row ===== */
  foodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  foodName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E5E7EB',
  },

  foodWeight: {
    fontSize: 16,
    color: '#94A3B8',
  },

  /* ===== Macros ===== */
  macrosRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  macroCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },

  macroValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#22C55E',
  },

  macroLabel: {
    marginTop: 4,
    fontSize: 14,
    color: '#94A3B8',
  },

  /* ===== Calories ===== */
  caloriesCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  caloriesLabel: {
    fontSize: 16,
    color: '#94A3B8',
  },

  caloriesValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E5E7EB',
  },

  /* ===== Add Button ===== */
  addButton: {
    backgroundColor: '#22C55E',
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#020617',
  },
  /*Выбор приема прищи*/
  mealOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  mealButton: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  mealButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  /* Дата селектор */
  dateSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#1E293B',
    borderRadius: 12,
  },
});
