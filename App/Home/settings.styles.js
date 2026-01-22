import { StyleSheet, Dimensions } from 'react-native';

const { height } = Dimensions.get('window');

export default StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  /*Модальное окно*/
  modalContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: height * 0.85,
    backgroundColor: '#020617',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#94A3B8',
  },

  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 17,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 14,
    color: '#94A3B8',
    alignSelf: 'center'
  },

  sectionDescription: {
    fontSize: 18,
    fontWeight: '600',
    color: '#E5E7EB',
  },
  sectionRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  sectionDescriptionSmall: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  /*Кнопка*/
  tabButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  /* ===== Результаты ===== */

  resultCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },

  resultLabel: {
    fontSize: 14,
    color: '#94A3B8',
  },

  resultValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#22C55E',
  },

  macrosCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 32
  },

  macrosRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  macroItem: {
    alignItems: 'center',
    flex: 1,
  },

  macroValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#22C55E',
  },

  macroLabel: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
  },

});
