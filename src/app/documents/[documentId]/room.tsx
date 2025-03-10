"use client";

import {
	ClientSideSuspense,
	LiveblocksProvider,
	RoomProvider,
} from "@liveblocks/react/suspense";
import { useParams } from "next/navigation";
import { ReactNode, useState } from "react";
import { FullScreenLoader } from "~/components/fullscreen-loader";

type User = { id: string; name: string; avatar: string };

export function Room({ children }: { children: ReactNode }) {
	const { documentId } = useParams();

	const [users, setUsers] = useState<User[]>([]);

	return (
		<LiveblocksProvider
			authEndpoint={"/api/liveblocks-auth"}
			throttle={16}
			resolveUsers={() => []}
			resolveMentionSuggestions={() => []}
			resolveRoomsInfo={() => []}>
			<RoomProvider id={documentId as string}>
				<ClientSideSuspense
					fallback={<FullScreenLoader label="Room loading..." />}>
					{children}
				</ClientSideSuspense>
			</RoomProvider>
		</LiveblocksProvider>
	);
}
