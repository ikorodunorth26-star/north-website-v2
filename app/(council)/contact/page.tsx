import { contactPage } from "@/lib/content/contact";
import { JsonLd } from "@/components/reususables/site";
import { cmsPageIntro } from "@/lib/cms/metadata";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { ContactView } from "@/view";

const fallback = {
	title: "Contact",
	description: contactPage.description,
};

export async function generateMetadata() {
	const intro = await cmsPageIntro("contact", fallback);
	return createPageMetadata({
		title: intro.title,
		description: intro.description,
		path: "/contact",
	});
}

const ContactPage = async () => {
	const intro = await cmsPageIntro("contact", fallback);
	return (
		<>
			<JsonLd
				data={breadcrumbJsonLd([
					{ name: "Home", path: "/" },
					{ name: intro.title, path: "/contact" },
				])}
			/>
			<ContactView />
		</>
	);
};

export default ContactPage;
