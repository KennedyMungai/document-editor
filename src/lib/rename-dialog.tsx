"use client";

import { useMutation } from "convex/react";
import { FormEvent, ReactNode, useState } from "react";
import { toast } from "sonner";
import { Button } from "~/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { useRouter } from "next/navigation";

type Props = {
	documentId: Id<"documents">;
	children: ReactNode;
	initialTitle: string;
};

export const RenameDialog = ({ children, documentId, initialTitle }: Props) => {
	const router = useRouter();
	const rename = useMutation(api.documents.updateById);

	const [isRenaming, setIsRenaming] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const [title, setTitle] = useState(initialTitle);

	const onSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setIsRenaming(true);

		rename({ documentId, title: title.trim() ?? "Untitled" })
			.then(() => {
				setIsOpen(false);
				toast.success("Document renamed");
				router.refresh();
			})
			.catch(() => toast.error("Something went wrong"))
			.finally(() => {
				setIsRenaming(false);
			});
	};

	return (
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent onClick={(e) => e.stopPropagation()}>
				<form onSubmit={onSubmit}>
					<DialogHeader>
						<DialogTitle>Rename Document</DialogTitle>
						<DialogDescription>
							Enter a new name for this document
						</DialogDescription>
					</DialogHeader>
					<div className="my-4">
						<Input
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="Document Name"
							onClick={(e) => e.stopPropagation()}
						/>
					</div>
					<DialogFooter className="space-x-2 mt-2">
						<Button
							variant={"outline"}
							type="button"
							disabled={isRenaming}
							onClick={(e) => {
								e.stopPropagation();
								setIsOpen(false);
							}}>
							Cancel
						</Button>
						<Button
							type="submit"
							disabled={isRenaming}
							onClick={(e) => {
								e.stopPropagation();
							}}>
							Save
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};
