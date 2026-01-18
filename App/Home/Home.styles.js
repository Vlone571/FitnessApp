import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: '#020617',
  },
  container: {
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

  /* ===== Макросы ===== */
  macrosContainer: {
    marginTop: 24,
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
    justifyContent: 'center',
    marginVertical: 16,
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
  cup: {
    width: 40,
    height: 50,
    marginHorizontal: 4,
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
  waterText: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: '600',
    color: '#22C55E', // акцентный цвет воды
    textAlign: 'left',
  },
  /* Вес */
  weightContainer: {
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  weightLabel: {
    fontSize: 24,
    color: '#94A3B8',
  },
  changeWeight: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  currentWeight: {
    fontSize: 28,
    color: '#22C55E',
    fontWeight: '700',

  },
  weightGoal: {
    fontSize: 18,
    color: '#64748B',
    marginTop: 4,
  },
  weightButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },
})