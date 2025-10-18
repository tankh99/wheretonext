import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Save user preferences (travel style and moods)
export const savePreferences = mutation({
    args: {
        userId: v.string(),
        travelStyle: v.string(),
        travelMoods: v.array(v.string()),
    },
    handler: async (ctx, args) => {
        // Check if preferences already exist for this user
        const existingPreferences = await ctx.db
            .query("preferences")
            .withIndex("by_user", (q) => q.eq("userId", args.userId))
            .first();

        if (existingPreferences) {
            // Update existing preferences
            await ctx.db.patch(existingPreferences._id, {
                travelStyle: args.travelStyle,
                travelMoods: args.travelMoods,
                timestamp: Date.now(),
            });
            return existingPreferences._id;
        } else {
            // Create new preferences
            const preferenceId = await ctx.db.insert("preferences", {
                userId: args.userId,
                travelStyle: args.travelStyle,
                travelMoods: args.travelMoods,
                timestamp: Date.now(),
            });
            return preferenceId;
        }
    },
});

// Get user preferences
export const getUserPreferences = query({
    args: { userId: v.string() },
    handler: async (ctx, args) => {
        const preferences = await ctx.db
            .query("preferences")
            .withIndex("by_user", (q) => q.eq("userId", args.userId))
            .first();
        return preferences;
    },
});

// Check if user has completed onboarding
export const hasCompletedOnboarding = query({
    args: { userId: v.string() },
    handler: async (ctx, args) => {
        const avatar = await ctx.db
            .query("avatars")
            .withIndex("by_user", (q) => q.eq("userId", args.userId))
            .first();

        const preferences = await ctx.db
            .query("preferences")
            .withIndex("by_user", (q) => q.eq("userId", args.userId))
            .first();

        return !!(avatar && preferences);
    },
});
