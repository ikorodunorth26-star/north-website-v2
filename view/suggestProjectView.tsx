import { PageIntro } from "@/components/reususables/site";
import { SuggestProjectSection } from "@/components/reususables/projects";
import { mergeCopy } from "@/lib/cms/copy";
import { resolveSuggestProjectContent } from "@/lib/cms/pages";

const suggestCopyFallback = {
	howTitle: "How it works",
	tipsEyebrow: "Tips",
	tipsTitle: "What makes a strong suggestion",
	helpEyebrow: "Need help?",
	formEyebrow: "Suggestion form",
	formHeading: "Tell us about the project",
	formIntro: "Fields marked * are required.",
	nameLabel: "Full name *",
	phoneLabel: "Phone number *",
	emailLabel: "Email address (optional)",
	wardLabel: "Ward or community *",
	categoryLabel: "Project category *",
	titleLabel: "Project title *",
	locationLabel: "Location or landmark *",
	descriptionLabel: "Project description *",
	beneficiariesLabel: "Who benefits?",
	photosLabel: "Photos (optional)",
	submitLabel: "Submit suggestion",
};

const SuggestProjectView = async () => {
	const content = await resolveSuggestProjectContent();

	return (
		<>
			<PageIntro label={content.page.label} title={content.page.title} description={content.page.description} />
			<SuggestProjectSection
				steps={content.steps}
				tips={content.tips}
				help={content.help}
				inbox={content.inbox}
				wards={content.wards}
				categories={content.categories}
				copy={mergeCopy(suggestCopyFallback, content.copy)}
			/>
		</>
	);
};

export default SuggestProjectView;
