import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Get the current user's avatar
export const getCurrentAvatar = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const avatar = await ctx.db
      .query("avatars")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();

    return avatar;
  },
});

// Create a new avatar for the user
export const createAvatar = mutation({
  args: {
    userId: v.string(),
    name: v.string(),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
    color: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existingAvatar = await ctx.db
      .query("avatars")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();

    if (existingAvatar) {
      return existingAvatar._id;
    }

    const avatarId = await ctx.db.insert("avatars", {
      userId: args.userId,
      name: args.name,
      latitude: args.latitude ?? 40.7128, // Default to New York
      longitude: args.longitude ?? -74.006,
      isMoving: false,
      color: args.color ?? "#4A90E2",
      currentLocation: "New York, USA",
    });

    return avatarId;
  },
});

// Move avatar to a new location
export const moveAvatar = mutation({
  args: {
    avatarId: v.id("avatars"),
    targetLatitude: v.number(),
    targetLongitude: v.number(),
    locationName: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const avatar = await ctx.db.get(args.avatarId);
    if (!avatar) throw new Error("Avatar not found");

    // Record the travel
    await ctx.db.insert("travels", {
      avatarId: args.avatarId,
      fromLatitude: avatar.latitude,
      fromLongitude: avatar.longitude,
      toLatitude: args.targetLatitude,
      toLongitude: args.targetLongitude,
      locationName: args.locationName ?? "Unknown location",
      timestamp: Date.now(),
    });

    // Update avatar with target
    await ctx.db.patch(args.avatarId, {
      targetLatitude: args.targetLatitude,
      targetLongitude: args.targetLongitude,
      isMoving: true,
    });
  },
});

// Update avatar position (called during animation)
export const updateAvatarPosition = mutation({
  args: {
    avatarId: v.id("avatars"),
    latitude: v.number(),
    longitude: v.number(),
    isMoving: v.boolean(),
    currentLocation: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.avatarId, {
      latitude: args.latitude,
      longitude: args.longitude,
      isMoving: args.isMoving,
      ...(args.currentLocation && { currentLocation: args.currentLocation }),
      ...((!args.isMoving) && {
        targetLatitude: undefined,
        targetLongitude: undefined,
      }),
    });
  },
});

// Get travel history
export const getTravelHistory = query({
  args: { avatarId: v.id("avatars") },
  handler: async (ctx, args) => {
    const travels = await ctx.db
      .query("travels")
      .withIndex("by_avatar", (q) => q.eq("avatarId", args.avatarId))
      .order("desc")
      .take(10);
    return travels;
  },
});

// Generate upload URL for avatar image
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

// Update avatar image URL
export const updateAvatarImage = mutation({
  args: {
    userId: v.string(),
    imageUrl: v.string(),
  },
  handler: async (ctx, args) => {
    const avatar = await ctx.db
      .query("avatars")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();

    if (!avatar) {
      throw new Error("Avatar not found");
    }

    await ctx.db.patch(avatar._id, {
      imageUrl: args.imageUrl,
    });

    return avatar._id;
  },
});

