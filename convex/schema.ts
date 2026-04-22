import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";
const applicationTables = {
  rooms: defineTable({
    number: v.string(),
    type: v.string(),
    status: v.union(
      v.literal("available"),
      v.literal("occupied"),
      v.literal("cleaning"),
      v.literal("maintenance")
    ),
    floor: v.number(),
  }).index("by_status", ["status"]),
  guests: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    passportId: v.string(),
    loyaltyPoints: v.number(),
  }).index("by_email", ["email"]),
  bookings: defineTable({
    guestId: v.id("guests"),
    roomId: v.id("rooms"),
    checkIn: v.number(), // timestamp
    checkOut: v.number(), // timestamp
    status: v.union(
      v.literal("confirmed"),
      v.literal("pending"),
      v.literal("checked-in"),
      v.literal("cancelled"),
      v.literal("checked-out")
    ),
    totalPrice: v.number(),
    deposit: v.number(),
  }).index("by_checkIn", ["checkIn"]),
  tasks: defineTable({
    roomId: v.id("rooms"),
    type: v.union(v.literal("cleaning"), v.literal("maintenance")),
    status: v.union(v.literal("pending"), v.literal("in-progress"), v.literal("completed")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    description: v.string(),
    assignedTo: v.optional(v.string()),
  }).index("by_roomId", ["roomId"]),
  files: defineTable({
    userId: v.id("users"),
    storageId: v.id("_storage"),
    filename: v.string(),
    mimeType: v.string(),
    size: v.number(),
    description: v.optional(v.string()),
    uploadedAt: v.number(),
  })
    .index("by_userId_uploadedAt", ["userId", "uploadedAt"])
    .index("by_userId_storageId", ["userId", "storageId"]),
};
export default defineSchema({
  ...authTables,
  ...applicationTables,
});