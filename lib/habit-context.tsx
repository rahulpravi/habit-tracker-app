import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useReducer } from "react";

export interface Habit {
  id: string;
  name: string;
  description: string;
  color: string;
  frequency: "daily" | "weekly" | "custom";
  weekDays?: number[]; // 0-6 for weekly
  createdAt: string;
  completions: string[]; // YYYY-MM-DD format
  isActive: boolean;
}

interface HabitContextType {
  habits: Habit[];
  addHabit: (habit: Omit<Habit, "id" | "createdAt" | "completions">) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  toggleHabitCompletion: (id: string, date: string) => void;
  getHabitCompletions: (id: string, days: number) => Record<string, boolean>;
  isLoading: boolean;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

type HabitAction =
  | { type: "SET_HABITS"; payload: Habit[] }
  | { type: "ADD_HABIT"; payload: Habit }
  | { type: "UPDATE_HABIT"; payload: { id: string; updates: Partial<Habit> } }
  | { type: "DELETE_HABIT"; payload: string }
  | { type: "TOGGLE_COMPLETION"; payload: { id: string; date: string } };

function habitReducer(state: Habit[], action: HabitAction): Habit[] {
  switch (action.type) {
    case "SET_HABITS":
      return action.payload;
    case "ADD_HABIT":
      return [...state, action.payload];
    case "UPDATE_HABIT":
      return state.map((h) =>
        h.id === action.payload.id ? { ...h, ...action.payload.updates } : h
      );
    case "DELETE_HABIT":
      return state.filter((h) => h.id !== action.payload);
    case "TOGGLE_COMPLETION": {
      const date = action.payload.date;
      return state.map((h) => {
        if (h.id === action.payload.id) {
          const completions = h.completions.includes(date)
            ? h.completions.filter((d) => d !== date)
            : [...h.completions, date];
          return { ...h, completions };
        }
        return h;
      });
    }
    default:
      return state;
  }
}

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [habits, dispatch] = useReducer(habitReducer, []);
  const [isLoading, setIsLoading] = React.useState(true);

  // Load habits from AsyncStorage on mount
  useEffect(() => {
    const loadHabits = async () => {
      try {
        const stored = await AsyncStorage.getItem("habits");
        if (stored) {
          dispatch({ type: "SET_HABITS", payload: JSON.parse(stored) });
        }
      } catch (error) {
        console.error("Failed to load habits:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadHabits();
  }, []);

  // Save habits to AsyncStorage whenever they change
  useEffect(() => {
    const saveHabits = async () => {
      try {
        await AsyncStorage.setItem("habits", JSON.stringify(habits));
      } catch (error) {
        console.error("Failed to save habits:", error);
      }
    };
    if (!isLoading) {
      saveHabits();
    }
  }, [habits, isLoading]);

  const addHabit = (habit: Omit<Habit, "id" | "createdAt" | "completions">) => {
    const newHabit: Habit = {
      ...habit,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      completions: [],
    };
    dispatch({ type: "ADD_HABIT", payload: newHabit });
  };

  const updateHabit = (id: string, updates: Partial<Habit>) => {
    dispatch({ type: "UPDATE_HABIT", payload: { id, updates } });
  };

  const deleteHabit = (id: string) => {
    dispatch({ type: "DELETE_HABIT", payload: id });
  };

  const toggleHabitCompletion = (id: string, date: string) => {
    dispatch({ type: "TOGGLE_COMPLETION", payload: { id, date } });
  };

  const getHabitCompletions = (id: string, days: number) => {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return {};

    const completions: Record<string, boolean> = {};
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      completions[dateStr] = habit.completions.includes(dateStr);
    }
    return completions;
  };

  return (
    <HabitContext.Provider
      value={{
        habits: habits.filter((h) => h.isActive),
        addHabit,
        updateHabit,
        deleteHabit,
        toggleHabitCompletion,
        getHabitCompletions,
        isLoading,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error("useHabits must be used within HabitProvider");
  }
  return context;
}
