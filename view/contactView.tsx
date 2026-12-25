import { ContactSection } from "@/components/reususables/contact";
import { PageIntro } from "@/components/reususables/site";
import { resolveContactContent } from "@/lib/cms/pages";

const ContactView = async () => {
	const contact = await resolveContactContent();

	return (
		<>
			<PageIntro label={contact.page.label} title={contact.page.title} description={contact.page.description} />
			<ContactSection phones={contact.phones} emails={contact.emails} enquiryTopics={contact.enquiryTopics} officeHours={contact.officeHours} address={contact.address} />
		</>
	);
};

export default ContactView;
