import { Article } from "@/lib/types";

/**
 * Demo data so the UI renders meaningfully on first run, before the
 * ingestion job (src/app/api/ingest) has produced any real AI-summarized
 * articles. /api/articles serves real data once it exists and falls back
 * to this file otherwise — see that route for the switch-over logic.
 */
export const DEMO_ARTICLES: Article[] = [
  {
    id: "demo-1",
    publisherId: "reuters-world",
    publisherName: "Reuters — World",
    sourceUrl: "https://www.reuters.com",
    originalTitle: "Central banks signal coordinated rate pause amid cooling inflation",
    headlineEn: "Central banks signal coordinated rate pause as inflation cools",
    headlineTe: "ద్రవ్యోల్బణం తగ్గుతుండటంతో కేంద్ర బ్యాంకులు వడ్డీ రేట్ల విరామాన్ని సూచించాయి",
    summaryEn:
      "Several major central banks indicated they may hold interest rates steady at upcoming meetings, citing recent data showing inflation easing closer to target levels. Officials cautioned the pause is conditional on continued price stability.",
    summaryTe:
      "ద్రవ్యోల్బణం లక్ష్య స్థాయికి చేరువగా తగ్గుతున్న డేటాను ఉదహరిస్తూ, పలు ప్రధాన కేంద్ర బ్యాంకులు రాబోయే సమావేశాల్లో వడ్డీ రేట్లను స్థిరంగా ఉంచవచ్చని సూచించాయి.",
    category: "Business",
    imageUrl: undefined,
    publishedAt: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
    ingestedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    veracity: { label: "verified", confidenceScore: 88, reasoning: "Corroborated by multiple wire reports citing named officials.", corroboratingSources: 4 },
    bias: { leaning: "center", score: 52, notes: "Neutral, data-driven framing typical of wire-service business coverage." },
    breaking: true,
  },
  {
    id: "demo-2",
    publisherId: "the-hindu",
    publisherName: "The Hindu",
    sourceUrl: "https://www.thehindu.com",
    originalTitle: "State announces new agricultural subsidy scheme for smallholder farmers",
    headlineEn: "New subsidy scheme rolled out for smallholder farmers",
    headlineTe: "చిన్న సన్నకారు రైతుల కోసం కొత్త సబ్సిడీ పథకం ప్రారంభం",
    summaryEn:
      "A newly announced subsidy programme aims to reduce input costs for smallholder farmers, with eligibility tied to landholding size. Officials say implementation will roll out over the next quarter.",
    summaryTe:
      "కొత్తగా ప్రకటించిన సబ్సిడీ పథకం చిన్న సన్నకారు రైతుల ఇన్‌పుట్ ఖర్చులను తగ్గించడం లక్ష్యంగా పెట్టుకుంది. వచ్చే త్రైమాసికంలో అమలు జరుగుతుందని అధికారులు తెలిపారు.",
    category: "Politics",
    imageUrl: undefined,
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    ingestedAt: new Date(Date.now() - 100 * 60 * 1000).toISOString(),
    veracity: { label: "mixed", confidenceScore: 61, reasoning: "Official announcement reported, but implementation details are not yet independently confirmed.", corroboratingSources: 1 },
    bias: { leaning: "center-left", score: 42, notes: "Framing emphasizes benefit to farmers over cost/funding tradeoffs." },
  },
  {
    id: "demo-3",
    publisherId: "bbc-world",
    publisherName: "BBC News — World",
    sourceUrl: "https://www.bbc.com/news/world",
    originalTitle: "Researchers report early-stage results for a new battery chemistry",
    headlineEn: "Early lab results point to longer-lasting battery chemistry",
    headlineTe: "ఎక్కువ కాలం మన్నే బ్యాటరీ రసాయనశాస్త్రంపై ప్రారంభ ల్యాబ్ ఫలితాలు",
    summaryEn:
      "A university research team published early-stage results suggesting a new battery chemistry could improve energy density, though the findings are lab-scale and have not yet been independently replicated.",
    summaryTe:
      "ఒక విశ్వవిద్యాలయ పరిశోధక బృందం కొత్త బ్యాటరీ రసాయనశాస్త్రం శక్తి సాంద్రతను మెరుగుపరచగలదని సూచించే ప్రారంభ ఫలితాలను ప్రచురించింది, అయితే ఇవి ల్యాబ్ స్థాయి ఫలితాలు మాత్రమే.",
    category: "Science",
    imageUrl: undefined,
    publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    ingestedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    veracity: { label: "unverified", confidenceScore: 34, reasoning: "Single lab-scale study, not yet peer-replicated — treat as preliminary.", corroboratingSources: 0 },
    bias: { leaning: "center", score: 50, notes: "Straightforward science reporting, appropriately hedged." },
  },
];
