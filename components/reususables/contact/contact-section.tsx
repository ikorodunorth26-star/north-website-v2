import { Clock, FileText, Mail, Phone } from "lucide-react";

import { contactEmails, contactPhones } from "@/lib/content/contact";
import { figmaAssets } from "@/lib/content/figma-assets";

import { LocalImage, TypewriterText } from "../site";
import ContactForm from "./contact-form";

type ContactSectionProps = {
	phones?: Array<{ label: string; href: string }>;
	emails?: { general: string; administrative: string };
	enquiryTopics?: string[];
	officeHours?: string;
	address?: string;
	copy?: {
		deskHeading: string;
		deskDescription: string;
		callLabel: string;
		generalLabel: string;
		adminLabel: string;
		hoursLabel: string;
		visitHeading: string;
		visitName: string;
		visitNote: string;
		visitClosed: string;
		visitCallPrefix: string;
		formEyebrow: string;
		formHeading: string;
		formIntro: string;
		nameLabel: string;
		namePlaceholder: string;
		emailLabel: string;
		emailPlaceholder: string;
		phoneLabel: string;
		wardLabel: string;
		optionalPlaceholder: string;
		topicLabel: string;
		topicPlaceholder: string;
		messageLabel: string;
		messagePlaceholder: string;
		privacyNote: string;
		consentText: string;
		privacyLink: string;
		submitLabel: string;
	};
};

const ContactSection = ({
	phones = [...contactPhones],
	emails = contactEmails,
	enquiryTopics,
	officeHours = "Monday - Friday  8:00AM - 4:00PM",
	address = "Ikorodu - Shagamu Rd, Ikorodu, 104101, Lagos",
	copy = {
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
	},
}: ContactSectionProps) => {
	const contactCards = [
		{
			label: copy.callLabel,
			icon: Phone,
			value: (
				<span className="flex flex-col">
					{phones.map((phone) => (
						<a key={phone.href} href={phone.href} className="transition-colors hover:text-council-gold">
							{phone.label}
						</a>
					))}
				</span>
			),
		},
		{
			label: copy.generalLabel,
			icon: Mail,
			value: (
				<a href={`mailto:${emails.general}`} className="transition-colors hover:text-council-gold">
					{emails.general}
				</a>
			),
		},
		{
			label: copy.adminLabel,
			icon: FileText,
			value: (
				<a href={`mailto:${emails.administrative}`} className="transition-colors hover:text-council-gold">
					{emails.administrative}
				</a>
			),
		},
		{
			label: copy.hoursLabel,
			icon: Clock,
			value: <span>{officeHours}</span>,
		},
	];

	return (
		<>
			<section className="bg-background py-16">
				<div className="mx-auto grid w-full max-w-council items-start gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-16 min-[1408px]:px-0">
					<div className="flex flex-col gap-4">
						<TypewriterText
							as="h2"
							text={copy.deskHeading}
							className="whitespace-pre-line text-[32px] font-semibold leading-10 text-council-green sm:text-[42px] sm:leading-[48px]"
						/>
						<p className="text-[17px] leading-[26px] text-council-subtle">{copy.deskDescription}</p>
						<ul className="mt-2 flex flex-col gap-4">
							{contactCards.map((card) => {
								const Icon = card.icon;
								return (
									<li key={card.label} className="flex items-center gap-4 rounded-[20px] bg-council-card p-5">
										<span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-council-image text-council-green">
											<Icon className="size-5" aria-hidden="true" />
										</span>
										<div className="min-w-0">
											<p className="text-xs font-medium uppercase tracking-[1px] text-council-gold">{card.label}</p>
											<div className="mt-2 break-words text-base font-medium leading-[27px] text-council-green sm:text-lg">{card.value}</div>
										</div>
									</li>
								);
							})}
						</ul>
					</div>
					<ContactForm inbox={emails.general} topics={enquiryTopics} copy={copy} />
				</div>
			</section>

			<section className="bg-white py-16">
				<div className="mx-auto grid w-full max-w-council items-center gap-10 px-5 md:px-10 lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)] lg:gap-16 min-[1408px]:px-0">
					<LocalImage
						src={figmaAssets.news.councilArchive.src}
						alt={figmaAssets.news.councilArchive.alt}
						className="aspect-[620/380] w-full rounded-[20px]"
						sizes="(min-width: 1024px) 620px, calc(100vw - 40px)"
					/>
					<div className="flex flex-col gap-6">
						<h2 className="text-[32px] font-medium leading-10 text-council-green sm:text-[42px] sm:leading-[48px]">{copy.visitHeading}</h2>
						<p className="text-xl leading-[30px] text-council-green">
							{copy.visitName}
							<br />
							{address}
						</p>
						<p className="text-base font-medium leading-6 text-council-subtle">
							{copy.visitNote}
							<br />
							{copy.hoursLabel}: {officeHours}.
							<br />
							{copy.visitClosed}
						</p>
						{phones[0] ? (
							<a href={phones[0].href} className="w-fit text-base leading-6 text-council-green underline underline-offset-4 transition-colors hover:text-council-gold">
								{copy.visitCallPrefix} {phones[0].label}
							</a>
						) : null}
					</div>
				</div>
			</section>
		</>
	);
};

export default ContactSection;
