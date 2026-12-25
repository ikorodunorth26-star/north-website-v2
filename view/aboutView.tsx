import { AboutSection } from "@/components/reususables/about";
import { PageIntro } from "@/components/reususables/site";
import { resolveAboutContent } from "@/lib/cms/pages";
import { resolveHomeContent } from "@/lib/cms/pages";
import { resolveLandmarks } from "@/lib/cms/places";

const AboutView = async () => {
	const [about, home, landmarks] = await Promise.all([resolveAboutContent(), resolveHomeContent(), resolveLandmarks()]);

	return (
		<>
			<PageIntro label={about.page.label} title={about.page.title} description={about.page.description} />
			<AboutSection
				introduction={about.introduction}
				impact={about.impact}
				history={about.history}
				community={about.community}
				related={about.related}
				wards={home.wards}
				wardCopy={home.copy.wards}
				landmarks={landmarks.landmarks}
				landmarksPreview={about.landmarksPreview}
			/>
		</>
	);
};

export default AboutView;
