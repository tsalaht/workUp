import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, CAIRO } from '../constants/theme';
import { useApp } from '../context/AppContext';

import EmployerHomeScreen from '../screens/employer/EmployerHomeScreen';
import BrowseServicesScreen from '../screens/employer/BrowseServicesScreen';
import ServiceDetailScreen from '../screens/employer/ServiceDetailScreen';
import PostJobScreen from '../screens/employer/PostJobScreen';
import MyJobsScreen from '../screens/employer/MyJobsScreen';
import ViewBidsScreen from '../screens/employer/ViewBidsScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import NotificationsScreen from '../screens/common/NotificationsScreen';
import ChatListScreen from '../screens/common/ChatListScreen';
import ChatScreen from '../screens/common/ChatScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="EmployerHome" component={EmployerHomeScreen} />
    <Stack.Screen name="BrowseServices" component={BrowseServicesScreen} />
    <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
    <Stack.Screen name="MyJobs" component={MyJobsScreen} />
    <Stack.Screen name="ViewBids" component={ViewBidsScreen} />
    <Stack.Screen name="ChatScreen" component={ChatScreen} />
  </Stack.Navigator>
);

const ServicesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="BrowseServicesMain" component={BrowseServicesScreen} />
    <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
    <Stack.Screen name="ChatScreen" component={ChatScreen} />
  </Stack.Navigator>
);

const JobsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MyJobsMain" component={MyJobsScreen} />
    <Stack.Screen name="ViewBids" component={ViewBidsScreen} />
    <Stack.Screen name="PostJob" component={PostJobScreen} />
    <Stack.Screen name="ChatScreen" component={ChatScreen} />
  </Stack.Navigator>
);

const InboxStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ChatList" component={ChatListScreen} />
    <Stack.Screen name="ChatScreen" component={ChatScreen} />
    <Stack.Screen name="Notifications" component={NotificationsScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Profile" component={ProfileScreen} />
  </Stack.Navigator>
);

const BadgeDot: React.FC<{ count: number }> = ({ count }) => {
  if (count === 0) return null;
  return (
    <View style={styles.badge}>
    </View>
  );
};

export default function EmployerTabs() {
  const { currentUser, getUnreadNotifCount } = useApp();
  const unread = currentUser ? getUnreadNotifCount(currentUser.id) : 0;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ color, size, focused }) => {
          const icons: Record<string, [string, string]> = {
            HomeTab: ['home', 'home-outline'],
            ServicesTab: ['grid', 'grid-outline'],
            JobsTab: ['briefcase', 'briefcase-outline'],
            InboxTab: ['chatbubbles', 'chatbubbles-outline'],
            ProfileTab: ['person', 'person-outline'],
          };
          const [active, inactive] = icons[route.name] || ['ellipse', 'ellipse-outline'];
          return (
            <View>
              <Ionicons name={(focused ? active : inactive) as any} size={size} color={color} />
              {route.name === 'InboxTab' && unread > 0 && <View style={styles.dot} />}
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'الرئيسية' }} />
      <Tab.Screen name="ServicesTab" component={ServicesStack} options={{ title: 'الخدمات' }} />
      <Tab.Screen name="JobsTab" component={JobsStack} options={{ title: 'مشاريعي' }} />
      <Tab.Screen name="InboxTab" component={InboxStack} options={{ title: 'الرسائل' }} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: 'حسابي' }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    height: 65,
    paddingBottom: 8,
    paddingTop: 6,
  },
  tabLabel: { fontSize: 11, fontFamily: CAIRO.semiBold },
  dot: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
  },
});
