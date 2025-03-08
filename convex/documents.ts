import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const get = query({
	args: { paginationOpts: paginationOptsValidator },
	handler: async (ctx, args) =>
		await ctx.db.query("documents").paginate(args.paginationOpts),
});

export const create = mutation({
	args: {
		title: v.optional(v.string()),
		initialContent: v.optional(v.string()),
	},
	handler: async (ctx, args) => {
		const user = await ctx.auth.getUserIdentity();

		if (!user) throw new ConvexError("Unauthorized");

		return await ctx.db.insert("documents", {
			title: args.title ?? "Untitled Document",
			ownerId: user.subject,
			initialContent: args.initialContent,
		});
	},
});

export const removeById = mutation({
	args: {
		documentId: v.id("documents"),
	},
	handler: async (ctx, args) => {
		const user = await ctx.auth.getUserIdentity();

		if (!user) throw new ConvexError("Unauthorized");

		const document = await ctx.db.get(args.documentId);

		if (!document) throw new ConvexError("Document not found");

		const isOwner = document.ownerId === user.subject;

		if (!isOwner) throw new ConvexError("Unauthorized");

		return await ctx.db.delete(args.documentId);
	},
});

export const updateById = mutation({
	args: { documentId: v.id("documents"), title: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.auth.getUserIdentity();

		if (!user) throw new ConvexError("Unauthorized");

		return await ctx.db.patch(args.documentId, { title: args.title });
	},
});