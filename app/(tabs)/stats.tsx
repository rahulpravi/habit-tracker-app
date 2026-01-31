import { ScrollView, Text, View } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useHabits } from "@/lib/habit-context";

export default function StatsScreen() {
  const { habits } = useHabits();

  // Calculate weekly stats
  const getWeeklyStats = () => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const stats = days.map((day, index) => {
      let completed = 0;
      let total = 0;

      habits.forEach((habit) => {
        // Check last 7 days
        for (let i = 0; i < 7; i++) {
          const date = new Date();
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split("T")[0];
          const dayOfWeek = (date.getDay() + 6) % 7; // Convert to Mon=0

          if (dayOfWeek === index) {
            total++;
            if (habit.completions.includes(dateStr)) {
              completed++;
            }
          }
        }
      });

      return { day, completed, total, percentage: total > 0 ? (completed / total) * 100 : 0 };
    });

    return stats;
  };

  // Calculate habit stats
  const habitStats = habits.map((habit) => {
    const completedDays = habit.completions.length;
    const daysSinceCreated = Math.floor(
      (Date.now() - new Date(habit.createdAt).getTime()) / (1000 * 60 * 60 * 24)
    ) + 1;
    const percentage = Math.round((completedDays / daysSinceCreated) * 100);

    return {
      id: habit.id,
      name: habit.name,
      color: habit.color,
      completedDays,
      percentage,
    };
  });

  const weeklyStats = getWeeklyStats();
  const topHabits = habitStats.sort((a, b) => b.percentage - a.percentage).slice(0, 5);

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-foreground">Statistics</Text>
          <Text className="text-sm text-muted mt-2">
            Track your progress and insights
          </Text>
        </View>

        {/* Weekly Chart */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">
            Weekly Overview
          </Text>
          <View className="flex-row items-end gap-2 h-32 bg-surface rounded-lg p-4 border border-border">
            {weeklyStats.map((stat, index) => {
              const barHeight = stat.percentage > 0 ? (stat.percentage / 100) * 100 : 5;
              return (
                <View key={index} className="flex-1 items-center gap-2">
                  <View
                    className="w-full bg-primary rounded-t-lg"
                    style={{ height: `${barHeight}%` }}
                  />
                  <Text className="text-xs text-muted">{stat.day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Top Habits */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">
            Top Habits
          </Text>
          {topHabits.length > 0 ? (
            topHabits.map((habit) => (
              <View
                key={habit.id}
                className="flex-row items-center gap-4 p-4 rounded-lg mb-3 bg-surface border border-border"
              >
                <View
                  className="w-1 h-12 rounded-full"
                  style={{ backgroundColor: habit.color }}
                />
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">
                    {habit.name}
                  </Text>
                  <Text className="text-xs text-muted mt-1">
                    {habit.completedDays} days completed
                  </Text>
                </View>
                <View className="items-center">
                  <Text className="text-lg font-bold text-primary">
                    {habit.percentage}%
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <Text className="text-muted text-center py-8">
              No habits yet. Create one to see statistics!
            </Text>
          )}
        </View>

        {/* Insights */}
        <View className="bg-surface rounded-lg p-4 border border-border">
          <Text className="text-lg font-semibold text-foreground mb-2">
            Insights
          </Text>
          {habits.length > 0 ? (
            <View className="gap-2">
              <Text className="text-sm text-muted">
                • You have {habits.length} active habit{habits.length !== 1 ? "s" : ""}
              </Text>
              <Text className="text-sm text-muted">
                • Average completion rate:{" "}
                {Math.round(
                  habitStats.reduce((sum, h) => sum + h.percentage, 0) / habitStats.length
                )}
                %
              </Text>
              <Text className="text-sm text-muted">
                • Keep building consistency to reach your goals!
              </Text>
            </View>
          ) : (
            <Text className="text-sm text-muted">
              Start tracking habits to see your insights
            </Text>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
