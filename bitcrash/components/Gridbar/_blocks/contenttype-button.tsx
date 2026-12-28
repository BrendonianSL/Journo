"use client";
import { LucideIcon } from "lucide-react";
import { useContentGrid } from "@/components/ContentGrid/_state/content-grid-provider";
import { ContentType } from "@/components/ContentGrid/_types/content-grid-types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ContentTypeButton = ({ item }: { item: ContentType }) => {
	const { contentType, setContentType } = useContentGrid();

	const isSelected = contentType === item;

	return (
		<Button
			className={cn(
				"group px-4 border border-ui-light-border dark:border-ui-dark-border hover:cursor-pointer",
				// The unselected background classes are only applied when the button is not
				// selected, so `dark:bg-*` can't override the selected `bg-brand`.
				// `dark:hover:bg-brand` is needed because `dark:bg-*` otherwise beats `hover:bg-*`.
				isSelected
					? "bg-brand text-white hover:bg-brand"
					: "bg-ui-light-midground dark:bg-ui-dark-midground text-black dark:text-white hover:bg-brand hover:text-white dark:hover:bg-brand",
			)}
			onClick={() => setContentType(item as ContentType)}
		>
			{item}
		</Button>
	);
};

export default ContentTypeButton;
