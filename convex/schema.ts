import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // -------------------------
  // BUSES
  // -------------------------
  buses: defineTable({
    busNumber: v.string(),
    registrationNumber: v.string(),
    capacity: v.number(),
    status: v.union(
      v.literal("active"),
      v.literal("inactive"),
      v.literal("maintenance")
    ),
  })
    .index("by_busNumber", ["busNumber"]),

  // -------------------------
  // ROUTES
  // -------------------------
  routes: defineTable({
    routeNumber: v.string(),
    name: v.string(),
    startPoint: v.string(),
    endPoint: v.string(),
    stopIds: v.array(v.id("stops")),
  })
    .index("by_routeNumber", ["routeNumber"]),

  // -------------------------
  // STOPS
  // -------------------------
  stops: defineTable({
    name: v.string(),
    latitude: v.number(),
    longitude: v.number(),
  }),

  // -------------------------
  // TRIPS
  // -------------------------
  trips: defineTable({
    busId: v.id("buses"),
    routeId: v.id("routes"),
    status: v.union(
      v.literal("scheduled"),
      v.literal("active"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    startedAt: v.optional(v.number()),
    endedAt: v.optional(v.number()),
  })
    .index("by_busId", ["busId"])
    .index("by_routeId", ["routeId"]),

  // -------------------------
  // USERS
  // -------------------------
  users: defineTable({
    name: v.string(),
    email: v.string(),
    role: v.union(
      v.literal("student"),
      v.literal("driver"),
      v.literal("admin")
    ),
  })
    .index("by_email", ["email"]),

  // -------------------------
  // LIVE LOCATIONS
  // -------------------------
  liveLocations: defineTable({
    busId: v.id("buses"),
    tripId: v.id("trips"),
    latitude: v.number(),
    longitude: v.number(),
    speed: v.number(),
    timestamp: v.number(),
  })
    .index("by_busId", ["busId"])
    .index("by_tripId", ["tripId"]),
});