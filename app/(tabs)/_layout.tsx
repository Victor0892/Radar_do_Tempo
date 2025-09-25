// Substitua por:
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      headerShown: false,
      tabBarStyle: { backgroundColor: '#f0f0f0' }
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Clima',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'cloud' : 'cloud-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />
      
     <Tabs.Screen
  name="map"
  options={{
    title: 'Mapa',
    tabBarIcon: ({ color, focused }) => (
      <Ionicons 
        name={focused ? 'map' : 'map-outline'} 
        size={24} 
        color={color} 
      />
          ),
        }}
      />
    </Tabs>
  );
}