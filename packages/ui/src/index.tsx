// 跨 app 复用的共享组件库 @rn-train/ui
// monorepo 里各 app 通过 `import { Card } from '@rn-train/ui'` 直接引用源码,
// Metro 会自动转译,无需预先构建。
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type ViewProps,
} from 'react-native';

/** 通用卡片容器:圆角 + 内边距 + 阴影(跨平台) */
export function Card({ style, children, ...rest }: ViewProps) {
  return (
    <View style={[styles.card, style]} {...rest}>
      {children}
    </View>
  );
}

/** 主操作按钮:基于 Pressable,带按压反馈 */
export function AppButton({
  title,
  style,
  ...rest
}: PressableProps & { title: string }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        typeof style === 'function' ? undefined : style,
      ]}
      {...rest}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    // iOS 阴影
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    // Android 阴影
    elevation: 3,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonPressed: { opacity: 0.7 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
