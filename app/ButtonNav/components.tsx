// components/BottomNav.tsx
import { theme } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, usePathname } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const navItems = [
  { label: "Home", icon: "home", route: "/Home/(tabs)/home" },
  { label: "Doctors", icon: "medical", route: "/Home/(tabs)/home" }, // Fallback to home for now
  { label: "Bookings", icon: "calendar", route: "/Booking/appointments" },
  { label: "Favorites", icon: "heart", route: "/Home/(tabs)/favorites" },
  { label: "Profile", icon: "person", route: "/Home/(tabs)/profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (route: string) => {
    if (route === "/Home/(tabs)/home" && pathname === "/Home/(tabs)/home") return true;
    if (route !== "/Home/(tabs)/home" && pathname.includes(route.split("/")[2])) return true;
    return false;
  };

  return (
    <View className="absolute bottom-0 left-0 right-0 bg-transparent px-4 pb-6">
      <View
        className="flex-row justify-around items-center bg-white py-3 px-2 rounded-[24px] border border-slate-100"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.05,
          shadowRadius: 20,
          elevation: 5,
        }}
      >
        {navItems.map((item, index) => {
          const active = isActive(item.route);
          return (
            <TouchableOpacity
              key={index}
              className="flex-1 items-center justify-center"
              onPress={() => router.push(item.route as any)}
              activeOpacity={0.7}
            >
              {active ? (
                <View className="items-center">
                  <LinearGradient
                    colors={theme.colors.gradientPrimary}
                    className="w-12 h-12 rounded-full justify-center items-center mb-1"
                  >
                    <Ionicons name={item.icon as any} size={22} color="#fff" />
                  </LinearGradient>
                  <View className="h-1 w-1 rounded-full bg-blue-500" />
                </View>
              ) : (
                <View className="items-center py-2">
                  <Ionicons name={`${item.icon}-outline` as any} size={24} color={theme.colors.textSecondary} />
                  <Text className="text-[10px] font-medium text-slate-400 mt-1">{item.label}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
