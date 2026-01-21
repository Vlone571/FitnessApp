import { StyleSheet } from 'react-native';

export default StyleSheet.create({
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
});
