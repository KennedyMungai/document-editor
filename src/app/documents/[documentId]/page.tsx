import { Editor } from "~/app/documents/[documentId]/editor";
import { Navbar } from "~/app/documents/[documentId]/navbar";
import { Room } from "~/app/documents/[documentId]/room";
import { Toolbar } from "~/app/documents/[documentId]/toolbar";

type Props = {
	params: Promise<{ documentId: string }>;
};

const DocumentPage = async ({ params }: Props) => {
	const { documentId } = await params;

	return (
		<Room>
			<div className="min-h-screen bg-[#FAFBFD]">
				<div className="flex flex-col px-4 pt-2 gap-y-2 fixed top-0 left-0 right-0 z-10 bg-[#FAFBFD] print:hidden">
					<Navbar />
					<Toolbar />
				</div>
				<div className="pt-[114px] print:pt-0">
					<Editor />
				</div>
			</div>
		</Room>
	);
};

export default DocumentPage;
