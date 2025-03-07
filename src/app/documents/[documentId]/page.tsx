import { Editor } from "~/app/documents/[documentId]/editor";
import { Navbar } from "~/app/documents/[documentId]/navbar";
import { Toolbar } from "~/app/documents/[documentId]/toolbar";

type Props = {
	params: Promise<{ documentId: string }>;
};

const DocumentPage = async ({ params }: Props) => {
	const { documentId } = await params;

	return (
		<div className="min-h-screen bg-[#FAFBFD]">
			<Navbar />
			<Toolbar />
			<Editor />
		</div>
	);
};

export default DocumentPage;
