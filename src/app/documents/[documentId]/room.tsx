"use client";

import {
	ClientSideSuspense,
	LiveblocksProvider,
	RoomProvider,
} from "@liveblocks/react/suspense";
import { useParams } from "next/navigation";
import { ReactNode } from "react";
import { FullScreenLoader } from "~/components/fullscreen-loader";

export function Room({ children }: { children: ReactNode }) {
	const { documentId } = useParams();

	return (
		<LiveblocksProvider authEndpoint={"/api/liveblocks-auth"} throttle={16}>
			<RoomProvider id={documentId as string}>
				<ClientSideSuspense
					fallback={<FullScreenLoader label="Room loading..." />}>
					{children}
				</ClientSideSuspense>
			</RoomProvider>
		</LiveblocksProvider>
	);
}
