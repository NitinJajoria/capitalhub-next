import { usePathname } from "next/navigation";
import { useMemo } from "react";

export const useCurrentSection = () => {
	const pathname = usePathname();

	const currentSection = useMemo(() => {
		return pathname?.startsWith("/investor") ? "investor" : "startup";
	}, [pathname]);

	const highlightColor = currentSection === "investor" ? "lime" : "orange";

	return { currentSection, highlightColor };
};
