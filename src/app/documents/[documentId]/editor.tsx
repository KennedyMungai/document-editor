"use client";

import { useStorage } from "@liveblocks/react";
import { useLiveblocksExtension } from "@liveblocks/react-tiptap";
import { Color } from "@tiptap/extension-color";
import FontFamily from "@tiptap/extension-font-family";
import Heading from "@tiptap/extension-heading";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Table from "@tiptap/extension-table";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import TableRow from "@tiptap/extension-table-row";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageResize from "tiptap-extension-resize-image";
import { Ruler } from "~/app/documents/[documentId]/ruler";
import { Threads } from "~/app/documents/[documentId]/threads";
import { LEFT_MARGIN_DEFAULT, RIGHT_MARGIN_DEFAULT } from "~/constants/margins";
import { FontSizeExtension } from "~/extensions/font-size";
import { LineHeightExtension } from "~/extensions/line-height";
import { useEditorStore } from "~/store/use-editor-store";

type Props = { initialContent?: string };

export const Editor = ({ initialContent }: Props) => {
	const { setEditor } = useEditorStore();

	const liveblocks = useLiveblocksExtension({
		initialContent,
		offlineSupport_experimental: true,
	});

	const leftMargin = useStorage((root) => root.leftMargin);
	const rightMargin = useStorage((root) => root.rightMargin);

	const editor = useEditor({
		editorProps: {
			attributes: {
				class:
					"focus:outline-none border print:border-0 bg-white border-[#C7C7C7]/40 focus:border-blue-500/50 flex flex-col min-h-[1054px] w-[816px] py-10 pr-14 cursor-text shadow-md print:shadow-none transition-colors duration-150",
				style: `padding-left: ${leftMargin ?? LEFT_MARGIN_DEFAULT}px; padding-right: ${rightMargin ?? RIGHT_MARGIN_DEFAULT}px`,
			},
		},
		extensions: [
			StarterKit.configure({
				history: false,
			}),
			TaskItem.configure({
				nested: true,
			}),
			TaskList,
			Table,
			TableCell,
			TableHeader,
			TableRow,
			ImageResize,
			Underline,
			FontFamily,
			TextStyle,
			Heading,
			Highlight.configure({
				multicolor: true,
			}),
			Color,
			Link.configure({
				openOnClick: false,
				autolink: true,
				defaultProtocol: "https",
			}),
			Image,
			TextAlign.configure({
				types: ["heading", "paragraph"],
			}),
			FontSizeExtension,
			LineHeightExtension,
			liveblocks,
		],
		onCreate: ({ editor }) => {
			setEditor(editor);
		},
		onDestroy: () => {
			setEditor(null);
		},
		onUpdate: ({ editor }) => {
			setEditor(editor);
		},
		onSelectionUpdate: ({ editor }) => {
			setEditor(editor);
		},
		onTransaction: ({ editor }) => {
			setEditor(editor);
		},
		onFocus: ({ editor }) => {
			setEditor(editor);
		},
		onBlur: ({ editor }) => {
			setEditor(editor);
		},
		onContentError: ({ editor }) => {
			setEditor(editor);
		},
		immediatelyRender: false,
	});

	return (
		<div className="size-full overflow-x-auto bg-[#F9FBFD] px-4 print:p-0 print:bg-white print:overflow-visible">
			<Ruler />
			<div className="min-w-max flex justify-center w-[816px] py-4 print:py-0 mx-auto print:w-full print:min-w-0">
				<EditorContent editor={editor} />
				<Threads editor={editor} />
			</div>
		</div>
	);
};
