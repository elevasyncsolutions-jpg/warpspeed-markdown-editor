import React, { useCallback, useRef, useState } from 'react'
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { WebView, WebViewMessageEvent } from 'react-native-webview'
import { editorHtml } from '../../utils/editorHtml'
import FormatToolbar from '../FormatToolbar/FormatToolbar'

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

export default function Editor() {
  const webViewRef = useRef<any>(null)
  const [selection, setSelection] = useState<SelectionState>({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
    heading: false,
    list: false,
    blockquote: false,
    code: false,
  })

  const sendCommand = useCallback((command: string, value?: string) => {
    webViewRef.current?.postMessage(
      JSON.stringify({ type: 'format', command, value: value || '' })
    )
  }, [])

  const handleMessage = useCallback((event: WebViewMessageEvent) => {
    try {
      const data = JSON.parse(event.nativeEvent.data)
      if (data.type === 'selection') {
        setSelection({
          bold: data.bold || false,
          italic: data.italic || false,
          underline: data.underline || false,
          strikethrough: data.strikethrough || false,
          heading: data.heading || false,
          list: data.list || false,
          blockquote: data.blockquote || false,
          code: data.code || false,
        })
      }
    } catch {}
  }, [])

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.webviewWrapper}>
        <WebView
          ref={webViewRef}
          source={{ html: editorHtml }}
          style={styles.webview}
          onMessage={handleMessage}
          scrollEnabled={true}
          bounces={true}
          keyboardDisplayRequiresUserAction={false}
          hideKeyboardAccessoryView={false}
          showsVerticalScrollIndicator={false}
          originWhitelist={['*']}
          javaScriptEnabled={true}
          domStorageEnabled={true}
        />
      </View>
      <FormatToolbar
        selection={selection}
        onCommand={sendCommand}
      />
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1E',
  },
  webviewWrapper: {
    flex: 1,
  },
  webview: {
    flex: 1,
    backgroundColor: '#1C1C1E',
  },
})
