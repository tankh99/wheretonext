import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  avatars: defineTable({
    userId: v.string(), // For future multi-user support
    name: v.string(),
    // Current position on globe (latitude, longitude)
    latitude: v.number(), // -90 to 90
    longitude: v.number(), // -180 to 180
    // Target position for travel
    targetLatitude: v.optional(v.number()),
    targetLongitude: v.optional(v.number()),
    // Travel state
    isMoving: v.boolean(),
    // Customization
    color: v.string(), // hex color for capsule
    // Travel history
    currentLocation: v.optional(v.string()), // e.g., "Paris, France"
    // Avatar image
    imageUrl: v.optional(v.string()), // URL to uploaded avatar image
  }).index("by_user", ["userId"]),

  travels: defineTable({
    avatarId: v.id("avatars"),
    fromLatitude: v.number(),
    fromLongitude: v.number(),
    toLatitude: v.number(),
    toLongitude: v.number(),
    locationName: v.string(),
    timestamp: v.number(),
  }).index("by_avatar", ["avatarId"]),

  preferences: defineTable({
    userId: v.string(),
    travelStyle: v.string(), // solo, couple, family
    travelMoods: v.array(v.string()), // array of selected moods
    timestamp: v.number(),
  }).index("by_user", ["userId"]),
});

