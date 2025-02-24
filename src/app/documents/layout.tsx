import { ReactNode } from "react";

type Props = {
	children: ReactNode;
};

const DocumentsLayout = ({ children }: Props) => {
	return (
		<div className="flex flex-col gap-y-4">
			<nav className="w-full bg-red-500">Document Navbar</nav>
			{children}
		</div>
	);
};

export default DocumentsLayout;
