import { auth } from "@clerk/nextjs/server";
import { preloadQuery } from "convex/nextjs";
import { Document } from "~/app/documents/[documentId]/document";
import { api } from "../../../../convex/_generated/api";
import { Id } from "../../../../convex/_generated/dataModel";

type Props = {
	params: Promise<{ documentId: Id<"documents"> }>;
};

const DocumentPage = async ({ params }: Props) => {
	const { documentId } = await params;

	const { getToken } = await auth();
	const token = (await getToken({ template: "convex" })) ?? undefined;

	if (!token) throw new Error("Unauthorized");

	const preloadedDocument = await preloadQuery(
		api.documents.getById,
		{
			id: documentId,
		},
		{ token },
	);

	return <Document preloadedDocument={preloadedDocument} />;
};

export default DocumentPage;
