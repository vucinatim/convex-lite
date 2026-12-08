import { mutation, query } from "./_lib/server";
import { countersTable } from "./_schema";
import { eq } from "drizzle-orm";
import { getAdminTableData } from "./tables";

const counterId = "the_one_and_only";

export const getCounter = query({
  handler: async (ctx) => {
    const counter = await ctx.db
      .select()
      .from(countersTable)
      .where(eq(countersTable._id, counterId));
    return counter[0];
  },
});

export const incrementCounter = mutation({
  handler: async (ctx) => {
    const counter = await getCounter.handler(ctx);

    if (!counter) {
      await ctx.db.insert(countersTable).values({
        _id: counterId,
        _createdAt: Date.now(),
        _updatedAt: Date.now(),
        name: "Counter",
        value: 1,
      });
    }

    const updatedCounter = await ctx.db
      .update(countersTable)
      .set({
        value: counter.value + 1,
      })
      .where(eq(countersTable._id, counterId));
    ctx.scheduler.invalidate(getCounter);
    ctx.scheduler.invalidate(getAdminTableData);
    return updatedCounter;
  },
});
