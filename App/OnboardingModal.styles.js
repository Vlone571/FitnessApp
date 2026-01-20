import { StyleSheet, Dimensions } from 'react-native';
const { width } = Dimensions.get('window');
export default StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    position: 'absolute',
    left: 20,
    right: 20,
    top: 80,
    bottom: 100,
    backgroundColor: '#020617',
    borderRadius: 24,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#94A3B8'
  },
  scrollContent: {
    paddingBottom: 24,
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
  saveButton: {
    marginTop: 20,
    backgroundColor: '#22C55E',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  }
});