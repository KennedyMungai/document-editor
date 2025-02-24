"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

type Props = {
	documentId: string;
};

export const Editor = ({ documentId }: Props) => {
	const editor = useEditor({
		extensions: [StarterKit],
		content: "<p>Hello Kitty</p>",
	});

	return <EditorContent editor={editor} />;
};
