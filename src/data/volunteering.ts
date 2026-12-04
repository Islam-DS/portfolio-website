import type { WorkPhoto } from "./journey";

/** Volunteering experience, transcribed from the CV. Newest first. */
export interface VolunteerItem {
  organization: string;
  /** Role as stated in the CV text. */
  role: string;
  period: string;
  startYear: string;
  endYear: string;
  location: string;
  summary: string;
  /** Phrases bolded in the CV — each must appear verbatim in `summary`. */
  emphasis: string[];
  /** Photos as evidence (faces other than mine blurred). */
  photos?: WorkPhoto[];
}

export const volunteering: VolunteerItem[] = [
  {
    organization: "M.A.D (Making A Difference)",
    role: "Member · Finance & Fundraising",
    period: "4 Apr 2019 – Present",
    startYear: "2019",
    endYear: "Now",
    location: "Dhaka",
    summary:
      "As a member of M.A.D. (Making A Difference), I look after our finances: I raise funds through my network and contacts in Bangladesh and abroad, and manage how they are distributed. The work runs all year round, as far as our funds allow, not only in disasters and emergencies. It supports rural communities in Bangladesh through winter clothing drives, women's empowerment, blood donation campaigns, and flood relief. Our mission is simple: to stand with people in need and make a difference.",
    emphasis: [
      "I look after our finances",
      "raise funds through my network and contacts in Bangladesh and abroad",
      "all year round",
      "winter clothing drives, women's empowerment, blood donation campaigns, and flood relief",
      "to stand with people in need and make a difference.",
    ],
  },
  {
    organization: "Laboratorians Red Crescent Alumni Association (LRCAA)",
    role: "Advisor Panel Member",
    period: "7 Jan 2017 – Present",
    startYear: "2017",
    endYear: "Now",
    location: "Dhaka",
    summary:
      "I have been part of the Red Crescent at Government Laboratory High School since 2017: first as Parade Commander and Unit In-Charge of the school's Red Crescent team (2017–2020), then as a senior committee member of the same team (2020–2025), and now on the advisor panel of its alumni association, LRCAA. With the other advisors, I guide the juniors and help them run the organisation in a proper, organised way. Our work focuses on three things: first aid training for every student in the school, blood donation drives across Dhaka and beyond, and fundraising for emergency cases. As Parade Commander, I led the national annual parade and received a prestigious award from the City Mayor for my leadership, and I spent two hours each week training and mentoring junior members. I am also a certified Search and Rescue (SAR) professional, trained through the Bangladesh Red Crescent Society and the American Red Cross.",
    emphasis: [
      "Parade Commander and Unit In-Charge",
      "senior committee member",
      "advisor panel",
      "first aid training for every student in the school",
      "blood donation drives across Dhaka and beyond",
      "fundraising for emergency cases",
      "led the national annual parade",
      "received a prestigious award",
      "City Mayor",
      "two hours each week",
      "certified Search and Rescue (SAR) professional",
    ],
    photos: [
      {
        src: "/images/volunteering/red-crescent-award.jpg",
        alt: "Glass award plaque from the Red Crescent Unit of Government Laboratory High School, Dhaka, with the Red Crescent emblem",
        caption: "Special honour award, Red Crescent Unit, Govt. Laboratory High School",
      },
      {
        src: "/images/volunteering/red-crescent-group.jpg",
        alt: "Red Crescent unit members in front of the school building holding award plaques; Mahbubul stands at the back in a navy sweater, the others' faces are blurred for privacy",
        caption: "Award day with fellow Red Crescent unit members",
      },
      {
        src: "/images/volunteering/red-crescent-award-pair.jpg",
        alt: "Mahbubul in a navy sweater with a fellow Red Crescent unit member, both holding award plaques in the school grounds; the other face is blurred for privacy",
        caption: "Award day at Govt. Laboratory High School",
      },
    ],
  },
  {
    organization: "English Club of The Laboratorians (E.C.L)",
    role: "Volunteer Manager & Executive Committee Member",
    period: "7 Jan 2016 – 30 Apr 2019",
    startYear: "2016",
    endYear: "2019",
    location: "Dhaka",
    summary:
      "As Volunteer Manager and Executive Committee member of the English Club of the Laboratorians, I played a central role in organizing a prestigious three-day national English competition. I, along with my team, successfully secured sponsorships from major national corporations and managed a large-scale event that drew students from schools, colleges, and universities across the country. Alongside these executive duties, I dedicated two hours weekly to mentoring junior members, providing specialized training in public speaking and leadership tactics.",
    emphasis: [
      "organizing a prestigious three-day national English competition",
      "secured sponsorships from major national corporations",
      "dedicated two hours weekly to mentoring junior members",
      "public speaking and leadership",
    ],
    photos: [
      {
        src: "/images/volunteering/ecl-event.jpg",
        alt: "Large group of English Club members and volunteers with event lanyards on a field; Mahbubul is smiling in the middle right, the others' faces are blurred for privacy",
        caption: "With the English Club team at an event",
      },
    ],
  },
];
