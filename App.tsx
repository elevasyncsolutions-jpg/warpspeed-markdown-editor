import { StatusBar } from 'expo-status-bar'
import { SafeAreaView, StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import { useState } from 'react'
import Editor from './src/components/Editor/Editor'

type ViewMode = 'editor' | 'preview'

export default function App() {
  const [mode, setMode] = useState<ViewMode>('editor')

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerButtonText}>Notes</Text>
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity
            style={[styles.modeButton, mode === 'preview' && styles.modeButtonActive]}
            onPress={() => setMode(mode === 'editor' ? 'preview' : 'editor')}
          >
            <Text style={[styles.modeButtonText, mode === 'preview' && styles.modeButtonTextActive]}>
              {mode === 'editor' ? 'Aa' : 'Edit'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Text style={styles.headerButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
      {mode === 'editor' ? <Editor /> : (
        <View style={styles.previewContainer}>
          <Text style={styles.previewText}>Preview mode</Text>
        </View>
      )}
      <StatusBar style="light" />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1E',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#38383A',
  },
  headerButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  headerButtonText: {
    fontSize: 17,
    color: '#007AFF',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modeButton: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: '#2C2C2E',
  },
  modeButtonActive: {
    backgroundColor: '#007AFF',
  },
  modeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  modeButtonTextActive: {
    color: '#FFFFFF',
  },
  previewContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewText: {
    color: '#636366',
    fontSize: 15,
  },
})
