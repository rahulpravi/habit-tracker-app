import { ScrollView, Text, View, Pressable, Switch, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useColors } from "@/hooks/use-colors";
import { useHabits } from "@/lib/habit-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { useState } from "react";

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const colors = useColors();
  const { habits } = useHabits();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleToggleNotifications = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setNotificationsEnabled(!notificationsEnabled);
  };

  const handleExportData = async () => {
    try {
      const dataToExport = {
        exportDate: new Date().toISOString(),
        habits: habits.map((h) => ({
          name: h.name,
          description: h.description,
          frequency: h.frequency,
          createdAt: h.createdAt,
          completedDays: h.completions.length,
          completionPercentage: Math.round(
            (h.completions.length /
              (Math.floor(
                (Date.now() - new Date(h.createdAt).getTime()) / (1000 * 60 * 60 * 24)
              ) + 1)) *
              100
          ),
        })),
      };

      const csvContent = [
        "Habit Name,Description,Frequency,Created At,Completed Days,Completion %",
        ...dataToExport.habits.map(
          (h) =>
            `"${h.name}","${h.description}","${h.frequency}","${h.createdAt}",${h.completedDays},${h.completionPercentage}%`
        ),
      ].join("\n");

      await AsyncStorage.setItem("habits_export", csvContent);
      Alert.alert("Success", "Data exported successfully!");
    } catch (error) {
      Alert.alert("Error", "Failed to export data");
    }
  };

  const handleClearAllData = () => {
    Alert.alert(
      "Clear All Data",
      "Are you sure you want to delete all habits? This cannot be undone.",
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Delete All",
          onPress: async () => {
            try {
              await AsyncStorage.removeItem("habits");
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
              Alert.alert("Success", "All habits have been deleted");
            } catch (error) {
              Alert.alert("Error", "Failed to clear data");
            }
          },
          style: "destructive",
        },
      ]
    );
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-foreground">Settings</Text>
          <Text className="text-sm text-muted mt-2">
            Customize your app experience
          </Text>
        </View>

        {/* Notifications Section */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-4">
            Notifications
          </Text>
          <View className="flex-row items-center justify-between p-4 rounded-lg bg-surface border border-border">
            <View className="flex-1">
              <Text className="text-base font-semibold text-foreground">
                Daily Reminders
              </Text>
              <Text className="text-sm text-muted mt-1">
                Get reminded to complete your habits
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleToggleNotifications}
              trackColor={{ false: "#9BA1A6", true: "#0a7ea4" }}
            />
          </View>
        </View>

        {/* Theme Section */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-4">
            Appearance
          </Text>
          <View className="p-4 rounded-lg bg-surface border border-border">
            <Text className="text-base font-semibold text-foreground">
              Theme
            </Text>
            <Text className="text-sm text-muted mt-1">
              Current: {colorScheme === "dark" ? "Dark" : "Light"} Mode
            </Text>
            <Text className="text-xs text-muted mt-2">
              Theme follows your device settings
            </Text>
          </View>
        </View>

        {/* Data Section */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-foreground mb-4">
            Data
          </Text>
          <Pressable
            onPress={handleExportData}
            style={({ pressed }) => [
              {
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
            className="mb-3"
          >
            <View className="p-4 rounded-lg bg-surface border border-border">
              <Text className="text-base font-semibold text-foreground">
                Export Data
              </Text>
              <Text className="text-sm text-muted mt-1">
                Download your habit data as CSV
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={handleClearAllData}
            style={({ pressed }) => [
              {
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
          >
            <View className="p-4 rounded-lg bg-error border border-error">
              <Text className="text-base font-semibold text-white">
                Clear All Data
              </Text>
              <Text className="text-sm text-white opacity-80 mt-1">
                Delete all habits permanently
              </Text>
            </View>
          </Pressable>
        </View>

        {/* About Section */}
        <View className="bg-surface rounded-lg p-4 border border-border">
          <Text className="text-lg font-semibold text-foreground mb-3">
            About
          </Text>
          <View className="gap-2">
            <View className="flex-row justify-between">
              <Text className="text-sm text-muted">App Version</Text>
              <Text className="text-sm font-semibold text-foreground">1.0.0</Text>
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-sm text-muted">Active Habits</Text>
              <Text className="text-sm font-semibold text-foreground">
                {habits.length}
              </Text>
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-sm text-muted">Total Completions</Text>
              <Text className="text-sm font-semibold text-foreground">
                {habits.reduce((sum, h) => sum + h.completions.length, 0)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
