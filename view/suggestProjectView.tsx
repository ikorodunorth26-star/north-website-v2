import { PageIntro } from "@/components/reususables/site";
import { SuggestProjectSection } from "@/components/reususables/projects";
import { resolveSuggestProjectContent } from "@/lib/cms/pages";

const SuggestProjectView = async () => {
	const content = await resolveSuggestProjectContent();

	return (
		<>
			<PageIntro label={content.page.label} title={content.page.title} description={content.page.description} />
			<SuggestProjectSection steps={content.steps} tips={content.tips} help={content.help} inbox={content.inbox} wards={content.wards} categories={content.categories} />
		</>
	);
};

export default SuggestProjectView;
