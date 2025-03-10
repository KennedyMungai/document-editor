"use client";

import { useMutation } from "convex/react";
import { ReactNode, useState } from "react";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "~/components/ui/alert-dialog";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type Props = {
	documentId: Id<"documents">;
	children: ReactNode;
};

export const RemoveDialog = ({ children, documentId }: Props) => {
	const router = useRouter();

	const remove = useMutation(api.documents.removeById);

	const [isRemoving, setIsRemoving] = useState(false);

	return (
		<AlertDialog>
			<AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
			<AlertDialogContent
				onClick={(e) => {
					e.stopPropagation();
				}}>
				<AlertDialogHeader>
					<AlertDialogTitle>Are you sure?</AlertDialogTitle>
					<AlertDialogDescription>
						This action cannot be undone. Your document will be deleted
						permanently
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel onClick={(e) => e.stopPropagation()}>
						Cancel
					</AlertDialogCancel>
					<AlertDialogAction
						disabled={isRemoving}
						onClick={(e) => {
							e.stopPropagation();
							setIsRemoving(true);
							remove({ documentId })
								.then(() => {
									toast.success("Document removed");
									router.push("/");
								})
								.catch(() => toast.error("Something went wrong"))
								.finally(() => setIsRemoving(false));
						}}>
						Delete
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
};
