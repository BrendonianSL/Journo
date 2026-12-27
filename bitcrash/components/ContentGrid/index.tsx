import Gridbar from "../Gridbar";
import ArticleCard from "../GridItem/article-card";
import ReviewCard from "../GridItem/review-card";
import {
	ContentGridProvider,
	useContentGrid,
} from "./_state/content-grid-provider";

const ContentGrid = () => {
	return (
		<ContentGridProvider>
			<section className="flex flex-col">
				<Gridbar />
				<section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-6 flex-grow-2">
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
					<ReviewCard
						title="Sea of Stars"
						desc="A review of the game sea of stars"
					/>
				</section>
			</section>
		</ContentGridProvider>
	);
};

export default ContentGrid;
