import { ContactSection } from "@/components/reususables/contact";
import { PageIntro } from "@/components/reususables/site";
import { mergeCopy } from "@/lib/cms/copy";
import { resolveContactContent } from "@/lib/cms/pages";

const contactCopyFallback = {
	deskHeading: "We're here\nto listen.",
	deskDescription: "For general enquiries, council services and community feedback, contact our Public Affairs Unit.",
	callLabel: "Call the council",
	generalLabel: "General enquiries",
	adminLabel: "Administrative enquiries",
	hoursLabel: "Office hours",
	visitHeading: "Visit us in person",
	visitName: "Ikorodu North LCDA",
	visitNote: "Call ahead to confirm availability and any documents you need.",
	visitClosed: "Closed on weekends and public holidays",
	visitCallPrefix: "Call:",
	formEyebrow: "Message desk",
	formHeading: "How can we help?",
	formIntro: "Tell us briefly about your enquiry. Fields marked * are required.",
	nameLabel: "Full name *",
	namePlaceholder: "Your full name",
	emailLabel: "Email address *",
	emailPlaceholder: "you@example.com",
	phoneLabel: "Phone number",
	wardLabel: "Ward or community",
	optionalPlaceholder: "Optional",
	topicLabel: "Enquiry topic *",
	topicPlaceholder: "Select a topic",
	messageLabel: "Message *",
	messagePlaceholder: "Tell us how we can help. If you're reporting a concern, include the street or landmark.",
	privacyNote: "Please don't include passwords, bank details or sensitive personal documents.",
	consentText: "I agree to the council using my details to respond to this enquiry. Read our",
	privacyLink: "privacy policy",
	submitLabel: "Send message",
};

const ContactView = async () => {
	const contact = await resolveContactContent();

	return (
		<>
			<PageIntro label={contact.page.label} title={contact.page.title} description={contact.page.description} />
			<ContactSection
				phones={contact.phones}
				emails={contact.emails}
				enquiryTopics={contact.enquiryTopics}
				officeHours={contact.officeHours}
				address={contact.address}
				copy={mergeCopy(contactCopyFallback, contact.copy)}
			/>
		</>
	);
};

export default ContactView;
