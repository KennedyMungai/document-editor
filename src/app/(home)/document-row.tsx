import { format } from "date-fns";
import { Building2Icon, CircleUserIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { SiGoogledocs } from "react-icons/si";
import { ProjectOptions } from "~/app/(home)/project-options";
import { TableCell, TableRow } from "~/components/ui/table";
import { Doc, Id } from "../../../convex/_generated/dataModel";

type Props = {
	document: Doc<"documents">;
};

export const DocumentRow = ({ document }: Props) => {
	const router = useRouter();

	const onNewTabClick = (id: Id<"documents">) => {
		window.open(`/documents/${id}`, "_blank");
	};

	const onRowClick = (id: Id<"documents">) => {
		router.push(`/documents/${id}`);
	};

	return (
		<TableRow
			className="cursor-pointer"
			onClick={() => onRowClick(document._id)}>
			<TableCell className="w-[50px]">
				<SiGoogledocs className="size-6 fill-blue-500" />
			</TableCell>
			<TableCell className="font-medium md:w-[45%]">{document.title}</TableCell>
			<TableCell className="text-muted-foreground hidden md:flex items-center gap-2">
				{document.organizationId ? (
					<Building2Icon className="size-5" />
				) : (
					<CircleUserIcon className="size-5" />
				)}
				{document.organizationId ? "Organization" : "Personal"}
			</TableCell>
			<TableCell className="text-muted-foreground hidden md:table-cell">
				{format(new Date(document._creationTime), "do MMMM yyyy")}
			</TableCell>
			<TableCell className="flex justify-end">
				<ProjectOptions
					documentId={document._id}
					title={document.title}
					onNewTab={onNewTabClick}
				/>
			</TableCell>
		</TableRow>
	);
};
