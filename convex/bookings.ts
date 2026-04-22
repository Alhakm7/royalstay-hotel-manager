import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
export const list = query({
  args: {},
  handler: async (ctx) => {
    const bookings = await ctx.db.query("bookings").order("desc").collect();
    return await Promise.all(
      bookings.map(async (b) => {
        const guest = await ctx.db.get(b.guestId);
        const room = await ctx.db.get(b.roomId);
        return { ...b, guestName: guest?.name ?? "Unknown", roomNumber: room?.number ?? "N/A" };
      })
    );
  },
});
export const getAvailableRooms = query({
  args: { roomType: v.string() },
  handler: async (ctx, args) => {
    const allRooms = await ctx.db
      .query("rooms")
      .filter((q) => q.eq(q.field("type"), args.roomType))
      .collect();
    // In a real app, we'd check against booking date overlaps here
    // For now, we return rooms that are 'available'
    return allRooms.filter((r) => r.status === "available");
  },
});
export const create = mutation({
  args: {
    guest: v.object({
      name: v.string(),
      email: v.string(),
      phone: v.string(),
      passportId: v.string(),
    }),
    roomId: v.id("rooms"),
    checkIn: v.number(),
    checkOut: v.number(),
    totalPrice: v.number(),
    deposit: v.number(),
  },
  handler: async (ctx, args) => {
    const guestId = await ctx.db.insert("guests", {
      ...args.guest,
      loyaltyPoints: 0,
    });
    const bookingId = await ctx.db.insert("bookings", {
      guestId,
      roomId: args.roomId,
      checkIn: args.checkIn,
      checkOut: args.checkOut,
      status: "confirmed",
      totalPrice: args.totalPrice,
      deposit: args.deposit,
    });
    // Update room status
    await ctx.db.patch(args.roomId, { status: "occupied" });
    return bookingId;
  },
});
export const updateStatus = mutation({
  args: {
    id: v.id("bookings"),
    status: v.union(v.literal("confirmed"), v.literal("pending"), v.literal("checked-in"), v.literal("cancelled")),
    roomId: v.optional(v.id("rooms")),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
    if (args.roomId) {
      const roomStatus = args.status === "checked-in" ? "occupied" : 
                         args.status === "cancelled" ? "available" : undefined;
      if (roomStatus) {
        await ctx.db.patch(args.roomId, { status: roomStatus });
      }
    }
  },
});