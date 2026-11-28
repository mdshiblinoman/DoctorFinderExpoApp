import { theme } from "@/constants/theme";
import { db } from "@/firebaseConfig";
import BackButton from "@/components/BackButton";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, router } from "expo-router";
import { get, ref } from "firebase/database";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View, StatusBar } from "react-native";

export default function DoctorDetails() {
  const { uid } = useLocalSearchParams();
  const [doctor, setDoctor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  const calculateAge = (dob: string) => {
    if (!dob) return "-";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  useEffect(() => {
    if (!uid) return;
    const fetchDoctor = async () => {
      try {
        const snapshot = await get(ref(db, "doctors/" + uid));
        if (snapshot.exists()) {
          setDoctor(snapshot.val());
        }
      } catch (error) {
        console.error("Error fetching doctor details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [uid]);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text className="mt-4 text-base font-medium text-slate-500">Loading profile...</Text>
      </View>
    );
  }

  if (!doctor) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <Ionicons name="alert-circle-outline" size={64} color={theme.colors.error} />
        <Text className="mt-4 text-lg font-bold text-slate-700">Doctor not found</Text>
        <TouchableOpacity className="mt-4 rounded-full bg-blue-100 px-6 py-2" onPress={() => router.back()}>
          <Text className="text-blue-600 font-semibold">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-50">
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <ScrollView className="flex-1" contentContainerClassName="pb-32" showsVerticalScrollIndicator={false}>
        {/* Header Background */}
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          className="px-4 pt-14 pb-20 rounded-b-[40px]"
        >
          <View className="flex-row items-center justify-between z-10">
            <TouchableOpacity 
              onPress={() => router.back()} 
              className="h-10 w-10 items-center justify-center rounded-full bg-white/20"
            >
              <Ionicons name="chevron-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text className="text-lg font-bold text-white">Doctor Profile</Text>
            <TouchableOpacity 
              onPress={() => setIsFavorite(!isFavorite)}
              className="h-10 w-10 items-center justify-center rounded-full bg-white/20"
            >
              <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={22} color={isFavorite ? "#ef4444" : "#fff"} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Profile Card Overlay */}
        <View className="mx-6 -mt-16 rounded-[30px] bg-white p-6 shadow-md border border-slate-100 items-center">
          <View className="relative -mt-16 mb-3">
            <Image
              source={{ uri: doctor.photoURL || "https://cdn-icons-png.flaticon.com/512/3774/3774299.png" }}
              className="h-28 w-28 rounded-full border-4 border-white bg-slate-100"
            />
            <View className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-2 border-white" style={{ backgroundColor: doctor.status === 'active' ? theme.colors.success : theme.colors.warning }} />
          </View>

          <Text className="text-2xl font-bold text-slate-800 text-center mb-1">{doctor.name}</Text>
          <Text className="text-sm font-semibold text-blue-600 text-center mb-1">{doctor.department}</Text>
          <Text className="text-xs text-slate-500 text-center mb-4">{doctor.degree}</Text>

          <View className="flex-row w-full justify-between border-t border-slate-100 pt-4">
            <View className="items-center flex-1">
              <View className="h-10 w-10 rounded-full bg-blue-50 items-center justify-center mb-1">
                <Ionicons name="people" size={20} color={theme.colors.primary} />
              </View>
              <Text className="text-sm font-bold text-slate-800">1k+</Text>
              <Text className="text-[10px] text-slate-500">Patients</Text>
            </View>
            <View className="items-center flex-1 border-x border-slate-100">
              <View className="h-10 w-10 rounded-full bg-amber-50 items-center justify-center mb-1">
                <Ionicons name="star" size={20} color="#f59e0b" />
              </View>
              <Text className="text-sm font-bold text-slate-800">4.8</Text>
              <Text className="text-[10px] text-slate-500">Rating</Text>
            </View>
            <View className="items-center flex-1">
              <View className="h-10 w-10 rounded-full bg-emerald-50 items-center justify-center mb-1">
                <Ionicons name="briefcase" size={20} color={theme.colors.success} />
              </View>
              <Text className="text-sm font-bold text-slate-800">{doctor.experience || "10+"} Yrs</Text>
              <Text className="text-[10px] text-slate-500">Experience</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons Row */}
        <View className="flex-row justify-center gap-4 mt-6 px-6">
          <TouchableOpacity className="items-center">
            <View className="h-14 w-14 rounded-full bg-indigo-50 items-center justify-center mb-1 shadow-sm border border-indigo-100/50">
              <Ionicons name="call" size={24} color="#6366f1" />
            </View>
            <Text className="text-xs font-medium text-slate-600">Call</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center">
            <View className="h-14 w-14 rounded-full bg-sky-50 items-center justify-center mb-1 shadow-sm border border-sky-100/50">
              <Ionicons name="chatbubble-ellipses" size={24} color="#0ea5e9" />
            </View>
            <Text className="text-xs font-medium text-slate-600">Message</Text>
          </TouchableOpacity>
          <TouchableOpacity className="items-center">
            <View className="h-14 w-14 rounded-full bg-teal-50 items-center justify-center mb-1 shadow-sm border border-teal-100/50">
              <Ionicons name="location" size={24} color="#14b8a6" />
            </View>
            <Text className="text-xs font-medium text-slate-600">Directions</Text>
          </TouchableOpacity>
        </View>

        {/* Info Sections */}
        <View className="px-6 mt-8">
          <Text className="text-lg font-bold text-slate-800 mb-3">About Doctor</Text>
          <Text className="text-sm text-slate-500 leading-relaxed">
            {doctor.name} is a highly experienced {doctor.department} specialist with over {doctor.experience || "10+"} years of experience in {doctor.hospital}. Dedicated to providing excellent patient care and utilizing the latest medical advancements.
          </Text>

          <Text className="text-lg font-bold text-slate-800 mt-6 mb-3">Working Information</Text>
          <View className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <View className="flex-row items-center mb-3">
              <View className="h-10 w-10 rounded-full bg-slate-50 items-center justify-center mr-3">
                <Ionicons name="business" size={20} color={theme.colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-slate-500">Hospital / Clinic</Text>
                <Text className="text-sm font-bold text-slate-800">{doctor.hospital}</Text>
              </View>
            </View>
            <View className="flex-row items-center mb-3">
              <View className="h-10 w-10 rounded-full bg-slate-50 items-center justify-center mr-3">
                <Ionicons name="location" size={20} color={theme.colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-slate-500">Chamber Address</Text>
                <Text className="text-sm font-bold text-slate-800">{doctor.place || doctor.hospital}</Text>
              </View>
            </View>
            <View className="flex-row items-center mb-3">
              <View className="h-10 w-10 rounded-full bg-slate-50 items-center justify-center mr-3">
                <Ionicons name="time" size={20} color={theme.colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-slate-500">Visiting Hours</Text>
                <Text className="text-sm font-bold text-slate-800">{doctor.appointmentTime || "10:00 AM - 04:00 PM"}</Text>
              </View>
            </View>
            <View className="flex-row items-center">
              <View className="h-10 w-10 rounded-full bg-slate-50 items-center justify-center mr-3">
                <Ionicons name="cash" size={20} color={theme.colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-slate-500">Consultation Fee</Text>
                <Text className="text-sm font-bold text-slate-800">${doctor.fee || "50"}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Bar */}
      <View className="absolute bottom-0 left-0 right-0 bg-white px-6 py-4 border-t border-slate-100 flex-row items-center justify-between">
        <View>
          <Text className="text-xs text-slate-500">Consultation Fee</Text>
          <Text className="text-xl font-bold text-blue-600">${doctor.fee || "50"}</Text>
        </View>
        <TouchableOpacity
          className="flex-1 ml-6 rounded-full overflow-hidden shadow-lg"
          activeOpacity={0.8}
          onPress={() =>
            router.push({
              pathname: "/Booking/booking",
              params: {
                uid: doctor.uid,
                name: doctor.name,
                hospital: doctor.hospital,
                department: doctor.department,
              },
            })
          }
        >
          <LinearGradient
            colors={theme.colors.gradientSecondary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="items-center justify-center py-4"
          >
            <Text className="text-base font-bold text-white">Book Appointment</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}
