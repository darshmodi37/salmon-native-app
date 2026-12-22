import { Tabs } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, FontSize, FontWeight } from '../../constants/theme';

function TabIcon({
  focused,
  symbol,
  label,
}: {
  focused: boolean;
  symbol: string;
  label: string;
}) {
  const color = focused ? Colors.tabIconActive : Colors.tabIconInactive;
  return (
    <View style={styles.tabItem}>
      <Text style={[styles.tabSymbol, { color }]}>{symbol}</Text>
      <Text style={[styles.tabLabel, { color }]}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Pages',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} symbol="📄" label="Pages" />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} symbol="🔍" label="Search" />
          ),
        }}
      />
      <Tabs.Screen
        name="new"
        options={{
          title: 'New Page',
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} symbol="✏️" label="New" />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.tabBar,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.tabBarBorder,
    height: 72,
    paddingBottom: 12,
    paddingTop: 8,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabItem: {
    alignItems: 'center',
    gap: 2,
  },
  tabSymbol: {
    fontSize: 22,
  },
  tabLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
  },
});
