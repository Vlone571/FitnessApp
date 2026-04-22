import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: '#020617',
  },
  /* ===== Профиль ===== */
  profile: {
    flexDirection: 'row',
    marginBottom: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sub: {
    fontSize: 24,
    color: '#94A3B8',
  },
  tabButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  /* ===== Калории ===== */
  caloriesCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 6,
  },

  calories: {
    fontSize: 28,
    fontWeight: '700',
    color: '#22C55E',
  },

  /* Рацион питания */
  nutritionCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#1E293B',
    marginBottom: 12,
  },

  nutritionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22C55E',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    textAlign: "center",
  },

  nutritionButtonText: {
    color: '#020617',
    fontWeight: '600',
    fontSize: 16,
  },
  tabButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },

  modalContainerSmall: {
    width: '100%',
    backgroundColor: '#0B1220',
    borderRadius: 12,
    padding: 16,
  },

  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    padding: 8,
    borderRadius: 12,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  modalCreateButton: {
    width: '100%',
    alignSelf: 'stretch',
  },

  /* ===== Макросы ===== */
  macrosContainer: {
    marginTop: 15,
  },
  macroBlock: {
    marginBottom: 16,
  },

  macroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  macroTitle: {
    fontSize: 16,
    color: '#E5E7EB',
    fontWeight: '500',
  },
  macroNumbers: {
    fontSize: 14,
    color: '#94A3B8',
  },

  progressBackground: {
    height: 8,
    backgroundColor: '#1E293B',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
  },
  /* Вода */
  waterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 12,
    gap: 8,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 12,
  },

  cup: {
    width: 40,
    height: 40,
    margin: 4,
    borderWidth: 2,
    borderColor: '#22C55E',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },

  cupFilled: {
    backgroundColor: '#22C55E',
  },

  waterWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    paddingRight: 16,
    paddingLeft: 8,
    height: 56,
  },

  waterText: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: '600',
    color: '#22C55E',
    textAlign: 'left',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: '#020617',
    padding: 20,
    borderRadius: 32,
    width: '85%',
    alignItems: 'center',
    borderColor: '#1E293B',
    borderWidth: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 12,
    color: '#94A3B8',
  },
  text: {
    textAlign: 'center',
    marginTop: 8,
    color: '#475569',
    fontSize: 16,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#22C55E',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  buttonText: {
    color: 'black',
    fontWeight: '600',
  },
  microtext: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  }
})