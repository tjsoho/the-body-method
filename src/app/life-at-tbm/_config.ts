/* ************************************************************
   /life-at-tbm content shape and fallback copy.

   Events, workshops and partners all change, which is most of
   why this page exists. They are lists so they can be added to
   and cleared out without a code change.
************************************************************ */

import type { PhotoHeroContent } from "@/components/core/PageHero";
import type { MemberStory } from "@/components/carousel/StoryCarousel";
import {
    HERO_VIDEO_DESKTOP,
    HERO_VIDEO_MOBILE,
} from "@/config/hero-video";

export type Cta = { label: string; href: string };

export type EventCard = {
    id: string;
    /** Small bronze line above the title, e.g. the date and studio. */
    meta: string;
    title: string;
    body: string;
    /** Optional link under the card. */
    linkLabel: string;
    linkHref: string;
    image: string;
    imageAlt: string;
};

export type Partner = {
    id: string;
    name: string;
    href: string;
    logo: string;
};

export type LifeAtTbmContent = {
    hero: PhotoHeroContent;
    lede: { body: string };
    happening: {
        label: string;
        heading: string;
        body: string;
        cards: EventCard[];
    };
    community: {
        label: string;
        heading: string;
        body: string;
        cardLabel: string;
        memberSinceLabel: string;
        stories: MemberStory[];
    };
    workshops: {
        label: string;
        heading: string;
        body: string;
        cards: EventCard[];
        cta: Cta;
    };
    partners: {
        label: string;
        heading: string;
        body: string[];
        items: Partner[];
    };
};

export type LifeAtTbmPageProps = {
    slug: string;
    title: string;
    description: string;
    content: LifeAtTbmContent;
};

export const LIFE_AT_TBM_SLUG = "life-at-tbm";

/** The Nov 2026 shoot. Real photography, beside the placeholders. */
const tbm = (file: string) => `/images/tbm/${file}`;

export const lifeAtTbmFallbackData: LifeAtTbmPageProps = {
    slug: LIFE_AT_TBM_SLUG,
    title: "Life at The Body Method",
    description:
        "More than the hour you spend on the mat. Workshops, events, friendships and the people who make The Body Method.",
    content: {
        hero: {
            heading: "More than the hour you spend on the mat.",
            lines: [
                "Movement brings us together, but some of the best things happen around it.",
            ],
            image: tbm("life-hero.jpg"),
            videoDesktopUrl: HERO_VIDEO_DESKTOP,
            videoMobileUrl: HERO_VIDEO_MOBILE,
            imageAlt:
                "Two members lying on their mats, talking before class",
            imageFocus: "center 50%",
        },
        lede: {
            body: "Life at TBM is a little window into everything that makes The Body Method more than a place to exercise. The people, the friendships, the learning, the experiences and the connections that grow beyond the weekly timetable.",
        },
        happening: {
            label: "WHAT'S HAPPENING",
            heading: "Good things are always worth coming together for.",
            body: "From workshops and special events to movement experiences and opportunities to learn something new, here's what's happening in and around our studios.",
            cards: [
                {
                    id: "event-1",
                    meta: "[Day, date · time · studio]",
                    title: "[Event name]",
                    body: "[One or two lines about the event]",
                    linkLabel: "",
                    linkHref: "",
                    image: tbm("life-event-1.jpg"),
                    imageAlt: "Four members walking out of the studio together",
                },
                {
                    id: "event-2",
                    meta: "[Day, date · time · studio]",
                    title: "[Event name]",
                    body: "[One or two lines about the event]",
                    linkLabel: "",
                    linkHref: "",
                    image: tbm("life-event-2.jpg"),
                    imageAlt: "The headland and the beach looking north to the skyline",
                },
            ],
        },
        community: {
            label: "OUR COMMUNITY",
            heading: "The people make the place.",
            body: "Meet some of the wonderful humans who bring The Body Method to life. The familiar faces, personal stories, shared moments and little things that make our studios feel like somewhere you belong.",
            cardLabel: "\u201cWhy I stay.\u201d",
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
        workshops: {
            label: "WORKSHOPS + LEARNING",
            heading: "Curiosity looks good on everybody.",
            body: "We love creating opportunities to explore movement a little further. From Pilates and barre training to specialist workshops and new ways of understanding your body, there's always something worth learning.",
            cards: [
                {
                    id: "ballet",
                    meta: "[Date · time] · Cornerstone",
                    title: "Intro to Ballet Workshops",
                    body: "Creating a welcoming space for adults to reconnect with dance, explore ballet fundamentals and experience the joy of movement, regardless of their previous dance experience.",
                    linkLabel: "",
                    linkHref: "",
                    image: tbm("life-workshop-ballet.jpg"),
                    imageAlt:
                        "A dancer stretching at the barre in silhouette",
                },
                {
                    id: "barre-body",
                    meta: "[Date · time] · [Studio]",
                    title: "Barre Body Teacher Training",
                    body: "[One or two lines about the training]",
                    linkLabel: "https://barrebody.com.au",
                    linkHref: "https://barrebody.com.au",
                    image: tbm("life-workshop-barre-body.jpg"),
                    imageAlt: "A group sitting on mats during a training session",
                },
                {
                    id: "refill-the-well",
                    meta: "[Date \u00b7 time] \u00b7 [Studio]",
                    title: "Refill the Well",
                    body: "[One or two lines about the session]",
                    linkLabel: "",
                    linkHref: "",
                    image: tbm("life-workshop-refill.jpg"),
                    imageAlt:
                        "A teacher sitting cross-legged while the class rests on their mats",
                },
            ],
            cta: { label: "SEE WHAT'S COMING UP", href: "#whats-on" },
        },
        partners: {
            label: "FRIENDS OF TBM",
            heading: "Good people doing good things.",
            body: [
                "We're lucky to be surrounded by talented practitioners, thoughtful businesses and people who share our belief in taking good care of others.",
                "These are some of the people and brands we're proud to work alongside.",
            ],
            items: [
                {
                    id: "tugun-osteopathy",
                    name: "Tugun Osteopathy",
                    href: "https://www.tugunosteopathy.com/",
                    logo: "/images/tbm-partners/tugun-osteopathy.webp",
                },
                {
                    id: "the-upside",
                    name: "The Upside",
                    href: "https://www.theupside.com.au/",
                    logo: "/images/tbm-partners/the-upside.svg",
                },
                {
                    id: "barre-body",
                    name: "Barre Body Teacher Training",
                    href: "https://barrebody.com.au",
                    logo: "/images/tbm-partners/barre-body.svg",
                },
            ],
        },
    },
};
