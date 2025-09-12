// components/estiloApp.js
import { StyleSheet } from 'react-native';

const cores = {
  fundo: '#f4f5f9',
  cartao: '#ffffff',
  texto: '#111827',
  borda: '#e5e7eb',
  mutado: '#6b7280',
  erro: '#b91c1c',
};

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
    paddingTop: 20,
  },
  superior: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    color: cores.texto,
  },
  item: {
    backgroundColor: cores.cartao,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: cores.borda,

    // sombra simples (ok no iOS; no Android, elevation já ajuda)
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  nome: {
    fontWeight: 'bold',
    marginBottom: 6,
    color: cores.texto,
  },
  centro: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  muted: {
    color: cores.mutado,
    marginTop: 8,
  },
  erro: {
    color: cores.erro,
    fontWeight: 'bold',
  },
});

export default estilo;
