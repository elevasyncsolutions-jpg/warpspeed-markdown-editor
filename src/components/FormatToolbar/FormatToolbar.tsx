import React from 'react'
import {
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
} from 'react-native'

interface SelectionState {
  bold: boolean
  italic: boolean
  underline: boolean
  strikethrough: boolean
  heading: boolean
  list: boolean
  blockquote: boolean
  code: boolean
}

interface FormatToolbarProps {
  selection: SelectionState
  onCommand: (command: string, value?: string) => void
}

interface ToolbarItem {
  label: string
  command: string
  value?: string
  key: keyof SelectionState
}

const toolbarItems: ToolbarItem[] = [
  { label: 'B', command: 'bold', key: 'bold' },
  { label: 'I', command: 'italic', key: 'italic' },
  { label: 'U', command: 'underline', key: 'underline' },
  { label: 'S', command: 'strikeThrough', key: 'strikethrough' },
  { label: 'H', command: 'formatBlock', value: 'h2', key: 'heading' },
  { label: '•', command: 'insertUnorderedList', key: 'list' },
  { label: '"', command: 'formatBlock', value: 'blockquote', key: 'blockquote' },
  { label: '<>', command: 'formatBlock', value: 'pre', key: 'code' },
]

export default function FormatToolbar({ selection, onCommand }: FormatToolbarProps) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.toolbar}
      >
        {toolbarItems.map((item) => {
          const isActive = selection[item.key]
          return (
            <TouchableOpacity
              key={item.key}
              style={[styles.button, isActive && styles.buttonActive]}
              onPress={() => onCommand(item.command, item.value)}
            >
              <Text style={[styles.buttonText, isActive && styles.buttonTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )
        })}
        <View style={styles.divider} />
        <TouchableOpacity
          style={styles.button}
          onPress={() => onCommand('insertHTML', '—')}
        >
          <Text style={styles.buttonText}>—</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => onCommand('insertHTML', '•')}
        >
          <Text style={styles.buttonText}>•</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2C2C2E',
    borderTopWidth: 0.5,
    borderTopColor: '#38383A',
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 2,
  },
  button: {
    width: 40,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonActive: {
    backgroundColor: '#007AFF',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8E8E93',
  },
  buttonTextActive: {
    color: '#FFFFFF',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#38383A',
    marginHorizontal: 4,
  },
})
