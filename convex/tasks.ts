import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
export const list = query({
  args: {},
  handler: async (ctx) => {
    const tasks = await ctx.db.query("tasks").order("desc").collect();
    return await Promise.all(tasks.map(async t => {
      const room = await ctx.db.get(t.roomId);
      return { ...t, roomNumber: room?.number ?? "N/A" };
    }));
  },
});
export const create = mutation({
  args: {
    roomId: v.id("rooms"),
    type: v.union(v.literal("cleaning"), v.literal("maintenance")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    description: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("tasks", {
      ...args,
      status: "pending",
    });
  },
});
export const updateStatus = mutation({
  args: {
    id: v.id("tasks"),
    status: v.union(v.literal("pending"), v.literal("in-progress"), v.literal("completed")),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.id);
    await ctx.db.patch(args.id, { status: args.status });
    if (args.status === "completed" && task) {
      await ctx.db.patch(task.roomId, { status: "available" });
    }
  },
});