import { Editor } from "~/app/documents/[documentId]/editor";

type Props = {
	params: Promise<{ documentId: string }>;
};

const DocumentPage = async ({ params }: Props) => {
	const { documentId } = await params;

	return (
		<div className="min-h-screen bg-[#FAFBFD]">
			<Editor documentId={documentId} />
		</div>
	);
};

export default DocumentPage;
