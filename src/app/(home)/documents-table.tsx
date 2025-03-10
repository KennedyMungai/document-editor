"use client";

import { usePaginatedQuery } from "convex/react";
import { LoaderIcon } from "lucide-react";
import { DocumentRow } from "~/app/(home)/document-row";
import { Button } from "~/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "~/components/ui/table";
import { useSearchParam } from "~/hooks/use-search-param";
import { api } from "../../../convex/_generated/api";

export const DocumentsTable = () => {
	const [search] = useSearchParam();

	const { results, status, loadMore, isLoading } = usePaginatedQuery(
		api.documents.get,
		{ search },
		{ initialNumItems: 5 },
	);

	return (
		<div className="max-w-screen-xl mx-auto px-16 py-6 flex flex-col gap-5 h-full">
			{isLoading || !results ? (
				<div className="flex-1 flex items-center justify-center h-24">
					<LoaderIcon className="size-5 text-muted-foreground animate-spin" />
				</div>
			) : (
				<Table>
					<TableHeader>
						<TableRow className="hover:bg-transparent border-none">
							<TableHead>Name</TableHead>
							<TableHead>&nbsp;</TableHead>
							<TableHead className="hidden md:table-cell">Shared</TableHead>
							<TableHead className="hidden md:table-cell">Created at</TableHead>
						</TableRow>
					</TableHeader>
					{results.length === 0 ? (
						<TableBody>
							<TableRow className="hover:bg-transparent">
								<TableCell
									colSpan={4}
									className="h-24 text-center text-muted-foreground">
									No Documents Found
								</TableCell>
							</TableRow>
						</TableBody>
					) : (
						<TableBody>
							{results.map((document) => (
								<DocumentRow key={document._id} document={document} />
							))}
						</TableBody>
					)}
				</Table>
			)}
			<div className="flex items-center justify-center">
				<Button
					variant={"ghost"}
					size="sm"
					onClick={() => loadMore(5)}
					disabled={status !== "CanLoadMore"}>
					{status === "CanLoadMore" ? "Load More" : "No More Documents"}
				</Button>
			</div>
		</div>
	);
};
