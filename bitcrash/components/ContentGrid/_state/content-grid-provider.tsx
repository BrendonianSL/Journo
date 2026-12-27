"use client";

import { createContext, useContext, useState } from "react";
import type {
	ContentGridState,
	ContentType,
	ViewType,
} from "../_types/content-grid-types";

// Sets the initial value to null to indicate that there is no matching context.
export const ContentGridContext = createContext<ContentGridState | null>(null);

export const ContentGridProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [contentType, setContentType] = useState<ContentType>("All Content");
	const [viewType, setViewType] = useState<ViewType>("Grid");

	return (
		<ContentGridContext.Provider
			value={{ contentType, viewType, setContentType, setViewType }}
		>
			{children}
		</ContentGridContext.Provider>
	);
};

export const useContentGrid = () => {
	const ctx = useContext(ContentGridContext);

	if (!ctx)
		throw new Error("useContentGrid must be used within a ContentGridProvider");

	return ctx;
};
