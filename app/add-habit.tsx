import { ScrollView, Text, TextInput, View, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useHabits } from "@/lib/habit-context";
import * as Haptics from "expo-haptics";

const HABIT_COLORS = [
  "#EF4444", // Red
  "#F59E0B", // Orange
  "#FBBF24", // Yellow
  "#22C55E", // Green
  "#0a7ea4", // Blue
  "#A855F7", // Purple
  "#EC4899", // Pink
  "#6366F1", // Indigo
];

export default function AddHabitScreen() {
  const router = useRouter();
  const { addHabit } = useHabits();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedColor, setSelectedColor] = useState(HABIT_COLORS[4]); // Blue
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "custom">(
    "daily"
  );

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter a habit name");
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    addHabit({
      name: name.trim(),
      description: description.trim(),
      color: selectedColor,
      frequency,
      isActive: true,
    });

    router.back();
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View className="mb-6">
          <Text className="text-3xl font-bold text-foreground">New Habit</Text>
          <Text className="text-sm text-muted mt-2">
            Create a habit to track and build consistency
          </Text>
        </View>

        {/* Name Input */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-foreground mb-2">
            Habit Name
          </Text>
          <TextInput
            placeholder="e.g., Morning Exercise"
            placeholderTextColor="#9BA1A6"
            value={name}
            onChangeText={setName}
            className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            style={{ fontSize: 16 }}
          />
        </View>

        {/* Description Input */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-foreground mb-2">
            Description (Optional)
          </Text>
          <TextInput
            placeholder="Add notes about this habit..."
            placeholderTextColor="#9BA1A6"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
            className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            style={{ fontSize: 16, textAlignVertical: "top" }}
          />
        </View>

        {/* Frequency Selector */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-foreground mb-3">
            Frequency
          </Text>
          <View className="flex-row gap-3">
            {(["daily", "weekly", "custom"] as const).map((freq) => (
              <Pressable
                key={freq}
                onPress={() => setFrequency(freq)}
                style={({ pressed }) => [
                  {
                    transform: [{ scale: pressed ? 0.95 : 1 }],
                  },
                ]}
              >
                <View
                  className={`flex-1 py-3 px-4 rounded-lg border-2 items-center ${
                    frequency === freq
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`font-semibold capitalize ${
                      frequency === freq ? "text-white" : "text-foreground"
                    }`}
                  >
                    {freq}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Color Picker */}
        <View className="mb-8">
          <Text className="text-sm font-semibold text-foreground mb-3">
            Color
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {HABIT_COLORS.map((color) => (
              <Pressable
                key={color}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setSelectedColor(color);
                }}
                style={({ pressed }) => [
                  {
                    transform: [{ scale: pressed ? 0.9 : 1 }],
                  },
                ]}
              >
                <View
                  className={`w-12 h-12 rounded-full border-3 ${
                    selectedColor === color ? "border-foreground" : "border-transparent"
                  }`}
                  style={{ backgroundColor: color }}
                />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View className="flex-row gap-3 mt-8">
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              {
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
            className="flex-1"
          >
            <View className="bg-surface border border-border rounded-lg py-4 items-center">
              <Text className="text-foreground font-semibold">Cancel</Text>
            </View>
          </Pressable>

          <Pressable
            onPress={handleSave}
            style={({ pressed }) => [
              {
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
            className="flex-1"
          >
            <View className="bg-primary rounded-lg py-4 items-center">
              <Text className="text-white font-semibold">Create Habit</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
