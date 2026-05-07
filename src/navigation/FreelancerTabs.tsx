import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, CAIRO } from '../constants/theme';
import { useApp } from '../context/AppContext';

import FreelancerHomeScreen from '../screens/freelancer/FreelancerHomeScreen';
import BrowseJobsScreen from '../screens/freelancer/BrowseJobsScreen';
import JobDetailScreen from '../screens/freelancer/JobDetailScreen';
import SubmitProposalScreen from '../screens/freelancer/SubmitProposalScreen';
import MyServicesScreen from '../screens/freelancer/MyServicesScreen';
import CreateServiceScreen from '../screens/freelancer/CreateServiceScreen';
import ProfileScreen from '../screens/common/ProfileScreen';
import NotificationsScreen from '../screens/common/NotificationsScreen';
import ChatListScreen from '../screens/common/ChatListScreen';
import ChatScreen from '../screens/common/ChatScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="FreelancerHome" component={FreelancerHomeScreen} />
    <Stack.Screen name="BrowseJobs" component={BrowseJobsScreen} />
    <Stack.Screen name="JobDetail" component={JobDetailScreen} />
    <Stack.Screen name="SubmitProposal" component={SubmitProposalScreen} />
    <Stack.Screen name="MyServices" component={MyServicesScreen} />
    <Stack.Screen name="CreateService" component={CreateServiceScreen} />
    <Stack.Screen name="ChatScreen" component={ChatScreen} />
  </Stack.Navigator>
);

const JobsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="BrowseJobsMain" component={BrowseJobsScreen} />
    <Stack.Screen name="JobDetail" component={JobDetailScreen} />
    <Stack.Screen name="SubmitProposal" component={SubmitProposalScreen} />
    <Stack.Screen name="ChatScreen" component={ChatScreen} />
  </Stack.Navigator>
);

const ServicesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MyServicesMain" component={MyServicesScreen} />
    <Stack.Screen name="CreateService" component={CreateServiceScreen} />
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

export default function FreelancerTabs() {
  const { currentUser, getUnreadNotifCount } = useApp();
  const unread = currentUser ? getUnreadNotifCount(currentUser.id) : 0;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.secondary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ color, size, focused }) => {
          const icons: Record<string, [string, string]> = {
            HomeTab: ['home', 'home-outline'],
            JobsTab: ['search', 'search-outline'],
            ServicesTab: ['layers', 'layers-outline'],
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
      <Tab.Screen name="JobsTab" component={JobsStack} options={{ title: 'المشاريع' }} />
      <Tab.Screen name="ServicesTab" component={ServicesStack} options={{ title: 'خدماتي' }} />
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
});
