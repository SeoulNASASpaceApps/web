import type { Award, LocalizedText } from "@/domain/content";

export type DemoFormat = "prototype" | "video" | "slides" | "pdf" | "folder" | "website";

export interface AwardRecipient {
  team: string;
  project: string;
  slug: string;
  challenge: string;
  nominated?: true;
  siteUrl: string;
  sourceUrl?: string;
  demo: { url: string; format: DemoFormat; pdfUrl?: string };
}

interface AwardGroup {
  id: string;
  title: LocalizedText;
  criteria?: LocalizedText & { axes: string };
  recipients: AwardRecipient[];
}

const spherex = "Planet X and SPHEREx";
const lunar = "Lunar Landing Site Navigator";
const mars = "Interplanetary Survival Guide: Martian Map";
const fire = "Flame in Freefall: SI-Powered Fire Safety Insights from Microgravity Combustion Data";
const earth = "Be An Earth System Trend Detective!";

// Placements and nominations follow the Seoul ceremony. Project descriptions,
// demos and sites use the public team entries in this dashboard snapshot.
export const seoulDashboard = { url: "https://nsac2026-dashboard.devstory.co.kr/regions/seoul", date: "2026-11-29", registered: 114, submitted: 71 } as const;

interface RankedAward extends AwardGroup {
  recipients: [AwardRecipient];
  summary: LocalizedText;
  imageAlt: LocalizedText;
}

export function submissionUrl(slug: string) {
  return `https://www.spaceappschallenge.org/2026/find-a-team/${slug}/?tab=project`;
}

// Enable after confirming that the award resources can be shared.
export const awardResourcesPublished = false;

export const podium: RankedAward[] = [
  {
    id: "first-place", title: { ko: "1위", en: "1st Place" },
    summary: {
      ko: "하늘의 한 지점을 고르면 SPHEREx가 서로 다른 날에 찍은 같은 파장대의 사진이 번갈아 나타납니다. Gaia 별 지도와 대조하면서 빛점이 움직였는지, 영상에 섞인 잡음인지 직접 판별하고 의견을 남길 수 있습니다.",
      en: "Pick a patch of sky and blink between SPHEREx images taken on different dates at matching wavelengths. Compare the points of light with Gaia star positions, then rate a candidate as moving, stationary or noise.",
    },
    imageAlt: { ko: "은하수 위로 별자리와 관측 좌표가 겹쳐 보이는 HEIMDALLR의 하늘 지도", en: "HEIMDALLR sky map with constellation lines across the Milky Way" },
    recipients: [
      {
        team: "HEIMDALLR", project: "HEIMDALLR – Sky Explorer Community for SPHEREx", slug: "heimdallr", challenge: spherex, nominated: true,
        siteUrl: "https://2026-nasa-space-app-seoul-heimdallr.vercel.app/",
        demo: { url: "https://www.figma.com/proto/Y5sF0xFU9jvyhHJoOvIcI4/HEIMDALLR-UI?node-id=4088-145885&page-id=2166%3A3&starting-point-node-id=4088%3A145885&scaling=min-zoom&content-scaling=fixed", format: "prototype" },
      },
    ],
  },
  {
    id: "second-place", title: { ko: "2위", en: "2nd Place" },
    summary: {
      ko: "레코드판에 앨범을 올리면 NASA 지구정보센터의 관측값이 음악으로 바뀝니다. 아홉 장의 앨범에서 지구본과 음악은 같은 시간축을 따라 움직이고, 도슨트는 어떤 데이터가 지금 들리는 소리가 되었는지 들려줍니다.",
      en: "Put an album on the turntable to hear NASA Earth Information Center observations as music. Across nine albums, the globe and the music follow the same timeline. An audio guide explains how the data becomes the sound you hear.",
    },
    imageAlt: { ko: "Blue Vinyl의 지구본 턴테이블과 관측 데이터 앨범", en: "Blue Vinyl's turntable, globe and Earth observation album" },
    recipients: [
      {
        team: "🐱", project: "Blue Vinyl", slug: "go24", challenge: "The Earth Information Jukebox", nominated: true,
        siteUrl: "https://blue-vinyl.devstory.co.kr",
        sourceUrl: "https://github.com/NASA-space-app-challenge-2026/blue-vinyl",
        demo: { url: "https://youtu.be/m1IL9aZirTc", format: "video" },
      },
    ],
  },
  {
    id: "third-place", title: { ko: "3위", en: "3rd Place" },
    summary: {
      ko: "달에 언제 도착해 며칠을 머물지 정하면 착륙 후보지마다 햇빛이 드는 시간과 지구가 보이는 시간을 비교할 수 있습니다. NASA 달 지형 자료와 천문 계산을 바탕으로, 일정이나 좌표를 바꿀 때 길어지는 그늘과 통신 공백을 살펴봅니다.",
      en: "Set an arrival date and a stay length to compare sunlight and Earth visibility at potential lunar landing sites. Using NASA terrain data and astronomical calculations, Luna Sight shows how a change of date or location affects periods of darkness and gaps in direct Earth visibility.",
    },
    imageAlt: { ko: "Luna Sight의 달 지형 지도와 착륙 후보지 비교 화면", en: "Luna Sight's lunar terrain map and landing-site comparison controls" },
    recipients: [
      {
        team: "Ginkgo Orbit", project: "Luna Sight", slug: "ginkgo-orbit", challenge: lunar, nominated: true,
        siteUrl: "https://kiisophii.github.io/lunar-landing-site-navigator/",
        sourceUrl: "https://github.com/kiisophii/lunar-landing-site-navigator",
        demo: { url: "https://drive.google.com/file/d/1vzux9x5eJPXBHHC6rumJBad1Buu0ZLnS/view?usp=sharing", format: "video" },
      },
    ],
  },
];

export const honorableMentions: AwardGroup = {
  id: "honorable-mentions", title: { ko: "우수상", en: "Honorable Mentions" },
  recipients: [
    {
      team: "Moonkeeper", project: "Moonkeeper", slug: "moonkeeper", challenge: lunar, nominated: true,
      siteUrl: "https://nkm1020.github.io/moonkeeper/",
      sourceUrl: "https://github.com/nkm1020/moonkeeper",
      demo: { url: "https://youtu.be/M2NqCByY4eg", format: "video" },
    },
    {
      team: "STARLEY LAB", project: "LUNAR//SHIFT", slug: "starley-lab", challenge: lunar, nominated: true,
      siteUrl: "https://serin30.github.io/lunar-shift/",
      sourceUrl: "https://github.com/serin30/lunar-shift",
      demo: { url: "https://serin30.github.io/lunar-shift/demo.pdf", format: "pdf" },
    },
    {
      team: "Willowisp", project: "Project Willowisp", slug: "willowisp", challenge: fire, nominated: true,
      siteUrl: "https://www.willowisp.app/",
      demo: { url: "https://drive.google.com/drive/folders/1d2hIq5SkwMYx-pw9NRTjL0IEa-wDWkuO?usp=sharing", format: "folder" },
    },
    {
      team: "Temp0.7", project: "Orbit Guide", slug: "temp7", challenge: "Create Health Monitoring Software for Astronauts on Space Missions", nominated: true,
      siteUrl: "https://painless-bot.github.io/Nasa_Temp0.7/",
      sourceUrl: "https://github.com/painless-bot/Nasa_Temp0.7",
      demo: { url: "https://painless-bot.github.io/Nasa_Temp0.7/Orbit-Guide-Pitch.pdf", format: "pdf" },
    },
    {
      team: "Team NASHA", project: "Mars Beacon", slug: "team-nasha", challenge: mars, nominated: true,
      siteUrl: "https://mars-beacon.pages.dev/",
      sourceUrl: "https://github.com/Harishik/Mars-Beacon",
      demo: { url: "https://docs.google.com/presentation/d/1CG7jvbHZs22nfdyZ4fdnly5iAArp8-Px/edit", format: "slides", pdfUrl: "https://docs.google.com/presentation/d/1CG7jvbHZs22nfdyZ4fdnly5iAArp8-Px/export/pdf" },
    },
  ],
};

export const recognitions: AwardGroup[] = [
  {
    id: "challenge-communication", title: { ko: "챌린지 소통상", en: "Challenge Communication Recognition" },
    criteria: { axes: "Relevance + Presentation", ko: "챌린지와 해결책의 연결을 명확하게 전달", en: "Clearly connects the proposed solution to the challenge." },
    recipients: [
      {
        team: "sphot", project: "sphot: Spot in SPHEREx shots", slug: "nasadaq", challenge: spherex,
        siteUrl: "https://sphot.fly.dev/",
        demo: { url: "https://www.youtube.com/watch?v=l5Buc3vtw8c", format: "video" },
      },
      {
        team: "Nähe Stuttgart", project: "Earthify", slug: "nahe-stuttgart", challenge: earth,
        siteUrl: "https://earthify-853874384903.asia-northeast3.run.app/",
        demo: { url: "https://youtu.be/dfTu5glkJAg", format: "video" },
      },
    ],
  },
  {
    id: "research-communication", title: { ko: "연구 소통상", en: "Research Communication Recognition" },
    criteria: { axes: "Validity + Presentation", ko: "근거와 검증 내용을 명확하게 설명", en: "Clearly explains the evidence and how the team tested its work." },
    recipients: [
      {
        team: "샤브샤브", project: "HoneyMoon", slug: "syabeusyabeu", challenge: lunar,
        siteUrl: "https://nasa-space-apps-seoul-two.vercel.app",
        demo: { url: "https://drive.google.com/file/d/1MTt5rnGRCNa4u0Z5_b4FvCsrCUceN_G1/view?usp=sharing", format: "pdf" },
      },
    ],
  },
  {
    id: "impact-maker", title: { ko: "사회적 임팩트상", en: "Impact Maker Recognition" },
    criteria: { axes: "Validity + Impact", ko: "실현 근거와 기대 효과가 탄탄한 프로젝트", en: "Shows why the project is feasible and what impact it could have." },
    recipients: [
      {
        team: "AresNav", project: "AresNav", slug: "aresnav", challenge: mars,
        siteUrl: "https://jungwoolee212.github.io/aresnav/",
        sourceUrl: "https://github.com/jungwoolee212/aresnav",
        demo: { url: "https://drive.google.com/file/d/1JlcTYWbhHbe-4sICRbKeaKsRXSSaiRdf/view?usp=sharing", format: "pdf" },
      },
    ],
  },
  {
    id: "storytelling", title: { ko: "스토리텔링상", en: "Best Storytelling Recognition" },
    criteria: { axes: "Creativity + Presentation", ko: "창의적인 내용을 설득력 있게 전달", en: "Tells a convincing story around a creative idea." },
    recipients: [
      {
        team: "Rust Rebels", project: "MARSWALK WITH SUPERJAR: A SCOUTED, PLAYABLE MARTIAN MAP", slug: "arc-playground", challenge: mars,
        siteUrl: "https://rust-rebels-mars.vercel.app",
        sourceUrl: "https://github.com/prof-lijar/rustrebels-nasaspaceapps2026-seoul",
        demo: { url: "https://youtu.be/uheFhKE7DDs", format: "video" },
      },
    ],
  },
  {
    id: "inspiring-impact", title: { ko: "영감과 임팩트상", en: "Inspiring Impact Recognition" },
    criteria: { axes: "Impact + Presentation", ko: "프로젝트의 가치와 기대 효과를 설득력 있게 전달", en: "Makes a convincing case for the project's value and potential impact." },
    recipients: [
      {
        team: "Bingo time", project: "BingoTime", slug: "bingo-time", challenge: mars,
        siteUrl: "https://26nasa-production.up.railway.app/",
        sourceUrl: "https://github.com/Namung2/26NASA",
        demo: { url: "https://docs.google.com/presentation/d/1tKTC8zgh7UCZC0J5dKl7OucPKgNTX9Mw/edit", format: "slides", pdfUrl: "https://docs.google.com/presentation/d/1tKTC8zgh7UCZC0J5dKl7OucPKgNTX9Mw/export/pdf" },
      },
    ],
  },
  {
    id: "data-excellence", title: { ko: "데이터 활용상", en: "Data Excellence Recognition" },
    criteria: { axes: "Relevance + Impact", ko: "적절한 데이터 활용으로 의미 있는 효과 제시", en: "Uses well-chosen data to demonstrate a meaningful impact." },
    recipients: [
      {
        team: "Planetarium", project: "FireBridge & FireOutlook: One Ruler for 26 Years of Satellite Fire Detections", slug: "planetarium2", challenge: "Harmonization of MODIS and VIIRS Hot Spots",
        siteUrl: "https://nasa-planetarium.github.io",
        sourceUrl: "https://github.com/nasa-planetarium/nasa-planetarium.github.io",
        demo: { url: "https://youtu.be/vaAn3TwZDC8", format: "video" },
      },
    ],
  },
  {
    id: "visionary-impact", title: { ko: "비전 임팩트상", en: "Visionary Impact Recognition" },
    criteria: { axes: "Creativity + Impact", ko: "새로운 접근으로 의미 있는 변화를 제안", en: "Proposes a new approach that could make a meaningful difference." },
    recipients: [
      {
        team: "BORAMAE", project: "BORAMAE: A hawk’s eye on Earth’s trends.", slug: "boramae", challenge: earth,
        siteUrl: "https://d3gct1libr2d5x.cloudfront.net/",
        sourceUrl: "https://github.com/devCLee/BORAMAE",
        demo: { url: "https://docs.google.com/presentation/d/1nWstbyqrs8Wqq9_wcUVXlgxJGE0wkS2l2k_ea100ZSI/edit", format: "slides", pdfUrl: "https://docs.google.com/presentation/d/1nWstbyqrs8Wqq9_wcUVXlgxJGE0wkS2l2k_ea100ZSI/export/pdf" },
      },
    ],
  },
  {
    id: "rising-star", title: { ko: "떠오르는 별상", en: "Rising Star Recognition" },
    criteria: { axes: "Creativity + Validity", ko: "참신하면서 근거가 탄탄한 아이디어", en: "Presents an original idea backed by evidence." },
    recipients: [
      {
        team: "Apogee", project: "ApogeeX", slug: "apogee5", challenge: spherex,
        siteUrl: "https://sel00000.github.io/Apogee/",
        sourceUrl: "https://github.com/sel00000/Apogee",
        demo: { url: "https://sel00000.github.io/Apogee", format: "website" },
      },
    ],
  },
  {
    id: "scientific-excellence", title: { ko: "과학적 우수상", en: "Scientific Excellence Recognition" },
    criteria: { axes: "Validity + Relevance", ko: "챌린지에 부합하는 타당하고 근거 있는 해결책", en: "Offers a well-supported solution that addresses the challenge." },
    recipients: [
      {
        team: "RAPID", project: "Fire Evidence Explorer", slug: "rapid", challenge: fire,
        siteUrl: "https://choidol0208.github.io/NASA_RAPID/",
        sourceUrl: "https://github.com/choidol0208/NASA_RAPID",
        demo: { url: "https://choidol0208.github.io/NASA_RAPID/", format: "website" },
      },
    ],
  },
  {
    id: "tech-innovator", title: { ko: "기술 혁신상", en: "Tech Innovator Recognition" },
    criteria: { axes: "Creativity + Relevance", ko: "챌린지에 적합한 창의적 기술 접근", en: "Takes a creative technical approach to the challenge." },
    recipients: [
      {
        team: "team navis", project: "Areographic", slug: "sagan-inspire-me", challenge: mars,
        siteUrl: "https://team-navis.github.io/Areographic/",
        sourceUrl: "https://github.com/team-navis/areographic",
        demo: { url: "https://drive.google.com/file/d/17b7XRgt50vatqG9sRfuT2BpGUHeqdIMx/view?usp=sharing", format: "pdf" },
      },
    ],
  },
  {
    id: "young-scholar", title: { ko: "고등부 우수상", en: "Young Scholar Recognition" },
    recipients: [
      {
        team: "SNHS Alpha", project: "Planet X · SPHEREx Observation Lab", slug: "snhs-alpha", challenge: spherex,
        siteUrl: "https://nasaspaceappschallenge.marulee.dev/",
        sourceUrl: "https://github.com/ProgrammingYJ/NASA-Space-Apps-Challenge",
        demo: { url: "https://docs.google.com/presentation/d/1p8koBZqH2EPpP9uteyXSJGryb2UHGlbRvSug5HAev_U/edit", format: "slides", pdfUrl: "https://docs.google.com/presentation/d/1p8koBZqH2EPpP9uteyXSJGryb2UHGlbRvSug5HAev_U/export/pdf" },
      },
    ],
  },
];

const groups = [...podium, honorableMentions, ...recognitions];
export const awards: Award[] = groups.flatMap(({ id, title, recipients }) =>
  recipients.map(({ slug }) => ({
    id: `2026-${id}-${slug}`, cohort: 2026, teamId: null, projectId: null, awardType: id, title, published: true,
  })),
);

const recipients = groups.flatMap((group) => group.recipients);
const nominated = recipients.filter((recipient) => recipient.nominated).length;
export const awardSummary = {
  ko: `${recipients.length}팀 수상 · 글로벌 심사 추천 ${nominated}팀(1–3위·우수상)`,
  en: `${recipients.length} award-winning teams · ${nominated} nominated for Global Judging (Top Three and Honorable Mentions)`,
};
