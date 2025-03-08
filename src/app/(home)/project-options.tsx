import { ExternalLinkIcon, MoreVerticalIcon, TrashIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { RemoveDialog } from "~/lib/remove-dialog";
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
				<RemoveDialog documentId={documentId}>
					<DropdownMenuItem
						onClick={(e) => e.stopPropagation()}
						onSelect={(e) => e.preventDefault()}>
						<TrashIcon className="mr-2 size-4" />
						Remove
					</DropdownMenuItem>
				</RemoveDialog>
				<DropdownMenuItem onClick={() => onNewTab(documentId)}>
					<ExternalLinkIcon className="mr-2 size-4" />
					Open in a new tab
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
};
