import { Platform } from 'react-native'

export const editorHtml = `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: -apple-system, 'SF Pro', 'Helvetica Neue', sans-serif;
    background: #1C1C1E;
    color: #FFFFFF;
    padding: 16px 20px 40px;
    font-size: 17px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  #title {
    font-size: 28px;
    font-weight: 700;
    color: #FFFFFF;
    outline: none;
    border: none;
    width: 100%;
    min-height: 40px;
    margin-bottom: 4px;
    line-height: 1.3;
    background: transparent;
    caret-color: #007AFF;
  }
  #title:empty:before {
    content: attr(placeholder);
    color: #636366;
  }
  #editor {
    outline: none;
    min-height: 400px;
    caret-color: #007AFF;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }
  #editor:empty:before {
    content: attr(placeholder);
    color: #636366;
    pointer-events: none;
  }
  #editor h1 { font-size: 24px; font-weight: 700; margin: 16px 0 4px; color: #FFFFFF; }
  #editor h2 { font-size: 20px; font-weight: 600; margin: 14px 0 4px; color: #FFFFFF; }
  #editor h3 { font-size: 18px; font-weight: 600; margin: 12px 0 4px; color: #FFFFFF; }
  #editor p { margin: 4px 0; min-height: 1em; }
  #editor ul, #editor ol { margin: 4px 0; padding-left: 24px; }
  #editor li { margin: 2px 0; }
  #editor blockquote {
    border-left: 3px solid #007AFF;
    margin: 8px 0;
    padding: 4px 12px;
    color: #8E8E93;
    font-style: italic;
  }
  #editor code {
    background: #2C2C2E;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: 'SF Mono', Menlo, monospace;
    font-size: 14px;
    color: #34C759;
  }
  #editor pre {
    background: #2C2C2E;
    padding: 12px;
    border-radius: 8px;
    margin: 8px 0;
    overflow-x: auto;
  }
  #editor pre code { background: none; padding: 0; color: #FFFFFF; }
  #editor a { color: #007AFF; text-decoration: none; }
  ::selection { background: #007AFF; color: #FFFFFF; }
  #editor hr {
    border: none;
    border-top: 1px solid #38383A;
    margin: 16px 0;
  }
</style>
</head>
<body>
<div id="title" contenteditable="true" placeholder="Title"></div>
<div id="editor" contenteditable="true" placeholder="Start writing..."></div>
<script>
  const title = document.getElementById('title');
  const editor = document.getElementById('editor');

  function getSelectionInfo() {
    const sel = window.getSelection();
    if (!sel.rangeCount) return { bold: false, italic: false, underline: false, strikethrough: false, heading: false, list: false, blockquote: false, code: false };
    const node = sel.anchorNode;
    const parent = node && node.nodeType === 3 ? node.parentElement : node;
    if (!parent) return { bold: false, italic: false, underline: false, strikethrough: false, heading: false, list: false, blockquote: false, code: false };
    return {
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strikethrough: document.queryCommandState('strikeThrough'),
      heading: !!(parent.closest('h1,h2,h3')),
      list: !!(parent.closest('ul,ol')),
      blockquote: !!(parent.closest('blockquote')),
      code: !!(parent.closest('code')),
    };
  }

  function sendState() {
    window.ReactNativeWebView.postMessage(JSON.stringify({
      type: 'state',
      title: title.innerHTML,
      body: editor.innerHTML,
      ...getSelectionInfo(),
    }));
  }

  editor.addEventListener('input', sendState);
  title.addEventListener('input', sendState);
  document.addEventListener('selectionchange', () => {
    window.ReactNativeWebView.postMessage(JSON.stringify({
      type: 'selection',
      ...getSelectionInfo(),
    }));
  });

  window.addEventListener('message', function(e) {
    try {
      var cmd = JSON.parse(e.data);
      if (cmd.type === 'format') {
        document.execCommand(cmd.command, false, cmd.value || null);
        editor.focus();
        sendState();
      }
    } catch(err) {}
  });
</script>
</body>
</html>`
