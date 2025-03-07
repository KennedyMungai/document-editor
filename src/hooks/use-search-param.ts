import { useQueryState, parseAsString } from "nuqs";

export const useSearchParam = () =>
	useQueryState(
		"search",
		parseAsString.withDefault("").withOptions({ clearOnDefault: true }),
	);
