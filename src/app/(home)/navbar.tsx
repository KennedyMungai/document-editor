import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { SearchInput } from "~/app/(home)/search-input";

export const Navbar = () => {
	return (
		<nav className="flex items-center justify-between size-full">
			<div className="md:flex gap-3 items-center shrink-0 pr-6 hidden">
				<Link href="/">
					<Image src={"/icon.svg"} alt="Logo" width={36} height={36} />
				</Link>
				<h3 className="text-xl">Docs</h3>
			</div>
			<SearchInput />
			<div className="flex gap-3 items-center">
				<div className="hidden md:flex">
					<OrganizationSwitcher
						afterCreateOrganizationUrl={"/"}
						afterLeaveOrganizationUrl={"/"}
						afterSelectOrganizationUrl={"/"}
						afterSelectPersonalUrl={"/"}
					/>
				</div>
				<UserButton />
			</div>
		</nav>
	);
};
