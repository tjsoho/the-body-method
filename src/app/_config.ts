import type { MemberStory } from "@/components/Home/WhyPeopleStay";
import type { LifeTile } from "@/components/Home/LifeAtTbm";
import { momenceProductUrl } from "@/config/momence";
import {
    HERO_VIDEO_DESKTOP,
    HERO_VIDEO_MOBILE,
} from "@/config/hero-video";

/**
 * The Body Method — Home page content shape and fallback copy.
 *
 * Every string here comes verbatim from Sarah's approved
 * `DRAFT homepage copy.pdf`. Do NOT paraphrase. Admin edits via the CMS
 * override these per-field; this file is only the fallback on an
 * un-edited DB.
 *
 * Sections are listed in page order. Each one carries both its own copy
 * and any links/images it owns. Lists that grow over time (member
 * stories, teachers, Life at TBM gallery) live in their own tables, not
 * here.
 */

export type Cta = { label: string; href: string };

export type HeroContent = {
    heading: string;
    italicSubheading: string;
    body: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    videoDesktopUrl: string;
    videoMobileUrl: string;
    fallbackImage: string;
    fallbackImageAlt: string;
    /** CSS object-position for the hero still, e.g. "center 40%". */
    imageFocus: string;
};

export type Pillar = { title: string; body: string };
export type BelongContent = {
    headingLead: string;
    headingItalic: string;
    italicLine: string;
    body: string[];
    image: string;
    imageAlt: string;
    /** CSS object-position, so a swapped photo can be re-cropped. */
    imageFocus: string;
    pillars: Pillar[];
};

export type StudioCard = {
    name: string;
    italicLine: string;
    body: string;
    image: string;
    imageAlt: string;
    /** CSS object-position, so a swapped photo can be re-cropped. */
    imageFocus: string;
    ctaLabel: string;
    ctaHref: string;
};
export type TwoStudiosContent = {
    headingLead: string;
    headingItalic: string;
    tugunBeach: StudioCard;
    cornerstone: StudioCard;
    dualHeading: string;
    dualBody: string;
    dualCta: Cta;
};

export type TwentyOneDayStep = { week: string; title: string; body: string; italic?: boolean };
export type TwentyOneDayContent = {
    label: string;
    headingLead: string;
    headingItalic: string;
    italicLine: string;
    body: string;
    priceLine: string;
    steps: TwentyOneDayStep[];
    cta: Cta;
};

export type WhyPeopleStayContent = {
    heading: string;
    italicLine: string;
    /** Bronze label printed above every quote. */
    cardLabel: string;
    /** Words before the year in a caption, e.g. "Member since". */
    memberSinceLabel: string;
    stories: MemberStory[];
};

export type GreatTeachingContent = {
    headingLead: string;
    headingItalic: string;
    body: string[];
    italicCloser: string;
    cta: Cta;
};

export type PrivatePilatesContent = {
    heading: string;
    italicLine: string;
    body: string[];
    image: string;
    imageAlt: string;
    /** CSS object-position, so a swapped photo can be re-cropped. */
    imageFocus: string;
    cta: Cta;
};

export type LifeAtTbmContent = {
    headingLead: string;
    headingItalic: string;
    body: string;
    cta: Cta;
    tiles: LifeTile[];
};

export type FinalCtaContent = {
    headingLead: string;
    headingItalic: string;
    body: string;
    cta: Cta;
    backgroundImage: string;
    backgroundImageAlt: string;
    /** CSS object-position, so a swapped photo can be re-cropped. */
    imageFocus: string;
};

export type HomePageContent = {
    hero: HeroContent;
    belong: BelongContent;
    twoStudios: TwoStudiosContent;
    twentyOneDay: TwentyOneDayContent;
    whyPeopleStay: WhyPeopleStayContent;
    greatTeaching: GreatTeachingContent;
    privatePilates: PrivatePilatesContent;
    lifeAtTbm: LifeAtTbmContent;
    finalCta: FinalCtaContent;
};

export type HomePageProps = {
    slug: string;
    title: string;
    description: string;
    content: HomePageContent;
};

/** Placeholder image path shortcut. */
/** The Nov 2026 shoot. Real photography, beside the placeholders. */
const tbm = (file: string) => `/images/tbm/${file}`;

export const homePageFallbackData: HomePageProps = {
    slug: "home",
    title: "The Body Method | Pilates, Yoga & Movement in Tugun, Gold Coast",
    description:
        "The Body Method is a movement community in Tugun on the Gold Coast, offering Reformer Pilates, Pilates, yoga, barre, private Pilates and more across two studios.",
    content: {
        hero: {
            heading: "Movement that makes a difference far beyond the studio.",
            italicSubheading:
                "Building strength, confidence and capacity for everything life asks of you.",
            body: "Two beautiful Tugun studios with exceptional teachers, personalised movement and a community that genuinely knows your name.",
            primaryCta: {
                label: "START WITH 21 DAYS FOR $99",
                href: momenceProductUrl("immersion21Day"),
            },
            secondaryCta: { label: "EXPLORE BOTH STUDIOS", href: "/studios" },
            videoDesktopUrl: HERO_VIDEO_DESKTOP,
            videoMobileUrl: HERO_VIDEO_MOBILE,
            fallbackImage: tbm("hero-home.jpg"),
            fallbackImageAlt:
                "A full class resting on their mats while the teacher stands at the window",
            imageFocus: "center 45%",
        },
        belong: {
            headingLead: "More than a place to move - ",
            headingItalic: "a place to belong.",
            italicLine: "What makes movement become part of your life?",
            body: [
                "We think it’s great teaching. Being noticed and finding movement that works for your body and people you genuinely look forward to seeing.",
                "That’s what we’ve built The Body Method around.",
            ],
            image: tbm("home-belong.jpg"),
            imageAlt: "A hand resting on the carriage of a Reformer mid-exercise",
            imageFocus: "center 50%",
            pillars: [
                {
                    title: "Exceptional Teaching",
                    body: "Technical, intuitive and adaptive.",
                },
                {
                    title: "Care You Can Feel",
                    body: "Where you are known and supported.",
                },
                {
                    title: "Strength for Life",
                    body: "Movement that supports how you move, work, play and live.",
                },
                {
                    title: "Community That Holds You",
                    body: "A place you actually want to come back to.",
                },
            ],
        },
        twoStudios: {
            headingLead: "Two Studios. ",
            headingItalic: "Two ways to move.",
            tugunBeach: {
                name: "Tugun Beach",
                italicLine:
                    "Reformer Pilates that is personal, precise and intimate.",
                body: "Reformer Pilates with a maximum of six people, giving our teachers the space to watch, adapt, correct and teach the person in front of them.",
                image: tbm("home-studio-tugun.jpg"),
                imageAlt: "A row of Reformers mid-class at Tugun Beach",
                imageFocus: "center 45%",
                ctaLabel: "SEE TUGUN BEACH PILATES",
                ctaHref: "/studios",
            },
            cornerstone: {
                name: "Cornerstone",
                italicLine:
                    "Light filled yoga, mat pilates and movement with variety, genuine energy and a great community.",
                body: "Pilates, yoga, barre, yin, meditation and movement in our beautiful Cornerstone studio - where natural light pours in and the trees feel like part of the room - with more ways to move and more people to move alongside.",
                image: tbm("home-studio-cornerstone.jpg"),
                imageAlt: "A full mat class at Cornerstone with trees through the windows",
                imageFocus: "center 45%",
                ctaLabel: "SEE CORNERSTONE",
                ctaHref: "/studios",
            },
            dualHeading: "Can’t choose? You don’t have to.",
            dualBody:
                "Our Dual Membership combines the personal attention of Tugun Beach with the variety and community of Cornerstone. It is the fullest TBM experience.",
            dualCta: {
                label: "EXPLORE THE DUAL MEMBERSHIP",
                href: "/memberships",
            },
        },
        twentyOneDay: {
            label: "New to TBM?",
            headingLead: "Your first 21 days at ",
            headingItalic: "The Body Method.",
            italicLine:
                "Not just unlimited classes - time to find what works for you.",
            body: "Explore both studios. Try different teachers and ways of moving. Learn what you enjoy and start building a routine that fits your actual life.",
            priceLine: "21 days + 2 studios = $99.",
            steps: [
                { week: "WEEK 1 -", title: "Explore", body: "Meet us. Try things. Get comfortable." },
                { week: "WEEK 2 -", title: "Find Your Rhythm", body: "Discover the classes, teachers and times that work for you." },
                { week: "WEEK 3 -", title: "Build Your Routine", body: "Turn what feels good into something you can keep doing." },
                { week: "THEN -", title: "Choose What’s Next", body: "Find the membership that fits the way you want to move.", italic: true },
            ],
            cta: { label: "START YOUR 21 DAYS", href: momenceProductUrl("immersion21Day") },
        },
        whyPeopleStay: {
            heading: "Why people stay.",
            italicLine:
                "You can tell people what makes a place special - or you can ask the people who keep coming back.",
            cardLabel: "“Why I stay.”",
            memberSinceLabel: "Member since",
            stories: [
                {
                    id: "story-1",
                    quote: "I have been with TBM for 6 years and it is my go to for stability, movement and support. Over that time my pilates sessions have evolved with Sarah and her team being with me every step of the way. Through the physical and emotional highs and lows that life offers, there has always been an option between the two studios for me to step in and meet myself where I am at. TBM is not just another workout spot. Sarah has created a community of teachers and clients that has been built to go the distance. I deeply appreciate the entire crew showing up each and every day.",
                    name: "Christine Flannery",
                    memberSince: "",
                    favouriteClassTeacher: "",
                    image: tbm("home-story-christine.jpg"),
                    imageAlt: "Christine smiling in the studio",
                },
                {
                    id: "story-2",
                    quote: "I joined The Body Method to focus on improving my physical strength and to have something just for me! I've never looked back joining as a member, because I gained more than I anticipated, from the caring, welcoming and friendly instructors that made you feel PHENOMENAL, to the tranquil, very green leafy, scenic and naturally gorgeous studio run by Sarah and her team! It's just a positive happy non-judgemental space to turn up for Pilates and yoga, no matter what is happening in your life, TBM encourages you to be the best version of yourself: physically, emotionally and mentally, which enables you to take that strength/energy into your everyday living, and that's why I love TBM!",
                    name: "Devina Gleeson",
                    memberSince: "",
                    favouriteClassTeacher: "",
                    image: tbm("home-story-devina.jpg"),
                    imageAlt: "Devina hugging another member after class",
                },
            ],
        },
        greatTeaching: {
            headingLead: "Great movement starts with ",
            headingItalic: "great teaching.",
            body: [
                "Our teachers don’t simply deliver classes.",
                "They watch, adapt, gently correct and encourage. They remember what you told them last week. They also know when to challenge you - and when your body needs something different.",
            ],
            italicCloser:
                "Because the quality of the movement depends on the quality of the person teaching it.",
            cta: { label: "MEET OUR PEOPLE", href: "/our-people" },
        },
        privatePilates: {
            heading: "Private Pilates",
            italicLine: "Sometimes you need more than a group class.",
            body: [
                "Private Pilates gives you the space to work one-to-one with an experienced teacher and build movement around your body, your history and what you want to achieve.",
                "Private Pilates for people who want individual attention - whether you're returning from injury, building confidence, navigating pregnancy/postpartum, improving technique or simply want movement built around your body.",
            ],
            image: tbm("home-private-pilates.jpg"),
            imageAlt: "A client's hands resting on the Reformer during a private session",
            imageFocus: "center",
            cta: { label: "EXPLORE PRIVATE PILATES", href: "/private-pilates" },
        },
        lifeAtTbm: {
            headingLead: "Movement is where it starts. ",
            headingItalic: "But some of the best things happen around it.",
            body: "Events, workshops, retreats, walks, coffee, learning, conversations and time spent together - more ways to connect, grow and be part of something.",
            cta: { label: "SEE LIFE AT TBM", href: "/life-at-tbm" },
            tiles: [
                {
                    id: "tile-1",
                    image: tbm("life-tile-group.jpg"),
                    imageAlt:
                        "Members resting on their mats after class",
                    objectPosition: "center",
                },
                {
                    id: "tile-2",
                    image: tbm("life-tile-meditation.jpg"),
                    imageAlt: "A teacher sitting with the class while they rest",
                    objectPosition: "center",
                },
                {
                    id: "tile-3",
                    image: tbm("life-tile-beach.jpg"),
                    imageAlt: "The beach through the palms at Tugun",
                    objectPosition: "center 60%",
                },
            ],
        },
        finalCta: {
            headingLead: "Come and see ",
            headingItalic: "how it feels.",
            body: "21 days + 2 studios and unlimited classes = $99.",
            cta: { label: "START YOUR 21 DAYS", href: momenceProductUrl("immersion21Day") },
            backgroundImage: tbm("home-final-cta.jpg"),
            backgroundImageAlt: "A class lying back on their mats at the end of a session",
            imageFocus: "center",
        },
    },
};
