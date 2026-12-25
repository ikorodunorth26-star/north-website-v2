import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { LocalImage } from "@/components/reususables/site";
import { managementDirectory, managementOverview, managementRelated, type ManagementOfficer } from "@/lib/content/management-team";
import { personProfileCopy } from "@/lib/content/people";
import { cn } from "@/lib/utils";

import PersonPhoneLink from "./person-phone-link";
import PersonProfileChip from "./person-profile-chip";

const ManagementOfficerCard = ({ officer, profileHref }: { officer: ManagementOfficer; profileHref?: string }) => {
	const identity = (
		<>
			<h3 className="text-xl font-medium leading-7 text-council-green lg:text-[21px] lg:leading-7">{officer.name}</h3>
			<p className="text-sm font-medium leading-5 text-council-gold">{officer.role}</p>
		</>
	);

	return (
		<article className="flex h-full flex-col gap-4 rounded-[20px] bg-council-card p-3">
			<div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-council-image">
				{profileHref ? (
					<Link
						href={profileHref}
						aria-label={`${officer.name}, ${personProfileCopy.viewProfile}`}
						className="absolute inset-0 block focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-council-lime">
						<LocalImage
							src={officer.image.src}
							alt={officer.image.alt}
							className="absolute inset-0"
							imageClassName={cn("object-cover", officer.portraitFocus ?? "object-[center_12%]")}
							sizes="(min-width: 1024px) 387px, (min-width: 600px) 50vw, 100vw"
						/>
					</Link>
				) : (
					<LocalImage
						src={officer.image.src}
						alt={officer.image.alt}
						className="absolute inset-0"
						imageClassName={cn("object-cover", officer.portraitFocus ?? "object-[center_12%]")}
						sizes="(min-width: 1024px) 387px, (min-width: 600px) 50vw, 100vw"
					/>
				)}
				{officer.phone ? <PersonPhoneLink phone={officer.phone} /> : null}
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

type ManagementTeamSectionProps = {
	profileHrefs?: Map<string, string>;
	officers?: ManagementOfficer[];
	overview?: typeof managementOverview;
	directoryTitle?: string;
	directoryDescription?: string;
	related?: typeof managementRelated;
};

const ManagementTeamSection = ({
	profileHrefs,
	officers = managementDirectory.officers,
	overview = managementOverview,
	directoryTitle = managementDirectory.title,
	directoryDescription = managementDirectory.description,
	related = managementRelated,
}: ManagementTeamSectionProps) => {
	return (
		<>
			<section className="bg-[#ece8db] py-16">
				<div className="mx-auto flex w-full max-w-council flex-col gap-10 px-5 md:px-10 min-[1408px]:px-0">
					<p className="inline-flex w-fit items-center rounded-[32px] bg-white px-6 py-3.5 text-base font-medium text-council-green">{overview.eyebrow}</p>
					<div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
						<h2 className="max-w-[391px] text-[32px] font-medium leading-10 text-council-green sm:text-[40px] lg:text-[46px] lg:leading-[56px]">{overview.heading}</h2>
						<p className="max-w-[529px] text-lg font-medium leading-7 text-council-subtle lg:text-xl lg:leading-8">{overview.description}</p>
					</div>
					<ul className="grid gap-8 lg:grid-cols-3 lg:gap-10">
						{overview.responsibilities.map((item) => (
							<li key={item.title} className="max-w-[400px]">
								<h3 className="text-2xl font-medium leading-9 text-council-green">{item.title}</h3>
								<p className="mt-3 text-lg font-medium leading-7 text-council-subtle">{item.description}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="bg-background py-16">
				<div className="mx-auto w-full max-w-council px-5 md:px-10 min-[1408px]:px-0">
					<div className="max-w-[720px]">
						<h2 className="text-[32px] font-medium leading-10 text-council-green sm:text-[42px] sm:leading-[48px] lg:text-[52px] lg:leading-[60px]">{directoryTitle}</h2>
						<p className="mt-4 text-lg font-normal leading-7 text-council-subtle">{directoryDescription}</p>
					</div>
					{officers.length ? (
						<ul className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
							{officers.map((officer) => (
								<li key={officer.name}>
									<ManagementOfficerCard officer={officer} profileHref={profileHrefs?.get(officer.name)} />
								</li>
							))}
						</ul>
					) : (
						<p className="mt-7 rounded-[20px] bg-card p-8 text-council-subtle">No management officers are listed right now.</p>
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

export default ManagementTeamSection;
