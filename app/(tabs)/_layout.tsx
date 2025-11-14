import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "coral" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => {
            return focused ? (
              <AntDesign name="home" size={24} color={color} />
            ) : (
              <AntDesign name="home" size={24} color="gray" />
            );
          },
        }}
      />
      <Tabs.Screen
        name="login"
        options={{
          title: "Login Page",
          tabBarIcon: () => (
            <MaterialCommunityIcons name="login" size={24} color="black" />
          ),
        }}
      />
    </Tabs>
  );
}
