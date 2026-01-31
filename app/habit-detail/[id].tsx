import {
  ScrollView,
  Text,
  View,
  Pressable,
  Alert,
  FlatList,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useHabits, Habit } from "@/lib/habit-context";
import { ScreenContainer } from "@/components/screen-container";
import * as Haptics from "expo-haptics";
import { useMemo } from "react";

export default function HabitDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { habits, deleteHabit, toggleHabitCompletion, getHabitCompletions } =
    useHabits();

  const habit = useMemo(
    () => habits.find((h) => h.id === id),
    [habits, id]
  );

  if (!habit) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-foreground">Habit not found</Text>
      </ScreenContainer>
    );
  }

  const completions = getHabitCompletions(habit.id, 30);
  const completionDates = Object.entries(completions);
  const completedDays = completionDates.filter(([, completed]) => completed)
    .length;
  const completionPercentage = Math.round((completedDays / 30) * 100);

  // Calculate current streak
  const calculateStreak = () => {
    let streak = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      if (habit.completions.includes(dateStr)) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const currentStreak = calculateStreak();

  const handleDelete = () => {
    Alert.alert("Delete Habit", "Are you sure you want to delete this habit?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Delete",
        onPress: () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          deleteHabit(habit.id);
          router.back();
        },
        style: "destructive",
      },
    ]);
  };

  const handleToggleToday = () => {
    const today = new Date().toISOString().split("T")[0];
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleHabitCompletion(habit.id, today);
  };

  const renderCalendarDay = ({ item, index }: { item: [string, boolean]; index: number }) => {
    const [date, completed] = item;
    const dateObj = new Date(date);
    const dayName = dateObj.toLocaleDateString("en-US", { weekday: "short" });

    return (
      <View key={index} className="items-center gap-2 mb-4">
        <Text className="text-xs text-muted">{dayName}</Text>
        <View
          className={`w-10 h-10 rounded-lg items-center justify-center border-2 ${
            completed
              ? "bg-success border-success"
              : "bg-surface border-border"
          }`}
        >
          {completed && <Text className="text-white font-bold">✓</Text>}
        </View>
      </View>
    );
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {/* Header */}
        <View className="mb-6">
          <View className="flex-row items-center gap-3 mb-4">
            <View
              className="w-4 h-12 rounded-full"
              style={{ backgroundColor: habit.color }}
            />
            <View className="flex-1">
              <Text className="text-3xl font-bold text-foreground">
                {habit.name}
              </Text>
              {habit.description && (
                <Text className="text-sm text-muted mt-1">
                  {habit.description}
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <View className="flex-row gap-3 mb-6">
          <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
            <Text className="text-2xl font-bold text-foreground">
              {currentStreak}
            </Text>
            <Text className="text-xs text-muted mt-1">Current Streak</Text>
          </View>
          <View className="flex-1 bg-surface rounded-lg p-4 border border-border">
            <Text className="text-2xl font-bold text-foreground">
              {completionPercentage}%
            </Text>
            <Text className="text-xs text-muted mt-1">Completion</Text>
          </View>
        </View>

        {/* Today Toggle */}
        <Pressable
          onPress={handleToggleToday}
          style={({ pressed }) => [
            {
              transform: [{ scale: pressed ? 0.97 : 1 }],
            },
          ]}
          className="mb-6"
        >
          <View
            className={`py-4 px-4 rounded-lg border-2 items-center ${
              habit.completions.includes(
                new Date().toISOString().split("T")[0]
              )
                ? "bg-success border-success"
                : "bg-surface border-border"
            }`}
          >
            <Text
              className={`font-semibold ${
                habit.completions.includes(
                  new Date().toISOString().split("T")[0]
                )
                  ? "text-white"
                  : "text-foreground"
              }`}
            >
              {habit.completions.includes(
                new Date().toISOString().split("T")[0]
              )
                ? "✓ Completed Today"
                : "Mark as Complete Today"}
            </Text>
          </View>
        </Pressable>

        {/* 30-Day Calendar */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">
            Last 30 Days
          </Text>
          <FlatList
            data={completionDates}
            renderItem={renderCalendarDay}
            keyExtractor={(item) => item[0]}
            numColumns={5}
            scrollEnabled={false}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            contentContainerStyle={{ gap: 8 }}
          />
        </View>

        {/* Action Buttons */}
        <View className="flex-row gap-3">
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              {
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
            className="flex-1"
          >
            <View className="bg-surface border border-border rounded-lg py-3 items-center">
              <Text className="text-foreground font-semibold">Back</Text>
            </View>
          </Pressable>

          <Pressable
            onPress={handleDelete}
            style={({ pressed }) => [
              {
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
            className="flex-1"
          >
            <View className="bg-error rounded-lg py-3 items-center">
              <Text className="text-white font-semibold">Delete</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
