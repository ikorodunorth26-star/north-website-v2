import { homeAnnouncements, homeContent, type HomeAnnouncement } from "@/lib/content/home";

import HomeCarousel from "./home-carousel";
import HomeSectionHeading from "./home-section-heading";
import HomeStoryCard from "./home-story-card";

type HomeAnnouncementsSectionProps = {
	copy?: { title: string; description: string; cta: string };
	announcements?: HomeAnnouncement[];
};

const HomeAnnouncementsSection = ({ copy = homeContent.announcements, announcements = homeAnnouncements }: HomeAnnouncementsSectionProps) => {
	return (
		<section className="overflow-x-clip bg-[#f1efe4] py-16 lg:py-24" aria-labelledby="home-announcements-heading">
			<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
				<HomeSectionHeading id="home-announcements-heading" title={copy.title} description={copy.description} ctaLabel={copy.cta} ctaHref="/news" titleClassName="font-bold" />
				<div className="mt-10">
					{announcements.length ? (
						<HomeCarousel bleed autoSlide label="latest announcements">
							{announcements.map((announcement) => (
								<HomeStoryCard
									key={announcement.title}
									title={announcement.title}
									description={announcement.summary}
									image={announcement.image}
									href={announcement.href}
								/>
							))}
						</HomeCarousel>
					) : (
						<p className="rounded-[20px] bg-card p-8 text-council-subtle">No announcements are available right now.</p>
					)}
				</div>
			</div>
		</section>
	);
};

export default HomeAnnouncementsSection;
