// Centralized navigation structure — the redesigned, consolidated IA.
// Compare with content-inventory.md: this collapses the old site's duplicate
// calendar and public-notices entries into single locations, and groups
// compliance-heavy District content under clearer headings.

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  {
    label: "Admissions",
    href: "/admissions/",
    children: [
      { label: "Apply", href: "/admissions/" },
      { label: "Lottery Results", href: "/admissions/lottery-results/" },
      { label: "Open House", href: "/admissions/open-house/" },
      { label: "High School", href: "/admissions/high-school/" },
      { label: "Academic Success", href: "/admissions/academic-success/" },
      { label: "New Student Forms", href: "/admissions/forms/" },
    ],
  },
  {
    label: "Our District",
    href: "/district/",
    children: [
      { label: "Overview", href: "/district/" },
      { label: "Meet the Team", href: "/district/team/" },
      { label: "Curriculum", href: "/district/curriculum/" },
      { label: "Board of Trustees", href: "/district/board/" },
      { label: "Reports & Compliance", href: "/district/compliance/" },
      { label: "HIB Policy", href: "/district/hib/" },
    ],
  },
  {
    label: "Departments",
    href: "/departments/",
    children: [
      { label: "Overview", href: "/departments/" },
      { label: "Food Services", href: "/departments/food-services/" },
      { label: "Technology", href: "/departments/technology/" },
      { label: "Athletics", href: "/departments/athletics/" },
    ],
  },
  {
    label: "Families",
    href: "/families/",
    children: [
      { label: "Overview", href: "/families/" },
      { label: "School Wide Forms", href: "/families/forms/" },
      { label: "Assessments", href: "/families/assessments/" },
      { label: "Technology Support", href: "/families/technology-support/" },
      { label: "School Payments", href: "/families/payments/" },
      { label: "NEHS", href: "/families/nehs/" },
      { label: "PTO", href: "https://www.empowermentacademypto.com/" },
    ],
  },
  {
    label: "Public Notices",
    href: "/public-notices/",
    children: [
      { label: "Notices", href: "/public-notices/" },
      { label: "Meeting Agendas & Minutes", href: "/public-notices/meetings/" },
      { label: "RFPs & Bids", href: "/public-notices/bids/" },
    ],
  },
  {
    label: "Careers",
    href: "/careers/",
    children: [
      { label: "Working at EA", href: "/careers/" },
      { label: "Job Postings", href: "https://apply.workable.com/empowerment-academyand-beloved-community-charter-schools/" },
    ],
  },
  { label: "Calendar", href: "/calendar/" },
];

export const utilityLinks: NavItem[] = [
  { label: "Staff Directory", href: "/district/team/" },
  { label: "Food Menus", href: "https://empacad.nutrislice.com/menu" },
  { label: "ClassLink Launchpad", href: "https://launchpad.classlink.com/eacsnj" },
  { label: "Support Request", href: "https://eacsnj.incidentiq.com/guest/24PND7S8/remotesupport#top" },
];
