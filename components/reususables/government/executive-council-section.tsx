import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

import { LocalImage } from "@/components/reususables/site";
import { executiveDirectory, executiveOffice, executiveRelated, type ExecutiveMember } from "@/lib/content/executive-council";
import { personProfileCopy } from "@/lib/content/people";
import { cn } from "@/lib/utils";

import PersonProfileChip from "./person-profile-chip";

const ExecutiveMemberCard = ({ member, profileHref }: { member: ExecutiveMember; profileHref?: string }) => {
	const identity = (
		<>
			<h3 className="text-xl font-medium leading-7 text-council-green lg:text-[21px] lg:leading-7">{member.name}</h3>
			<p className="text-xs font-medium uppercase tracking-[0.06em] text-council-gold">{member.role}</p>
		</>
	);

	return (
		<article className="flex flex-col gap-4 rounded-[20px] bg-council-card p-3">
			<div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-council-image">
				{profileHref ? (
					<Link
						href={profileHref}
						aria-label={`${member.name}, ${personProfileCopy.viewProfile}`}
						className="absolute inset-0 block focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-council-lime">
						<LocalImage
							src={member.image.src}
							alt={member.image.alt}
							className="absolute inset-0"
							imageClassName={cn("object-cover", member.portraitFocus ?? "object-[center_12%]")}
							sizes="(min-width: 1024px) 387px, (min-width: 600px) 50vw, 100vw"
						/>
					</Link>
				) : (
					<LocalImage
						src={member.image.src}
						alt={member.image.alt}
						className="absolute inset-0"
						imageClassName={cn("object-cover", member.portraitFocus ?? "object-[center_12%]")}
						sizes="(min-width: 1024px) 387px, (min-width: 600px) 50vw, 100vw"
					/>
				)}
				{profileHref ? <PersonProfileChip href={profileHref} /> : null}
			</div>
			<div className="flex flex-col gap-2.5 px-3 pb-2">
				{profileHref ? (
					<Link href={profileHref} className="flex flex-col gap-2.5 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-green">
						{identity}
					</Link>
				) : (
					identity
				)}
			</div>
		</article>
	);
};

type ExecutiveCouncilSectionProps = {
	directoryTitle?: string;
	directoryDescription?: string;
	related?: typeof executiveRelated;
	chairmanProfileHref?: string | null;
	profileHrefs?: Map<string, string>;
	office?: {
		heading: string;
		introduction: string;
		name: string;
		role: string;
		image: { src: string; alt: string };
		briefLabel: string;
		statement: string;
		paragraphs: string[];
		email: string;
		phone: string;
		phoneHref: string;
		profileLabel: string;
	};
	members?: ExecutiveMember[];
};

const ExecutiveCouncilSection = ({
	chairmanProfileHref,
	profileHrefs,
	office = executiveOffice,
	members = executiveDirectory.members,
	directoryTitle = executiveDirectory.title,
	directoryDescription = executiveDirectory.description,
	related = executiveRelated,
}: ExecutiveCouncilSectionProps) => {
	return (
		<>
			<section className="bg-[#ece8db] py-16">
				<div className="mx-auto flex w-full max-w-council flex-col gap-8 px-5 md:px-10 min-[1408px]:px-0">
					<div className="flex max-w-[640px] flex-col gap-3.5">
						<h2 className="max-w-[500px] text-[32px] font-medium leading-10 text-council-green sm:text-[42px] sm:leading-[48px] lg:text-[52px] lg:leading-[60px]">{office.heading}</h2>
						<p className="max-w-[585px] text-lg font-medium leading-6 text-[#62726a]">{office.introduction}</p>
					</div>
					<div className="overflow-hidden rounded-[24px] bg-white lg:grid lg:grid-cols-[307px_minmax(0,1fr)]">
						<div className="flex flex-col items-center gap-4 bg-council-green px-5 py-8 text-center sm:flex-row sm:gap-6 sm:px-6 sm:text-left lg:flex-col lg:justify-start lg:px-6 lg:pb-8 lg:pt-8 lg:text-center">
							<div className="relative size-28 shrink-0 overflow-hidden rounded-full sm:size-[140px] lg:size-[194px]">
								<LocalImage src={office.image.src} alt={office.image.alt} className="absolute inset-0 bg-transparent" imageClassName="object-cover object-top" sizes="194px" priority />
							</div>
							<div className="min-w-0">
								<p className="text-[22px] font-medium leading-7 text-white sm:text-[27px] sm:leading-8 lg:text-[32px] lg:leading-[38px]">{office.name}</p>
								<p className="mt-2 text-base font-medium text-council-lime lg:text-lg">{office.role}</p>
							</div>
						</div>
						<div id="chairman-brief" className="flex flex-col gap-5 px-6 py-8 sm:px-10 lg:px-12 lg:py-10">
							<p className="text-xs font-normal text-[#62715c]">{office.briefLabel}</p>
							<h3 className="whitespace-pre-line text-[28px] font-medium leading-9 text-council-green sm:text-[36px] sm:leading-[44px] lg:text-[40px] lg:leading-[45px]">{office.statement}</h3>
							<div className="space-y-4 text-base font-normal leading-6 text-council-subtle">
								{office.paragraphs.map((paragraph) => (
									<p key={paragraph}>{paragraph}</p>
								))}
							</div>
							<div className="grid gap-4 sm:grid-cols-2">
								<a href={`mailto:${office.email}`} className="rounded-2xl border border-[#e2e6e0] px-5 py-[18px] transition-colors hover:border-council-green focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-green">
									<p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#62715c]">Email</p>
									<p className="mt-2.5 flex items-center gap-2 text-sm text-council-subtle">
										<Mail className="size-4 shrink-0" aria-hidden="true" />
										<span className="break-all">{office.email}</span>
									</p>
								</a>
								<a href={office.phoneHref} className="rounded-2xl border border-[#e2e6e0] px-5 py-[18px] transition-colors hover:border-council-green focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-green">
									<p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#62715c]">Phone</p>
									<p className="mt-2.5 flex items-center gap-2 text-sm text-council-subtle">
										<Phone className="size-4 shrink-0" aria-hidden="true" />
										{office.phone}
									</p>
								</a>
							</div>
							{chairmanProfileHref ? (
								<Link
									href={chairmanProfileHref}
									className="inline-flex w-fit items-center gap-2.5 rounded-[32px] bg-council-green px-[22px] py-[15px] text-sm font-semibold text-council-lime transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-lime focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-none motion-reduce:hover:translate-y-0">
									{office.profileLabel}
									<ArrowUpRight className="size-[18px]" aria-hidden="true" />
								</Link>
							) : null}
						</div>
					</div>
				</div>
			</section>

			<section className="bg-background py-16">
				<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
					<div className="max-w-[720px]">
						<h2 className="text-[32px] font-medium leading-10 text-council-green sm:text-[42px] sm:leading-[48px] lg:text-[52px] lg:leading-[60px]">{directoryTitle}</h2>
						<p className="mt-4 text-lg font-normal leading-7 text-council-subtle">{directoryDescription}</p>
					</div>
					{members.length ? (
						<ul className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
							{members.map((member) => (
								<li key={`${member.name}-${member.role}`}>
									<ExecutiveMemberCard member={member} profileHref={profileHrefs?.get(member.name)} />
								</li>
							))}
						</ul>
					) : (
						<p className="mt-7 rounded-[20px] bg-card p-8 text-council-subtle">No executive members are listed right now.</p>
					)}
				</div>
			</section>

			<section className="bg-[#eeeadf] py-14">
				<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
					<h2 className="text-[28px] font-medium leading-9 text-council-green sm:text-[32px] sm:leading-[45px]">{related.title}</h2>
					<ul className="mt-8 grid gap-8 lg:grid-cols-3 lg:gap-10">
						{related.links.map((link) => (
							<li key={link.href}>
								<Link href={link.href} className="flex flex-col gap-3 rounded-2xl py-1 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-council-green">
									<span className="inline-flex items-center gap-2 text-[22px] font-medium leading-[31px] text-council-green">
										{link.title}
										<ArrowUpRight className="size-5" aria-hidden="true" />
									</span>
									<span className="text-base leading-6 text-council-subtle">{link.description}</span>
								</Link>
							</li>
						))}
					</ul>
				</div>
			</section>
		</>
	);
};

export default ExecutiveCouncilSection;
