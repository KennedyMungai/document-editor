"use client";

import { ClerkProvider, useAuth, SignIn } from "@clerk/clerk-react";
import {
	ConvexReactClient,
	Authenticated,
	Unauthenticated,
	AuthLoading,
} from "convex/react";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ReactNode } from "react";
import { FullScreenLoader } from "~/components/fullscreen-loader";

type Props = {
	children: ReactNode;
};

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export const ConvexClientProvider = ({ children }: Props) => {
	return (
		<ClerkProvider
			publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}>
			<ConvexProviderWithClerk client={convex} useAuth={useAuth}>
				<Authenticated>{children}</Authenticated>
				<Unauthenticated>
					<div className="flex flex-col items-center justify-center min-h-screen">
						<SignIn />
					</div>
				</Unauthenticated>
				<AuthLoading>
					<FullScreenLoader label="Auth loading" />
				</AuthLoading>
			</ConvexProviderWithClerk>
		</ClerkProvider>
	);
};
