"use client";
import { Grid, List } from "lucide-react";
import type { ContentType } from "../ContentGrid/_types/content-grid-types";
import { ButtonGroup } from "../ui/button-group";
import ContentTypeButton from "./_blocks/contenttype-button";
import ViewTypeButton from "./_blocks/viewtype-button";

const contentItems: ContentType[] = ["All Content", "Reviews", "Articles"];

const Gridbar = () => {
	return (
		<div className="flex justify-between items-center p-4 sticky top-0 left-0 z-10 border-b border-neutral-300 bg-ui-light-background dark:bg-ui-dark-background">
			<ButtonGroup className="font-satoshi">
				{contentItems.map((item) => (
					<ContentTypeButton key={item} item={item} />
				))}
			</ButtonGroup>
			<ButtonGroup>
				<ViewTypeButton view="Grid" Icon={Grid} />
				<ViewTypeButton view="List" Icon={List} />
			</ButtonGroup>
		</div>
	);
};

export default Gridbar;
