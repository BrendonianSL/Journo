"use client";

import ContentGrid from "@/components/ContentGrid";
import Hero from "@/components/Hero";
import useJournoStore from "@/state/JournoStore/journo-store";
import FiltersBar from "../components/FilterBar";
import Page from "../components/Page";

export default function Home() {
	const { theme } = useJournoStore();
	return (
		<Page>
			<Hero />
			<section className="flex">
				<FiltersBar />
				<ContentGrid />
			</section>
		</Page>
	);
}
