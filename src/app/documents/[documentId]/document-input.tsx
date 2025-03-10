import { BsCloudCheck } from "react-icons/bs";
import { Id } from "../../../../convex/_generated/dataModel";

type Props = {
	title: string;
	id: Id<"documents">;
};

export const DocumentInput = ({ id, title }: Props) => {
	return (
		<div className="flex items-center gap-2">
			<span className="text-lg px-1.5 cursor-pointer truncate">{title}</span>
			<BsCloudCheck />
		</div>
	);
};
