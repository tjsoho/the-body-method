/* ************************************************************
                        NOTES
   The teaching roster.

   Lifted out of /our-people so the home carousel and the Our
   People carousel read from one list: one photo, one spelling of
   a name, one bio. Destined for the `team` Supabase table once
   the admin form lands, which is why the shape is already flat.

   `slug` is the anchor each card links to (/our-people#mel-kitchen)
   and the key the Our People carousel opens a profile from.
   `role` and `teaser` are the condensed card copy, taken from
   that teacher's own words in `fields` below.

   This is the fallback, not the live roster. The studio edits the
   `teachers` row in Supabase and that is what the site draws. This
   is only what renders if that row cannot be read, so it is worth
   keeping in step: taken from the live row on 2026-12-21, all 19
   teachers, which is also what finally cleared Mel Kitchen's
   lorem ipsum out of the repo.
************************************************************ */

import { TIMETABLE_URL } from "@/config/booking";


/* ************************************************************
                        TYPES
************************************************************ */
export type TeacherFieldBlock =
    | { type: "p"; text: string }
    | { type: "ul"; items: string[] };

export type TeacherField = {
    label?: string;
    blocks?: TeacherFieldBlock[];
};

/** What a carousel card draws. The profile sections are not part of it. */
export type TeacherCardFields = Pick<
    Teacher,
    "slug" | "name" | "role" | "teaser" | "image" | "imageAlt"
>;

export type Teacher = {
    name: string;
    /** Anchor id, e.g. "mel-kitchen". */
    slug: string;
    /** One-line discipline summary for the carousel card. */
    role?: string;
    /** One sentence from this teacher's own copy, for the card. */
    teaser?: string;
    image: string;
    imageAlt: string;
    cta?: { href: string; label: string };
    fields: TeacherField[];
};

/* ************************************************************
                        HELPERS
************************************************************ */
/**
 * Whether this teacher has a photograph yet.
 *
 * Adding a teacher in the admin before picking a photo leaves either an
 * empty path or /media/placeholder.svg, and the second one draws a dark
 * grey card with the word "Placeholder" across it, in a row between two
 * real portraits. Both carousels leave those out until a photo lands,
 * at which point the teacher comes back on her own.
 */
export function hasPhoto(teacher: Pick<Teacher, "image">): boolean {
    const src = teacher.image?.trim() ?? "";
    return src !== "" && !src.endsWith("/placeholder.svg");
}

/* ************************************************************
                        DATA
************************************************************ */
export const teachers: Teacher[] = [
    {
        name: "Mel Kitchen",
        slug: "mel-kitchen",
        role: "Yoga, Yin + Breathwork",
        teaser: "I believe that there's a profound healer within each of us.",
        image: "/images/tbm/teacher-mel-kitchen.jpg",
        imageAlt: "Portrait of Mel Kitchen",
        cta: { href: TIMETABLE_URL, label: "FIND A CLASS WITH MEL" },
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Yoga",
                            "Kinesiology",
                            "Fascial Bodywork",
                            "Energetic Anatomy",
                            "Psychology of Energy",
                            "Breathwork",
                            "Yoga Nidra",
                            "Meditation",
                            "Hypnosis (and a bit of magic)",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "I believe that there's a profound healer within each of us. When we know precisely what to do, how to do it and WHY we are doing that... our ability to balance ourselves becomes easier than we once thought. A simple yoga class is completely reinformed with you as your own guide. Our only work as practitioners is to find the courage and the stillness to navigate the inner terrain of our own bodies and stay curious for long enough to excavate each of our own answers from within. I've been a teacher of teachers for years, but now I feel that the 'information' about our subtle bodies once reserved for teachers should just be common knowledge for anyone who's alive." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "My personal philosophy is that each of us already carry exactly what it is that we are looking for. That wisdom is our birthright, and that a good teacher simply points our attention inwards with the right tool to remember whatever it is that we've forgotten. I want people to experience how powerful they are, how vital they are and how effortless wholeness truly is when you stop searching for answers, enoughness, and everything else \"out there\". It's a trick of the mind, but when we rest in the body... it's all here already." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Cornerstone Studio" },
                    {
                        type: "ul",
                        items: [
                            "Wednesdays 6:30pm - Yin, Roll + Release",
                            "Saturdays 8:15am - Vinyasa",
                            "Saturdays 9:30am - Restorative",
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: "Susie Tagarro",
        slug: "susie-tagarro",
        role: "Vinyasa / flow yoga",
        teaser: "Students describe her classes as “healing sessions for the soul”.",
        image: "/images/tbm/teacher-susie-tagarro.jpg",
        imageAlt: "Portrait of Susie Tagarro",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Yoga, Pilates, barre and yin",
                            "Yoga philosophy",
                            "Myofascial roll & release",
                            "Pranayama & meditation",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "With a focus on meditation, breath, and energy, Susie teaches intentional, slow, vinyasa-style sequences that will guide you out of your head and into your body. You’ll leave her classes feeling relaxed, refreshed, rejuvenated, and deeply present. Students describe her classes as “healing sessions for the soul”." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Cornerstone, Wednesday 4.15pm" },
                ],
            },
        ],
    },
    {
        name: "Valeria Niamey",
        slug: "valeria-naimey",
        role: "Yin, Meditation + Yoga",
        teaser: "I want students to leave my classes feeling grounded, relaxed and more connected to themselves.",
        image: "/images/tbm/teacher-valeria-naimey.jpg",
        imageAlt: "Portrait of Valeria Niamey",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "500-hour Yoga Teacher Training with yoga schools based in Guatemala and Bali",
                            "Certificate IV in Purna Yoga (800-hour training) at Byron Yoga Centre",
                            "55-hour Meditation Teacher Training at BIYOME",
                            "50-hour Yin Yoga Teacher Training",
                            "Additional training in Breathwork",
                            "Over four years of teaching experience and more than a decade of personal yoga practice",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "My teaching is rooted in the belief that yoga is an invitation to slow down, reconnect with ourselves and find balance in a fast paced world. I love creating intentional, nurturing spaces where movement becomes a form of self-care, stillness becomes a practice of listening and we learn to meet ourselves with kindness." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I want students to leave my classes feeling grounded, relaxed and more connected to themselves. My intention is to create a safe and welcoming space where they can release tension, quiet the mind, soften into the present moment and reconnect with their natural rhythm. Through Traditional Yoga, Yin Yoga and Meditation, I invite students to embrace stillness, cultivate self-love and discover the beauty of simply being." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Originally from Spain, I feel most at home in nature, especially by the ocean. I’m passionate about conscious living, photography, holistic wellbeing and the little moments that remind us to slow down and appreciate life. My own practice has taught me the importance of finding space to pause, listen and reconnect and I love bringing that same intention into the spaces I create for others." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Cornerstone Studio - Flow Yin on Sundays at 4:30pm and Yin & Meditation on Thursdays at 6:45pm " },
                ],
            },
        ],
    },
    {
        name: "Tallis Jarrah",
        slug: "tallis-jarrah",
        role: "Mat Pilates, Barre + Reformer",
        teaser: "Creative flows, functional strength and plenty of variety, finding the balance between challenge and ease.",
        image: "/images/tbm/teacher-tallis-jarrah.jpg",
        imageAlt: "Portrait of Tallis Jarrah",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Mat Pilates",
                            "Barre",
                            "Reformer",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "My teaching style is always evolving with new inspirations and changing seasons, but I believe in moving with purpose, honouring what your body needs and appreciating the process, not just the progress." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "Creative flows, functional strength and plenty of variety, finding the balance between challenge and ease." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Happiest little Vegemite by the ocean, soaking up the sunshine or making a questionable mess in the kitchen. Exploring my yoga practice and wondering if teacher training is next, or if I’ll keep that magic just for me." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Cornerstone on Mondays at 4:15 pm, Mat Express." },
                ],
            },
        ],
    },
    {
        name: "Iveta Harris",
        slug: "iveta-harris",
        role: "Vinyasa, Barre, Power Pilates + Yin",
        teaser: "My teaching brings together movement, breath and an understanding of the mind and nervous system.",
        image: "/media/1797840344827-iveta-resized-10.jpg",
        imageAlt: "Portrait of Iveta Harris",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "E-RYT® 500 with 10 years of teaching experience",
                            "Diploma in Sport and Recreation",
                            "Pilates & Barre training",
                            "Currently completing a PhD in Cognitive Neuroscience at Bond University",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "My teaching brings together movement, breath and an understanding of the mind and nervous system. I encourage people to practise with curiosity, listening and cultivating awareness." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "My aim is to create a safe space where people can celebrate their uniqueness and work on areas they find challenging, leaving each class feeling stronger, calmer and more grounded." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Outside teaching and research, I love surfing and spending time with my family." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Cornerstone -Monday mornings & Tuesday evenings - vinyasa, slow flow, barre, power Pilates, breathwork, yin and meditation" },
                ],
            },
        ],
    },
    {
        name: "Miki Takumiya",
        slug: "miki-takumiya",
        role: "Reformer Pilates",
        teaser: "I want clients to leave each session feeling stronger, lighter, and more connected to themselves.",
        image: "/images/tbm/teacher-miki-takumiya.jpg",
        imageAlt: "Portrait of Miki Takumiya",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Balanced Body Comprehensive Pilates Certified",
                            "Scoliosis Pilates",
                            "Pre Postnatal Pilates",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "My teaching focuses on mindful, natural movement that builds strength, mobility, and body awareness. I believe Pilates is not about pushing your body to its limits, but about understanding your body, moving with greater ease, and finding balance through movement and breath. I aim to provide individualized guidance that supports each client's needs and abilities." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I want clients to leave each session feeling stronger, lighter, and more connected to themselves, both physically and mentally. My goal is to create a supportive space where people can move with confidence, feel comfortable in their bodies, and develop sustainable strength that carries into everyday life." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "With a background in swimming and water skiing, I first discovered Pilates in Japan. Living with scoliosis myself, I have experienced how Pilates can help improve body awareness, balance, and the way we move through daily life. My own journey has shaped my passion for helping others find movement that feels supportive, natural, and right for their bodies." },
                    { type: "p", text: "Outside the studio, you'll often find me surfing, spending time by the ocean, or enjoying nature." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Tugun Studio - Reformer Classes " },
                    {
                        type: "ul",
                        items: [
                            "Fridays 3pm Group class",
                            "Saturdays 6:45, 8:00, 9:15am Group classes, 10:30am Semi private class",
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: "Chanel Korhonen",
        slug: "chanel-korhonen",
        role: "Mat + Reformer Pilates, Yoga, Breathwork",
        teaser: "I want people to leave class feeling stronger, more present and a little more at home in their bodies.",
        image: "/images/tbm/teacher-chanel-korhonen.jpg",
        imageAlt: "Portrait of Chanel Korhonen",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Mat Pilates",
                            "Reformer Pilates",
                            "Yoga teacher",
                            "Certified breathwork practitioner",
                            "Sound healer",
                            "Zen Thai Shiatsu Level 1 practitioner",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "After spending much of my early career in the corporate legal world, I came to understand how easy it is to become disconnected from ourselves when we spend so much time in our heads. Movement became a way back to myself, and that experience continues to shape how I teach." },
                    { type: "p", text: "I believe movement is about more than what our bodies can do. It’s an opportunity to slow down, develop a deeper awareness of ourselves and reconnect with how we feel, rather than how much we can achieve. My approach blends intelligent, intentional sequencing with somatic awareness, breath and nervous system regulation, creating practices that make space for both strength and softness, on and off the mat." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I want people to leave class feeling stronger, more present and a little more at home in their bodies. I hope to create an environment where people feel comfortable meeting themselves where they are, exploring what they’re capable of, with curiosity over judgment and discovering that movement can be both challenging and deeply restorative." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Outside the studio, I’m usually chasing a sunrise, rolling out my yoga mat, searching for my next waterfall hike or getting lost in a good book. I’m endlessly curious about the ways we move through the world, both physically and emotionally, and love sharing that curiosity through my classes and by mentoring emerging instructors as they find their own voice in the industry." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Cornerstone - Monday evenings 5:15pm Vinyasa & 6:30pm Yin Yoga" },
                ],
            },
        ],
    },
    {
        name: "Victoria Richter",
        slug: "victoria-richter",
        role: "Pilates, Barre, Stretch + Breathwork",
        teaser: "I want people to leave my classes feeling more connected to themselves, stronger in their bodies and calmer in their minds.",
        image: "/images/tbm/teacher-victoria-richter.jpg",
        imageAlt: "Portrait of Victoria Richter",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Pilates",
                            "Barre",
                            "Stretch & Breathwork Facilitator",
                            "Dance background",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "I believe movement is about learning to listen to your body and discovering what it needs in each moment. Sometimes that means slowing down, finding stillness and grounding yourself; other times, it means building strength, challenging your limits and getting your energy flowing. My classes create space for both — from powerful Pilates and Barre to slow, mindful movement and deep release." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I want people to leave my classes feeling more connected to themselves, stronger in their bodies and calmer in their minds. Whether they come to sweat, release tension or simply take a moment for themselves, I hope they leave feeling good in their own skin." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Originally from Germany, I followed my love for movement and a more intentional way of living to the Australian coast. Alongside teaching, I founded SYSTR, an activewear brand born from my own experience as a movement teacher and my desire to feel comfortable, confident and supported in everything I do. I create timeless, long-lasting pieces designed to move with you, with colours and designs inspired by the ocean, nature and my new home on the Australian coast." },
                    { type: "p", text: "You’ll usually find me in the ocean, surfing. On my free weekends, I love heading out camping, disconnecting from my phone and reception, chasing good waves and spending quality time with friends. I’m happiest outdoors, surrounded by nature and the simple things in life." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "I currently teach at the Cornerstone studio, offering Mat Pilates, Power Pilates, Barre and Stretch classes. My sessions range from energising, strength-focused workouts to slower, grounding practices that invite you to reconnect with your body and breath. I also started teaching Intro to Ballet Workshops, creating a welcoming space for adults to reconnect with dance, explore ballet fundamentals and experience the joy of movement, regardless of their previous dance experience." },
                ],
            },
        ],
    },
    {
        name: "Phoebe Paton",
        slug: "phoebe-paton",
        role: "Mat Pilates + Yoga",
        teaser: "The mat is a place where you can arrive and can give back to yourself in a positive and loving way.",
        image: "/media/1797838292178-phoebe.jpeg",
        imageAlt: "Portrait of Phoebe Paton",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "100hr Mat Pilates",
                            "200hr Yoga Teacher Training",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "To help guide people through movement as a way to feel empowered, more connected and at home in their body and energy. The mat is a place where you can arrive and can give back to yourself in a positive and loving way." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I want people to experience Yoga and Pilates as a mindful practice that allows them to step out of the rush of everyday life and give themselves the time to focus on feeling into our bodies, move with the breath and create space to be present with ourselves. People will feel challenged yet empowered by what they’re capable of and leave the mat feeling grounded yet energised!" },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Outside of teaching I enjoy spending time in nature, walks along the beach with a coffee, studying Kinesiology and getting into my own practice when I can!" },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Cornerstone" },
                    {
                        type: "ul",
                        items: [
                            "Tuesday 5am - Barre",
                            "Tuesday 6am - Power Pilates",
                            "Tuesday 7am - Slow Flow Yoga",
                            "Sunday 4:30pm - Yin Yoga",
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: "Kassie Redmond",
        slug: "kassie-redmond",
        role: "STOTT Pilates: Mat, Barre + Reformer",
        teaser: "My philosophy is centered around moving with intention, precision and control.",
        image: "/images/tbm/teacher-kassie-redmond.jpg",
        imageAlt: "Portrait of Kassie Redmond",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "STOTT Pilates Mat, Barre, Reformer, Cadillac Chair & Barrels",
                            "STOTT Injuries and Special Populations",
                            "Workshops in athletic conditioning, jumpboard and rotational discs",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "My philosophy is centered around moving with intention, precision and control. I believe the bigger movements aren't always better. Sometimes, the smallest movements are the ones that create the greatest impact. Every movement has a purpose and focusing on the deeper muscle groups, proper technique to build a strong foundation are just as important as the bigger movements. My goal is for every client to leave feeling stronger, more confident, and accomplished, while building a deeper understanding of their body and how it moves." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "My goal is for every client to leave feeling stronger, more confident, and accomplished, while building a deeper understanding of their body and how it moves. I want every session to be challenging, rewarding, and most importantly enjoyable." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "I grew up dancing and first discovered Pilates as a way to complement my dance training, little did I know I would fall in love with the movement and make it my career. After travelling overseas performing, I found my way back to Pilates and feel so lucky that I get to share my passion with others every day." },
                    { type: "p", text: "Outside the studio, I'm a mum of two busy, sporty kids. If I'm not teaching pilates, you'll normally find us enjoying the beach or me in the car driving them from one activity to the next." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Tugun - Tues, Thurs & Friday mornings." },
                ],
            },
        ],
    },
    {
        name: "Ellie Maynard",
        slug: "ellie-maynard",
        role: "Mat, Barre + Reformer Pilates",
        teaser: "She truly believes Pilates is for everybody.",
        image: "/media/1797840013532-ellie.jpg",
        imageAlt: "Portrait of Ellie Maynard",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Mat Pilates",
                            "Barre",
                            "Reformer Pilates",
                            "Pre- and postnatal training",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "Ellie is passionate about creating an environment where everyone feels welcome, comfortable and safe. She truly believes Pilates is for everybody. Her teaching style combines challenging, feel-good movement with plenty of laughs and a reminder not to take yourself too seriously." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "Her goal is for everyone to walk out of class feeling happier, more confident and a little taller than when they walked in, with a satisfying spicy burn to remind them they've worked hard (especially walking down those stairs at Cornerstone!)." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "When she’s not teaching Pilates, she’s working at school as a teachers aide or you can find her hanging out with her husband and doggo by the beach." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "You can catch Ellie teaching Wednesday mornings at Tugun and Wednesday and Friday afternoons at Cornerstone. She can't wait to move, laugh and get those muscles burning with you!" },
                ],
            },
        ],
    },
    {
        name: "Georgie Elgey",
        slug: "georgie-elgey",
        role: "Pilates + Barre",
        teaser: "Georgie's classes focus on a total body workout, building strength and confidence whilst feeling safe and supported.",
        image: "/media/1797840342762-georgie-22.jpg",
        imageAlt: "Portrait of Georgie Elgey",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Pilates",
                            "Barre",
                            "Pre and postnatal certified",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "Georgie's functional movement method is designed to build strength and confidence in all bodies, from Pilates beginners, to professional athletes, to pre and post natal mama’s. Georgie’s teaching approach is warm, supportive and encouraging, making you feel safe whilst transforming your mind and body." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "Georgie's classes focus on a total body workout, building strength and confidence whilst feeling safe and supported." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Georgie has been teaching and practising Pilates for over 10 years with a background in dance from a young age. She spends her days looking after her three young children, going to the beach and being in nature as much as she can." },
                    { type: "p", text: "Georgie has a particular interest in helping pre and post natal mamas whilst on their movement journey after experiencing her own unique pregnancies." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Cornerstone - Pilates and Barre" },
                ],
            },
        ],
    },
    {
        name: "Maria Roch Nieto",
        slug: "maria-roch-nieto",
        role: "Reformer + Mat Pilates",
        teaser: "I believe great movement comes from understanding, not just repetition.",
        image: "/media/placeholder.svg",
        imageAlt: "Portrait of Maria Roch Nieto",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "STOTT PILATES® Reformer Certified",
                            "Polestar Pilates Mat Certified",
                            "Ongoing studies in anatomy, biomechanics and movement",
                            "Training across the full Pilates repertoire, including the Reformer, Cadillac, Chair and Arc Barrel",
                        ],
                    },
                    { type: "p", text: "Originally trained in Industrial Design Engineering, I bring a natural curiosity for how things work, how the body moves and how seemingly small details can transform the way we move." },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "I believe great movement comes from understanding, not just repetition. My approach combines precision, creativity and a strong understanding of the body to create purposeful classes that challenge you to move with greater awareness, control and confidence." },
                    { type: "p", text: "I love exploring the balance between strength and mobility, bringing intention to every movement while encouraging clients to discover what their bodies are truly capable of." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I want people to leave class with a fresh perspective on movement. To have discovered a new challenge, understood something about their bodies they hadn't noticed before, or experienced a movement in a completely different way. For me, the most rewarding part of teaching is seeing those small moments of discovery that gradually change the way someone moves." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "My relationship with movement started long before Pilates, through years of yoga, barre and even horse riding. After experiencing injuries of my own, I discovered how transformative Pilates could be, not only in rebuilding strength and movement, but in changing the way I understood my body. That experience eventually inspired me to completely change careers and turn my passion into my profession." },
                    { type: "p", text: "Outside the studio, you’ll usually find me by the ocean, exploring somewhere outdoors, chasing a new adventure or enjoying a slow coffee." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Reformer Pilates & Semi-Private." },
                ],
            },
        ],
    },
    {
        name: "Tamsyn Moore",
        slug: "tamsyn-moore",
        role: "Mat, Reformer + Clinical Pilates",
        teaser: "I want every client to leave feeling stronger, more connected, confident and energised.",
        image: "/media/1797840346886-tamsyn-18.jpg",
        imageAlt: "Portrait of Tamsyn Moore",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Mat Pilates",
                            "Reformer Pilates",
                            "Clinical Pilates",
                            "Diploma-qualified Clinical Pilates Instructor and Personal Trainer",
                            "Over 13 years of experience in the health and fitness industry",
                            "Pre and postnatal certified",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "My teaching philosophy is centred around mindful movement, intelligent programming and helping people build strength, confidence and connection with their bodies. I believe Pilates should be purposeful, empowering and accessible, with a focus on quality of movement, individual needs and long-term wellbeing." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I want every client to leave feeling stronger, more connected, confident and energised. My goal is to create an environment where people feel supported, challenged and empowered, while developing strength, mobility and a deeper appreciation for what their bodies can do." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Outside the studio, I’m a mum to my beautiful son, Luis, and love spending time outdoors, particularly by the ocean. I’m passionate about health, movement and the importance of staying strong and active through every stage of life. I’m particularly interested in women’s health, midlife movement and helping women navigate the physical changes that come with different stages of life." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "The Body Method – Reformer Pilates, Clinical Pilates and personalised movement sessions." },
                ],
            },
        ],
    },
    {
        name: "Brittany Beattie",
        slug: "brittany-beattie",
        role: "Mat + Studio Pilates, Barre",
        teaser: "I want people to experience joy in community, confidence in their abilities, a deeper connection to their body and freedom through movement.",
        image: "/media/1797840032205-brittany.jpg",
        imageAlt: "Portrait of Brittany Beattie",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Polestar Pilates Cert. IV Mat Work",
                            "Polestar Pilates Diploma of Studio Pilates",
                            "Barre",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "I want to create a safe community where everyone feels encouraged to move freely, feel good in their bodies and reach their individual potential. I believe in nurturing the mind-body connection, finding joy in movement and appreciating what our bodies can do. Through mindful and purposeful movement, I aim to help people build and challenge their strength, mobility, balance and flexibility, while developing confidence and a deeper understanding of their bodies. Above all, I want every person to leave feeling stronger, more connected and happier than when they arrived." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I want people to experience joy in community, confidence in their abilities, a deeper connection to their body and freedom through movement." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "I’m 27 years old. I moved from Sydney at the beginning of 2026 with my husband. I love reading, the beach and going on walks." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "I mainly teach at Tugun Beach and sometimes cover at Cornerstone." },
                    {
                        type: "ul",
                        items: [
                            "Monday - 5:45am, 7am, 8:15am and 9:30am studio classes",
                            "Wednesday - 10:30am and 11:30am semi private",
                            "Thursday - 11am semi private, 12pm studio class",
                        ],
                    },
                ],
            },
        ],
    },
    {
        name: "Aimee Woods",
        slug: "aimee-woods",
        role: "Mat + Reformer Pilates, Yoga + Barre",
        teaser: "An encouraging, inclusive environment where clients feel empowered to move with confidence, build strength, improve mobility and appreciate what their bodies can achieve.",
        image: "/media/1797840030422-aimee.jpg",
        imageAlt: "Portrait of Aimee Woods",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Mat and Reformer Pilates (Polestar Pilates)",
                            "Multistyle Yoga (Trimurti)",
                            "Pre and Postnatal Yoga (Bliss Baby)",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "Aimee blends the science of movement with the art of mindful practice, drawing on anatomy, biomechanics and the precision of classical ballet to integrate intentional movement, technical integrity and the mind-body connection." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "An encouraging, inclusive environment where clients feel empowered to move with confidence, build strength, improve mobility and appreciate what their bodies can achieve." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Outside the studio, she loves health, wellness, lifelong learning and exploring where clinical science meets holistic wellbeing. Currently undertaking a Masters of Osteopathic Medicine." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Mat, Reformer, Yoga and Barre cover." },
                ],
            },
        ],
    },
    {
        name: "Kelly Rooney",
        slug: "kelly-rooney",
        role: "Pilates, Barre + Yoga",
        teaser: "Show up as you are, on the days you feel like it and on the days you don't.",
        image: "/media/1797840690656-tbm-jan-2023-413.jpg",
        imageAlt: "Portrait of Kelly Rooney",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Pilates, barre and yoga instructor",
                            "Registered osteopath (Master of Osteopathic Medicine)",
                            "Pre and postnatal certified",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "Show up as you are, on the days you feel like it and on the days you don't. My classes are a chance to tune in to your body and switch off from everything else: challenging, fun, varied and grounding." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "Feeling connected to yourself, each other, nature and something bigger than us all." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Teaching group fitness and barre was my first job back in 2015 while I was studying business at college in the USA. I never thought I'd still be teaching 10+ years later, and so many of my closest friends have come from classes. Alongside teaching, I work locally as an osteopath with a special interest in women's pelvic health." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "The Body Method, Cornerstone. Pilates, barre and yoga." },
                ],
            },
        ],
    },
    {
        name: "Mela Itajahy",
        slug: "mela-itajahy",
        role: "STOTT Pilates + Yoga",
        teaser: "A strong, mindful and empowering session where people feel connected to their bodies, challenged and refreshed.",
        image: "/media/1797840028832-mela.jpg",
        imageAlt: "Portrait of Mela Itajahy",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "Certificate III in Fitness",
                            "STOTT PILATES Certificate IV – Mat, Reformer & Apparatus",
                            "800-hour Purna Yoga Certification",
                            "Kids Yoga Certification",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "My teaching philosophy is centred around slow, controlled and intentional movement. Using breath to guide movement, building strength from within and creating a deeper connection to the body. An opportunity to move mindfully, challenge yourself and slow the mind." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "A strong, mindful and empowering session where people feel connected to their bodies, challenged and refreshed." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Originally from Florida, USA! Former collegiate basketball player. Lover of food, movement, the beach and spending time with my two boys." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Tugun Studio Pilates - Sunday 9am & 10am" },
                ],
            },
        ],
    },
    {
        name: "Gina Price",
        slug: "gina-price",
        role: "Pilates + Yoga",
        teaser: "To help you build a resilient body that keeps you doing the things you love.",
        image: "/media/placeholder.svg",
        imageAlt: "Portrait of Gina Price",
        fields: [
            {
                label: "Discipline / qualifications",
                blocks: [
                    {
                        type: "ul",
                        items: [
                            "200HR Yoga Teacher Training with East + West Yoga 2019",
                            "Cert IV Matwork and Reformer Pilates with Breathe Education 2021",
                            "Master Your Yoga Anatomy with Celest Pereira 2022",
                            "Scolio-Pilates Module 1 + 2 2024",
                            "200HR Yoga Teacher Training with Amy Carmody 2025",
                            "Diploma of Professional Pilates Instruction (Pilates ITC) - Current",
                            "Mobility and Asana with Carling Harps 50HR - Current",
                            "Pre and postnatal certified",
                        ],
                    },
                ],
            },
            {
                label: "Teaching philosophy",
                blocks: [
                    { type: "p", text: "To help you build a resilient body that keeps you doing the things you love." },
                ],
            },
            {
                label: "What I want people to experience",
                blocks: [
                    { type: "p", text: "I’d like you to leave my class feeling stronger, more connected and more trusting in your body. My classes have a strong alignment focus to help you deepen your understanding of your body and your practice. Whether in a group class or private session, I aim to create a supportive space where movement is tailored to the individual, encouraging you to explore, build confidence and discover what your body is capable of." },
                ],
            },
            {
                label: "Personal detail",
                blocks: [
                    { type: "p", text: "Originally from the UK, I’ve recently moved to Australia after 7 years in New Zealand. When I’m not teaching, I’m often found reading, running along the coast or at the beach with my dog, Zeb." },
                ],
            },
            {
                label: "Studio + classes",
                blocks: [
                    { type: "p", text: "Mondays and Wednesdays at Tugun." },
                ],
            },
        ],
    },
];

/* ************************************************************
                        CMS PAGE ROW
   The roster is shared by the home strip and /our-people, so it
   lives in its own `pages` row under the slug below rather than
   inside either page's content. One row, one source of truth, no
   drift between the two carousels.

   The home editor writes the card-facing fields (photo, name,
   role, teaser, link). A teacher's long-form `fields` ride along
   on save untouched, so they are ready for the Our People editor
   to pick up without a migration.
************************************************************ */

export const TEACHERS_SLUG = "teachers";

export type TeachersContent = { teachers: Teacher[] };

export const teachersPageFallbackData = {
    slug: TEACHERS_SLUG,
    title: "Our teachers",
    description: "The teaching roster, shared by the home page and /our-people.",
    content: { teachers },
};
