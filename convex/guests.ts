import { v } from "convex/values";
import { query } from "./_generated/server";
export const list = query({
  args: { search: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const guests = await ctx.db.query("guests").collect();
    if (!args.search) return guests;
    const search = args.search.toLowerCase();
    return guests.filter(g => 
      g.name.toLowerCase().includes(search) || 
      g.email.toLowerCase().includes(search)
    );
  },
});
export const getHistory = query({
  args: { guestId: v.id("guests") },
  handler: async (ctx, args) => {
    const bookings = await ctx.db
      .query("bookings")
      .filter((q) => q.eq(q.field("guestId"), args.guestId))
      .collect();
    return await Promise.all(
      bookings.map(async (b) => {
        const room = await ctx.db.get(b.roomId);
        return { ...b, roomNumber: room?.number };
      })
    );
  },
});