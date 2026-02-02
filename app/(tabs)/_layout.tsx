import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Trang chủ',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
      name="lichday"
      options={{
        title: 'Lịch dạy',
        tabBarIcon: ({ color }) => <IconSymbol size={28} name="calendar" color={color} />,
      }}
    />

        {/* <Tabs.Screen
          name="qrscanner" // Tên này phải khớp với tên file `qrscanner.tsx`
          options={{
            title: 'Quét QR',
            tabBarIcon: ({ color }) => <IconSymbol size={28} name="qrcode.viewfinder" color={color} />,
          }}
        /> */}
        <Tabs.Screen
          name="de-xuat-lich-day-thay" 
          options={{
            title: 'Đề xuất thay thế',
            tabBarIcon: ({ color }) => <IconSymbol size={28} name="list.bullet" color={color} />,
          }}
        />

      <Tabs.Screen name="explore" options={{ href: null }} />
      <Tabs.Screen name="qrscanner" options={{ href: null }} />
      <Tabs.Screen name="profile" options={{ href: null }} />
      <Tabs.Screen name="login" options={{ href: null }} />
    </Tabs>
  );
}


