import { Pressable, Text, View } from "react-native";
import { Habit } from "@/lib/habit-context";
import { cn } from "@/lib/utils";
import * as Haptics from "expo-haptics";

interface HabitCardProps {
  habit: Habit;
  isCompleted: boolean;
  onToggle: () => void;
  onPress: () => void;
}

export function HabitCard({
  habit,
  isCompleted,
  onToggle,
  onPress,
}: HabitCardProps) {
  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle();
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View
        className={cn(
          "flex-row items-center gap-4 p-4 rounded-lg mb-3",
          "bg-surface border border-border"
        )}
      >
        {/* Color Indicator */}
        <View
          className="w-1 h-12 rounded-full"
          style={{ backgroundColor: habit.color }}
        />

        {/* Habit Info */}
        <View className="flex-1">
          <Text className="text-base font-semibold text-foreground">
            {habit.name}
          </Text>
          {habit.description && (
            <Text className="text-sm text-muted mt-1">{habit.description}</Text>
          )}
          <Text className="text-xs text-muted mt-1">
            {habit.frequency === "daily"
              ? "Daily"
              : habit.frequency === "weekly"
                ? "Weekly"
                : "Custom"}
          </Text>
        </View>

        {/* Completion Toggle */}
        <Pressable
          onPress={handleToggle}
          style={({ pressed }) => [
            {
              transform: [{ scale: pressed ? 0.95 : 1 }],
            },
          ]}
        >
          <View
            className={cn(
              "w-12 h-12 rounded-full items-center justify-center border-2",
              isCompleted
                ? "bg-success border-success"
                : "bg-transparent border-border"
            )}
          >
            {isCompleted && (
              <Text className="text-lg font-bold text-white">✓</Text>
            )}
          </View>
        </Pressable>
      </View>
    </Pressable>
  );
}
