/** Represents what content is displayed within the grid. */
export type ContentType = "All Content" | "Reviews" | "Articles";

/** Represents how content is displayed within the grid. */
export type ViewType = "List" | "Grid";

export interface ContentGridState {
	/** The current type of content shown.
	 * @default "All Content"
	 */
	contentType: "All Content" | "Reviews" | "Articles";
	/** The current view type.
	 * @default "Grid"
	 */
	viewType: "List" | "Grid";
	/** Set to a useState hook setter to change the content type. */
	setContentType: (contentType: ContentType) => void;
	/** Set to a useState hook setter to change the view type. */
	setViewType: (viewType: ViewType) => void;
}
