import { homeContent } from "@/lib/content/home";
import type { MapPlace } from "@/lib/content/map";

import HomeMapLoader from "./home-map-loader";
import HomeSectionHeading from "./home-section-heading";

type HomeMapSectionProps = {
	copy?: { eyebrow: string; title: string; description: string; cta: string };
	places?: MapPlace[];
};

const HomeMapSection = ({ copy = homeContent.map, places }: HomeMapSectionProps) => {
	const map = copy;

	return (
		<section id="home-map" className="bg-[linear-gradient(to_bottom,#f1efe3_0%,#f1efe3_70%,#e0eba7_100%)] py-16 lg:py-24" aria-labelledby="home-map-heading">
			<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
				<HomeSectionHeading id="home-map-heading" eyebrow={map.eyebrow} title={map.title} description={map.description} centered titleClassName="font-bold" />
				<HomeMapLoader places={places} />
			</div>
		</section>
	);
};

export default HomeMapSection;
