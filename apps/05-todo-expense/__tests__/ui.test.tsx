// 冒烟测试:验证 Jest + React Native Testing Library 工具链可用(离线)。
// 练习 5 要求你为自己的组件补充测试,可参照此例的写法。
// 注意(RNTL 14 + React 19 的两个变化):
//   1) render 是异步的,必须 `await render(...)`;
//   2) 查询方法在全局 `screen` 上,不再绑定到 render 返回值。
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

// 一个本地小组件(实际练习中替换成你自己的组件)
function MyButton({ title, onPress }: { title: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <Text>{title}</Text>
    </Pressable>
  );
}

describe('MyButton', () => {
  it('渲染标题文字', async () => {
    await render(<MyButton title="保存" />);
    expect(screen.getByText('保存')).toBeTruthy();
  });

  it('点击时触发 onPress', async () => {
    const onPress = jest.fn();
    await render(<MyButton title="保存" onPress={onPress} />);
    fireEvent.press(screen.getByText('保存'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
