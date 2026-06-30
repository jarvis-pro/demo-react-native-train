/* 展品 (c) · WebView 嵌网页
 * 目标:用 react-native-webview 在 app 里嵌一块网页。这里用「本地 HTML 字符串」,
 * 不联网也能跑(也可以换成远程 URL,见下方 TODO 注释)。
 *
 * 容器、本地 HTML、onMessage 回调都给好了,你要填的是 WebView 的 source(TODO 1);
 * 想体验双向通信再做 TODO 2(选做)。
 *
 * 参考:docs/15-富UI组件生态.md 第 3 节。 */

import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Card } from '@rn-train/ui';

// 本地 HTML:一段内联网页内容,带一个按钮(用于选做的通信练习)。
const LOCAL_HTML = `
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </head>
    <body style="font-family: -apple-system, sans-serif; padding: 16px; margin: 0;">
      <h2 style="color:#2563eb;">本地 HTML</h2>
      <p>这段网页直接内联在 app 里,不需要联网。</p>
      <button id="btn" style="padding:10px 16px;font-size:15px;">把点击告诉 RN</button>
    </body>
  </html>
`;

// 选做(TODO 2)用:注入到网页里执行的脚本 —— 给按钮挂上「postMessage 给 RN」。
const INJECTED = `
  document.querySelector('#btn')?.addEventListener('click', () => {
    window.ReactNativeWebView.postMessage('网页里的按钮被点了');
  });
  true; // 注入脚本约定最后返回 true
`;

export default function WebViewCard() {
  // 收到网页消息后显示在卡片底部(配合选做 TODO 2)。
  const [lastMessage, setLastMessage] = useState<string | null>(null);

  return (
    <Card style={styles.card}>
      <Text style={styles.title}>(c) WebView · 嵌网页</Text>

      {/* ⚠️ WebView 不会自己撑开,外层必须给固定高度(或 flex:1),否则看不见。 */}
      <View style={styles.webBox}>
        <WebView
          originWhitelist={['*']}
          // TODO 1:给 source。两种写法二选一:
          //   本地 HTML(推荐先用这个,免联网):
          //     source={{ html: LOCAL_HTML }}
          //   远程网页:
          //     source={{ uri: 'https://reactnative.dev' }}
          source={{
            html: '<p style="padding:16px">在这里填 source(TODO 1)</p>',
          }}
          // TODO 2(选做):双向通信。
          //   ① 加上 injectedJavaScript={INJECTED}(RN → 网页:注入脚本)
          //   ② onMessage 收网页发来的消息(网页 → RN):
          //      onMessage={(e) => setLastMessage(e.nativeEvent.data)}
          //   两者都做完后,点网页里的按钮,下方就会显示收到的文字。
          style={styles.web}
        />
      </View>

      {/* 注:LOCAL_HTML / INJECTED 是预置素材,实现上面的 TODO 时会用到;
          在那之前 ESLint 会提示它们「未使用」,属正常,填完 TODO 即消失。 */}
      {lastMessage && (
        <Text style={styles.msg}>收到网页消息:{lastMessage}</Text>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  webBox: { height: 240, borderRadius: 8, overflow: 'hidden' },
  web: { flex: 1 },
  msg: { fontSize: 13, color: '#16a34a' },
});
