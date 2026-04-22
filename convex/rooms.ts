import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("rooms").order("asc").collect();
  },
});
export const updateStatus = mutation({
  args: {
    id: v.id("rooms"),
    status: v.union(
      v.literal("available"),
      v.literal("occupied"),
      v.literal("cleaning"),
      v.literal("maintenance")
    ),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("rooms").take(1);
    if (existing.length > 0) return;
    const rooms = [
      { number: "101", type: "Deluxe Suite", floor: 1, status: "available" as const },
      { number: "102", type: "Single Standard", floor: 1, status: "available" as const },
      { number: "103", type: "Double Standard", floor: 1, status: "available" as const },
      { number: "104", type: "Penthouse", floor: 1, status: "available" as const },
      { number: "201", type: "Deluxe Suite", floor: 2, status: "available" as const },
      { number: "202", type: "Single Standard", floor: 2, status: "available" as const },
      { number: "203", type: "Double Standard", floor: 2, status: "available" as const },
      { number: "204", type: "Deluxe Suite", floor: 2, status: "available" as const },
    ];
    for (const room of rooms) {
      await ctx.db.insert("rooms", room);
    }
  },
});