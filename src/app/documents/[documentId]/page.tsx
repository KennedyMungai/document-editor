import { Editor } from "~/app/documents/[documentId]/editor";
import { Toolbar } from "~/app/documents/[documentId]/toolbar";

type Props = {
	params: Promise<{ documentId: string }>;
};

const DocumentPage = async ({ params }: Props) => {
	const { documentId } = await params;

	return (
		<div className="min-h-screen bg-[#FAFBFD]">
			<Toolbar />
			<Editor documentId={documentId} />
		</div>
	);
};

export default DocumentPage;
