"use client";
import { LucideIcon } from "lucide-react";
import { useContentGrid } from "@/components/ContentGrid/_state/content-grid-provider";
import { ContentType } from "@/components/ContentGrid/_types/content-grid-types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ContentTypeButton = ({ item }: { item: ContentType }) => {
	const { contentType, setContentType } = useContentGrid();

	return (
		<Button
			className={cn(
				"px-4 hover:bg-brand",
				contentType === item && "bg-brand text-white",
			)}
			onClick={() => setContentType(item as ContentType)}
		>
			{item}
		</Button>
	);
};

export default ContentTypeButton;
