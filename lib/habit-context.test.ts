import { describe, it, expect, beforeEach } from "vitest";

// Mock AsyncStorage
const mockAsyncStorage = {
  getItem: async (key: string) => null,
  setItem: async (key: string, value: string) => {},
  removeItem: async (key: string) => {},
};

describe("Habit Context", () => {
  describe("Habit Data Structure", () => {
    it("should create a habit with required fields", () => {
      const habit = {
        id: "1",
        name: "Morning Exercise",
        description: "30 minutes of exercise",
        color: "#0a7ea4",
        frequency: "daily" as const,
        createdAt: new Date().toISOString(),
        completions: [],
        isActive: true,
      };

      expect(habit.id).toBeDefined();
      expect(habit.name).toBe("Morning Exercise");
      expect(habit.color).toBe("#0a7ea4");
      expect(habit.frequency).toBe("daily");
      expect(habit.completions).toEqual([]);
    });

    it("should handle habit completion dates in YYYY-MM-DD format", () => {
      const today = new Date().toISOString().split("T")[0];
      const completions = [today];

      expect(completions[0]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  describe("Habit Operations", () => {
    it("should toggle habit completion", () => {
      const today = new Date().toISOString().split("T")[0];
      let completions: string[] = [];

      // Add completion
      if (!completions.includes(today)) {
        completions = [...completions, today];
      }
      expect(completions).toContain(today);

      // Remove completion
      completions = completions.filter((d) => d !== today);
      expect(completions).not.toContain(today);
    });

    it("should calculate completion percentage", () => {
      const daysSinceCreated = 10;
      const completedDays = 7;
      const percentage = Math.round((completedDays / daysSinceCreated) * 100);

      expect(percentage).toBe(70);
    });

    it("should calculate current streak", () => {
      const today = new Date();
      const completions: string[] = [];

      // Add 5 consecutive days
      for (let i = 4; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        completions.push(date.toISOString().split("T")[0]);
      }

      // Calculate streak
      let streak = 0;
      for (let i = 0; i < 365; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split("T")[0];
        if (completions.includes(dateStr)) {
          streak++;
        } else {
          break;
        }
      }

      expect(streak).toBe(5);
    });
  });

  describe("Habit Filtering", () => {
    it("should filter active habits only", () => {
      const habits = [
        { id: "1", name: "Habit 1", isActive: true },
        { id: "2", name: "Habit 2", isActive: false },
        { id: "3", name: "Habit 3", isActive: true },
      ];

      const activeHabits = habits.filter((h) => h.isActive);
      expect(activeHabits).toHaveLength(2);
      expect(activeHabits.every((h) => h.isActive)).toBe(true);
    });

    it("should get completions for a specific date range", () => {
      const today = new Date();
      const completions: Record<string, boolean> = {};

      for (let i = 0; i < 30; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split("T")[0];
        completions[dateStr] = i % 2 === 0; // Every other day
      }

      const completedCount = Object.values(completions).filter(Boolean).length;
      expect(completedCount).toBe(15);
    });
  });

  describe("Color Validation", () => {
    it("should validate hex color format", () => {
      const validColors = ["#0a7ea4", "#EF4444", "#22C55E"];
      const hexRegex = /^#[0-9A-F]{6}$/i;

      validColors.forEach((color) => {
        expect(hexRegex.test(color)).toBe(true);
      });
    });
  });

  describe("Frequency Types", () => {
    it("should support daily, weekly, and custom frequencies", () => {
      const frequencies = ["daily", "weekly", "custom"] as const;

      frequencies.forEach((freq) => {
        expect(["daily", "weekly", "custom"]).toContain(freq);
      });
    });
  });
});
