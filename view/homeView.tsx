import {
	HomeAnnouncementsSection,
	HomeChairmanSection,
	HomeDepartmentsSection,
	HomeHeroSlider,
	HomeMapSection,
	HomeProjectsSection,
	HomeTeamSection,
	HomeWardsSection,
} from "@/components/reususables/home";
import { resolveHomeContent } from "@/lib/cms/pages";

const HomeView = async () => {
	const home = await resolveHomeContent();

	return (
		<main className="bg-[#f8f7f2]">
			<HomeHeroSlider hero={home.hero} editorialSlides={home.editorialSlides} />
			<HomeProjectsSection copy={home.copy.projects} projects={home.projects} />
			<HomeDepartmentsSection copy={home.copy.departments} departments={home.departments} />
			<HomeAnnouncementsSection copy={home.copy.announcements} announcements={home.announcements} />
			<HomeChairmanSection chairman={home.copy.chairman} />
			<HomeWardsSection copy={home.copy.wards} wards={home.wards} />
			<HomeTeamSection copy={home.copy.team} members={home.team} />
			<HomeMapSection copy={home.copy.map} places={home.mapPlaces} categories={home.mapCategories} />
		</main>
	);
};

export default HomeView;
