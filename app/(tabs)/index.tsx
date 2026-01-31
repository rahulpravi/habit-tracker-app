import { FlatList, Pressable, RefreshControl, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { HabitCard } from "@/components/habit-card";
import { useHabits, Habit } from "@/lib/habit-context";
import * as Haptics from "expo-haptics";

export default function HomeScreen() {
  const router = useRouter();
  const { habits, toggleHabitCompletion, isLoading } = useHabits();
  const [refreshing, setRefreshing] = useState(false);
  const [todayCompletions, setTodayCompletions] = useState<
    Record<string, boolean>
  >({});

  const today = new Date().toISOString().split("T")[0];

  // Load today's completions
  useEffect(() => {
    const completions: Record<string, boolean> = {};
    habits.forEach((habit) => {
      completions[habit.id] = habit.completions.includes(today);
    });
    setTodayCompletions(completions);
  }, [habits, today]);

  const handleToggle = (habitId: string) => {
    toggleHabitCompletion(habitId, today);
    setTodayCompletions((prev) => ({
      ...prev,
      [habitId]: !prev[habitId],
    }));
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate refresh delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    setRefreshing(false);
  };

  const completedCount = Object.values(todayCompletions).filter(
    Boolean
  ).length;
  const totalCount = habits.length;

  const renderHabitCard = ({ item }: { item: Habit }) => (
    <HabitCard
      habit={item}
      isCompleted={todayCompletions[item.id] || false}
      onToggle={() => handleToggle(item.id)}
      onPress={() => router.push(`/habit-detail/${item.id}`)}
    />
  );

  if (isLoading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-foreground">Loading...</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-0">
      <FlatList
        data={habits}
        renderItem={renderHabitCard}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View className="px-6 pt-6 pb-4">
            {/* Header */}
            <View className="mb-6">
              <Text className="text-4xl font-bold text-foreground">Today</Text>
              <Text className="text-sm text-muted mt-1">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </Text>
            </View>

            {/* Quick Stats */}
            <View className="flex-row gap-3 mb-6">
              <View className="flex-1 bg-primary rounded-lg p-4">
                <Text className="text-2xl font-bold text-white">
                  {totalCount}
                </Text>
                <Text className="text-xs text-white opacity-80 mt-1">
                  Total Habits
                </Text>
              </View>
              <View className="flex-1 bg-success rounded-lg p-4">
                <Text className="text-2xl font-bold text-white">
                  {completedCount}
                </Text>
                <Text className="text-xs text-white opacity-80 mt-1">
                  Completed
                </Text>
              </View>
            </View>

            {/* Habits Header */}
            <Text className="text-lg font-semibold text-foreground mb-3">
              Your Habits
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View className="px-6 py-12 items-center">
            <Text className="text-lg text-muted text-center">
              No habits yet. Create one to get started!
            </Text>
            <Pressable
              onPress={() => router.push("/add-habit")}
              style={({ pressed }) => [
                {
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
            >
              <View className="mt-4 bg-primary px-6 py-3 rounded-full">
                <Text className="text-white font-semibold">Add Habit</Text>
              </View>
            </Pressable>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
        scrollEnabled={true}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      />

      {/* Floating Action Button */}
      {totalCount > 0 && (
        <Pressable
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push("/add-habit");
          }}
          style={({ pressed }) => [
            {
              position: "absolute",
              bottom: 80,
              right: 20,
              transform: [{ scale: pressed ? 0.95 : 1 }],
            },
          ]}
        >
          <View className="w-14 h-14 bg-primary rounded-full items-center justify-center shadow-lg">
            <Text className="text-2xl text-white font-bold">+</Text>
          </View>
        </Pressable>
      )}
    </ScreenContainer>
  );
}
