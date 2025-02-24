import { ReactNode } from "react";

type Props = {
	children: ReactNode;
};

const DocumentsLayout = ({ children }: Props) => {
	return <div className="h-screen">{children}</div>;
};

export default DocumentsLayout;
