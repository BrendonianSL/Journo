"use client";
import { LucideIcon } from "lucide-react";
import { useContentGrid } from "@/components/ContentGrid/_state/content-grid-provider";
import { ViewType } from "@/components/ContentGrid/_types/content-grid-types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ViewTypeButton = ({
	view,
	Icon,
}: {
	view: ViewType;
	Icon: LucideIcon;
}) => {
	const { viewType, setViewType } = useContentGrid();
	return (
		<Button
			className={cn(
				"px-4 hover:bg-brand",
				viewType === view && "bg-brand text-white",
			)}
			onClick={() => setViewType(view)}
		>
			<Icon />
		</Button>
	);
};

export default ViewTypeButton;
