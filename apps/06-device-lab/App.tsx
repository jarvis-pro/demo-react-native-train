/* ============================================================================
 * 练习 6 · 设备能力实验室 📱  (配套文档:docs/12-设备与原生能力.md)
 * ----------------------------------------------------------------------------
 * 一个「设备能力实验室」:每张卡片演示一种 Expo 原生能力。本练习专门练
 * 「权限模型 + 调用原生 API」这条 Web 上没有的链路。
 *
 * 涉及能力(每个对应 docs/12 的一节):
 *   · 拍照        expo-camera        (CameraView + takePictureAsync)
 *   · 选图        expo-image-picker  (launchImageLibraryAsync)
 *   · 定位        expo-location      (getCurrentPositionAsync)
 *   · 加速度计    expo-sensors       (Accelerometer 订阅)
 *   · 剪贴板      expo-clipboard     (setStringAsync)
 *   · 本地通知    expo-notifications (scheduleNotificationAsync)
 *
 * 「填空式脚手架」:权限申请、UI 骨架、类型、样式都搭好了,核心的原生调用
 * 留给你填(找 // TODO)。每个 TODO 都标了「调哪个 API + 去 docs/12 哪一节看」。
 *
 * ⚠️ 和 Web 最大的不同:RN 不会自动弹权限框。必须先 requestXxxPermissionsAsync
 *    (或 useXxxPermissions hook),拿到 granted 才能用;被拒绝要给提示。
 * ⚠️ 相机/定位/传感器在模拟器上多半没有真实数据,要在真机上测才有意义。
 * ========================================================================== */

import { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Card, AppButton } from '@rn-train/ui';

// 各能力对应的 Expo 库(已安装好,版本固定)。
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { Accelerometer, type AccelerometerMeasurement } from 'expo-sensors';
import * as Clipboard from 'expo-clipboard';
import * as Notifications from 'expo-notifications';

// 前台收到本地通知时也弹横幅(不设这个,app 在前台时通知不会显示)。详见 docs/12 第 8 节。
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.heading}>设备能力实验室</Text>
        <Text style={styles.subheading}>
          每张卡片演示一种原生能力。先授权,再调用。
        </Text>

        <CameraCard />
        <ImagePickerCard />
        <LocationCard />
        <AccelerometerCard />
        <ClipboardCard />
        <NotificationCard />
      </ScrollView>
    </View>
  );
}

/* ===========================================================================
 * 卡片 1 · 拍照(expo-camera)—— 参考 docs/12 第 2 节
 * ========================================================================= */
function CameraCard() {
  const cameraRef = useRef<CameraView>(null);
  // 权限 hook:返回 [当前权限, 申请函数]。permission 为 null 表示还没查到。
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const takePhoto = async () => {
    // TODO 1:拍照。
    //   const photo = await cameraRef.current?.takePictureAsync({ quality: 0.7 })
    //   if (photo) setPhotoUri(photo.uri)
    //   (takePictureAsync 返回 { uri, width, height, ... };uri 可直接给 <Image>)
  };

  return (
    <Card style={styles.card}>
      <Text style={styles.cardTitle}>📷 拍照</Text>

      {!permission?.granted ? (
        // 未授权:给一个授权按钮(被拒后系统可能不再弹框,详见 docs/12 第 1 节)
        <AppButton title="授权相机" onPress={requestPermission} />
      ) : (
        <>
          {/* ⚠️ CameraView 必须有明确尺寸,否则高度为 0 看不到取景框 */}
          <CameraView ref={cameraRef} style={styles.camera} facing="back" />
          <AppButton title="拍照" onPress={takePhoto} />
          {photoUri && (
            <Image source={{ uri: photoUri }} style={styles.preview} />
          )}
        </>
      )}
    </Card>
  );
}

/* ===========================================================================
 * 卡片 2 · 选图(expo-image-picker)—— 参考 docs/12 第 3.1 节
 * ========================================================================= */
function ImagePickerCard() {
  const [uri, setUri] = useState<string | null>(null);

  const pickImage = async () => {
    // TODO 2:打开系统选图器,取用户选的第一张图。
    //   const result = await ImagePicker.launchImageLibraryAsync({
    //     mediaTypes: ['images'],  // ⚠️ SDK 56 用字符串数组,不是 MediaTypeOptions
    //     quality: 0.7,
    //   })
    //   if (result.canceled) return            // ⚠️ 一定要先判 canceled
    //   setUri(result.assets[0].uri)
    // 提示:launchImageLibraryAsync 一般无需额外权限(系统选图器自带授权)。
  };

  return (
    <Card style={styles.card}>
      <Text style={styles.cardTitle}>🖼️ 选图</Text>
      <AppButton title="从相册选一张" onPress={pickImage} />
      {uri && <Image source={{ uri }} style={styles.preview} />}
    </Card>
  );
}

/* ===========================================================================
 * 卡片 3 · 定位(expo-location)—— 参考 docs/12 第 4.1 节
 * ========================================================================= */
function LocationCard() {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    null,
  );
  const [denied, setDenied] = useState(false);

  const locate = async () => {
    setDenied(false);
    // TODO 3:申请前台定位权限,通过后取一次当前坐标。
    //   const { status } = await Location.requestForegroundPermissionsAsync()
    //   if (status !== 'granted') { setDenied(true); return }
    //   const pos = await Location.getCurrentPositionAsync({
    //     accuracy: Location.Accuracy.Balanced,
    //   })
    //   setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
    // ⚠️ 模拟器需在菜单里手动设一个模拟坐标,否则拿不到位置。
  };

  return (
    <Card style={styles.card}>
      <Text style={styles.cardTitle}>📍 定位</Text>
      <AppButton title="获取当前位置" onPress={locate} />
      {denied && <Text style={styles.error}>定位权限被拒绝</Text>}
      {coords && (
        <Text style={styles.reading}>
          纬度 {coords.lat.toFixed(5)} · 经度 {coords.lng.toFixed(5)}
        </Text>
      )}
    </Card>
  );
}

/* ===========================================================================
 * 卡片 4 · 加速度计(expo-sensors)—— 参考 docs/12 第 5 节
 * ========================================================================= */
function AccelerometerCard() {
  const [data, setData] = useState<AccelerometerMeasurement>({
    x: 0,
    y: 0,
    z: 0,
    timestamp: 0,
  });

  useEffect(() => {
    // 加速度计无需权限,直接订阅。
    // TODO 4:订阅加速度计读数,组件卸载时取消订阅。
    //   Accelerometer.setUpdateInterval(200)            // 每 200ms 更新一次
    //   const sub = Accelerometer.addListener(setData)  // 回调直接把读数写进 state
    //   return () => sub.remove()                       // ⚠️ 卸载必须取消,否则一直跑
    //
    // 现在先返回一个空清理函数占位(实现 TODO 后替换成上面的订阅逻辑)。
    return () => {};
  }, []);

  return (
    <Card style={styles.card}>
      <Text style={styles.cardTitle}>📐 加速度计</Text>
      <Text style={styles.reading}>
        x {data.x.toFixed(2)} · y {data.y.toFixed(2)} · z {data.z.toFixed(2)}
      </Text>
      <Text style={styles.hint}>晃动设备看数值变化(真机有效)</Text>
    </Card>
  );
}

/* ===========================================================================
 * 卡片 5 · 剪贴板(expo-clipboard)—— 参考 docs/12 第 7 节
 * ========================================================================= */
function ClipboardCard() {
  const [copied, setCopied] = useState(false);
  const textToCopy = 'Hello from 06-device-lab 👋';

  const copy = async () => {
    // TODO 5:把 textToCopy 写进剪贴板。
    //   await Clipboard.setStringAsync(textToCopy)
    //   setCopied(true)
    // (想验证:复制后切到别的 app 粘贴看看。读取用 Clipboard.getStringAsync()。)
  };

  return (
    <Card style={styles.card}>
      <Text style={styles.cardTitle}>📋 剪贴板</Text>
      <Text style={styles.reading}>{textToCopy}</Text>
      <AppButton title="复制到剪贴板" onPress={copy} />
      {copied && <Text style={styles.ok}>已复制!</Text>}
    </Card>
  );
}

/* ===========================================================================
 * 卡片 6 · 本地通知(expo-notifications)—— 参考 docs/12 第 8 节
 * ========================================================================= */
function NotificationCard() {
  const [scheduled, setScheduled] = useState(false);

  const schedule = async () => {
    setScheduled(false);
    // TODO 6:申请通知权限,通过后调度一条 5 秒后触发的本地通知。
    //   const { status } = await Notifications.requestPermissionsAsync()
    //   if (status !== 'granted') return
    //   await Notifications.scheduleNotificationAsync({
    //     content: { title: '提醒', body: '5 秒到了!' },
    //     trigger: {
    //       type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
    //       seconds: 5,
    //     },
    //   })
    //   setScheduled(true)
    // ⚠️ 文件顶部已 setNotificationHandler,前台才看得到横幅。远程推送需后端。
  };

  return (
    <Card style={styles.card}>
      <Text style={styles.cardTitle}>🔔 本地通知</Text>
      <AppButton title="5 秒后提醒我" onPress={schedule} />
      {scheduled && <Text style={styles.ok}>已安排,5 秒后出现</Text>}
    </Card>
  );
}

// ---- 样式 --------------------------------------------------------------------
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    paddingTop: 64,
  },
  list: { paddingHorizontal: 16, paddingBottom: 40, gap: 12 },
  heading: { fontSize: 24, fontWeight: '700', color: '#111' },
  subheading: { fontSize: 14, color: '#667', marginBottom: 4 },
  card: { gap: 10 },
  cardTitle: { fontSize: 17, fontWeight: '600', color: '#222' },
  camera: {
    height: 220,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  preview: { width: '100%', height: 180, borderRadius: 8, resizeMode: 'cover' },
  reading: { fontSize: 15, color: '#334', fontVariant: ['tabular-nums'] },
  hint: { fontSize: 12, color: '#99a' },
  error: { fontSize: 14, color: '#d33' },
  ok: { fontSize: 14, color: '#16a34a' },
});
