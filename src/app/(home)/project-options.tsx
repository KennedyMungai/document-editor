import { ExternalLinkIcon, MoreVerticalIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
	DropdownMenuItem,
} from "~/components/ui/dropdown-menu";
import { Id } from "../../../convex/_generated/dataModel";

type Props = {
	documentId: Id<"documents">;
	title: string;
	onNewTab: (id: Id<"documents">) => void;
};

export const ProjectOptions = ({ documentId, onNewTab, title }: Props) => {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button size="icon" variant="ghost" className="rounded-full">
					<MoreVerticalIcon className="size-5" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<DropdownMenuItem onClick={() => onNewTab(documentId)}>
					<ExternalLinkIcon className="mr-2 size-4" />
					Open in a new tab
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
