import { translator } from "@/lib/preferences";
import { PageInformation } from "./page-information";

type Guide = {
  title: [string, string];
  paragraphs: [string, string][];
  resource?: "medline" | "nccih";
};

const resources = {
  medline: {
    href: "https://medlineplus.gov/evaluatinghealthinformation.html",
    label: ["MedlinePlus guide to evaluating health information", "স্বাস্থ্যতথ্য যাচাইয়ের জন্য MedlinePlus নির্দেশিকা"],
  },
  nccih: {
    href: "https://www.nccih.nih.gov/health/know-science/finding-and-evaluating-online-resources",
    label: ["NCCIH guide to finding reliable online health resources", "নির্ভরযোগ্য অনলাইন স্বাস্থ্যতথ্য খুঁজতে NCCIH নির্দেশিকা"],
  },
};

const guides = {
  home: {
    title: ["How to use the NatureMedi wellness journal", "NatureMedi সুস্থতা জার্নাল কীভাবে ব্যবহার করবেন"],
    resource: "medline",
    paragraphs: [
      [
        "Start with a question you can put into one sentence. You might want to understand what a label means, find out what an article means by evidence, or prepare for a conversation with your care team. Browse by topic when you want an overview and use the article library when you already have a term in mind. Featured reading offers a starting point if you are new to the journal.",
        "প্রথমে এমন একটি প্রশ্ন লিখুন যা এক বাক্যে বলা যায়। কোনো পণ্যের লেবেলের শব্দের মানে জানতে চান, একটি লেখায় প্রমাণ বলতে কী বোঝানো হয়েছে তা বুঝতে চান, কিংবা স্বাস্থ্যকর্মীর সঙ্গে আলোচনার প্রস্তুতি নিতে চান, সেই প্রশ্ন থেকেই শুরু করুন। সামগ্রিক ধারণা পেতে বিষয় অনুযায়ী দেখুন। নির্দিষ্ট কোনো শব্দ জানা থাকলে লেখার সংগ্রহে তা খুঁজুন। জার্নালে প্রথমবার এলে নির্বাচিত লেখা থেকে পড়া শুরু করতে পারেন।",
      ],
      [
        "While you read, keep track of the difference between a claim and the evidence offered for it. Note the author's name, the date, and any source you can open. Ask what was actually observed, who the information concerns, and which questions are still open. If two articles sound contradictory, compare the details of their claims and their sources before deciding how they fit together.",
        "পড়ার সময় দাবি ও তার পক্ষে দেওয়া প্রমাণ আলাদা করে লিখুন। লেখকের নাম, প্রকাশের তারিখ এবং খুলে দেখা যায় এমন সূত্র নোট করুন। কী দেখা গেছে, তথ্যটি কাদের সম্পর্কে এবং কোন প্রশ্নের উত্তর এখনো জানা যায়নি, তা খেয়াল করুন। দুটি লেখা পরস্পরবিরোধী মনে হলে দাবির নির্দিষ্ট ভাষা ও মূল সূত্র পাশাপাশি দেখুন। লেখাগুলো একই বিষয়ের ভিন্ন প্রশ্নের উত্তর দিচ্ছে কি না, সেটিও দেখুন।",
      ],
      [
        "Keep a short reading list with the link, the reason you saved it, and a question to revisit. For example, you could save a piece on reading labels and note the term you want to look up next. Writing down the question gives you a better way to resume your research than a folder of unlabeled bookmarks, especially if you return weeks later.",
        "ছোট একটি পাঠতালিকা রাখুন। সেখানে লিংক, কেন রেখেছেন এবং পরে কোন প্রশ্নটি দেখতে চান, তা লিখুন। যেমন, লেবেল পড়ার একটি লেখা সংরক্ষণ করে পরের বার কোন শব্দটি খুঁজবেন সেটি পাশে লিখে রাখতে পারেন। কয়েক সপ্তাহ পর ফিরলে শুধু বুকমার্কের শিরোনাম দেখে কেন রেখেছিলেন তা মনে পড়তে সময় লাগতে পারে। নিজের প্রশ্নটি লিখে রাখলে আবার কোথা থেকে শুরু করবেন তা বোঝা সহজ হয়।",
      ],
      [
        "The editorial policy explains how the journal handles sources, review and corrections. The programs section gives you a place to browse structured routines and see their individual steps. When a question relates to your own care, bring both the source and your specific question to a qualified professional. To continue evaluating a claim on your own, use the independent guide below as a checklist.",
        "সম্পাদকীয় নীতিতে সূত্র, পর্যালোচনা ও সংশোধন কীভাবে করা হয় তা জানুন। প্রোগ্রাম বিভাগে ধাপে সাজানো রুটিন দেখা যায়। নিজের যত্নের সঙ্গে কোনো প্রশ্ন জড়িত হলে সূত্র ও নির্দিষ্ট প্রশ্নটি যোগ্য স্বাস্থ্যকর্মীর কাছে নিয়ে যান। কোনো দাবি নিজে আরও যাচাই করতে চাইলে নিচের স্বাধীন নির্দেশিকাটি ব্যবহার করুন। সেখানে প্রকাশক কে, পৃষ্ঠাটি কেন তৈরি হয়েছে এবং তথ্যের উৎস কী, সেসব দেখে নোট নিতে পারেন। যে উত্তরটি পেলেন তার সঙ্গে প্রথম প্রশ্নটি মিলিয়ে দেখুন।",
      ],
    ],
  },
  library: {
    title: ["Find and compare journal articles", "জার্নালের লেখা খুঁজুন ও তুলনা করুন"],
    resource: "medline",
    paragraphs: [
      [
        "Search for the most distinctive part of your question, such as the name of a topic or a term you saw in an article. This library matches titles, summaries, topic names and keywords. Start with a short phrase, then narrow the results by topic if you have too many matches. The result count tells you whether to refine your search before opening individual articles.",
        "প্রশ্নের সবচেয়ে নির্দিষ্ট অংশটি দিয়ে খুঁজুন, যেমন কোনো বিষয়ের নাম বা লেখায় দেখা কোনো শব্দ। এই সংগ্রহে শিরোনাম, সারাংশ, বিষয়ের নাম ও কীওয়ার্ড থেকে মিল খোঁজা হয়। ছোট একটি শব্দগুচ্ছ দিয়ে শুরু করুন। অনেক ফল এলে বিষয় বেছে তালিকা ছোট করুন। কতটি লেখা পাওয়া গেছে তা দেখে ঠিক করুন আলাদা লেখা খুলবেন, নাকি আগে শব্দটি বদলে আবার খুঁজবেন।",
      ],
      [
        "Choose Newest for recently published pieces, Oldest to start at the beginning, or Title A–Z to scan by name. If a search comes back empty, clear the topic filter and try a shorter phrase or a different spelling. Searching for a term from the summary of an article you remember can be easier than reconstructing its full title from memory.",
        "নতুন প্রকাশিত লেখা দেখতে নতুন আগে বেছে নিন। একদম প্রথম দিক থেকে দেখতে পুরোনো আগে বেছে নিন। নাম মিলিয়ে খুঁজতে শিরোনাম অনুযায়ী সাজান। ফল না এলে বিষয়ের বাছাই সরিয়ে ছোট শব্দগুচ্ছ বা অন্য বানান দিয়ে চেষ্টা করুন। মনে থাকা কোনো লেখার পুরো শিরোনাম মনে করার চেয়ে তার সারাংশের একটি আলাদা শব্দ দিয়ে খোঁজা সহজ হতে পারে।",
      ],
      [
        "Open the summaries that match what you want to learn. One piece might define a term while another discusses how it appears in product claims or research. If you save two or three links, add a line explaining what each one answers. That gives you a way to revisit the material later without reading each article again from the beginning.",
        "যা জানতে চান তার সঙ্গে মেলে এমন সারাংশ থেকে লেখা খুলুন। একটি লেখা কোনো শব্দের সংজ্ঞা দিতে পারে, আরেকটি গবেষণা বা পণ্যের দাবিতে সেই শব্দ কীভাবে এসেছে তা আলোচনা করতে পারে। দুই বা তিনটি লিংক রাখলে প্রতিটি কোন প্রশ্নের উত্তর দেয় তা এক লাইনে লিখে রাখুন। পরে অন্য কাজে তথ্যটি দরকার হলে শুরু থেকে সব লেখা আবার পড়তে হবে না।",
      ],
      [
        "When comparing health information, use the date and cited material alongside the title. Check whether a source supports the specific claim you are investigating and whether the writer explains its limits. If a single query gives different kinds of results, try opening the topic or keyword attached to the most useful article. This can surface related pieces that phrase the same question differently.",
        "স্বাস্থ্যতথ্য তুলনা করতে শিরোনামের সঙ্গে তারিখ ও উল্লেখ করা সূত্র দেখুন। সূত্রটি আপনার খোঁজা নির্দিষ্ট দাবির পক্ষে কি না এবং লেখক তার সীমা ব্যাখ্যা করেছেন কি না দেখুন। একই অনুসন্ধানে নানা ধরনের ফল এলে সবচেয়ে কাজে লাগা লেখার বিষয় বা কীওয়ার্ড খুলে দেখুন। অন্য ভাষায় একই প্রশ্ন নিয়ে লেখা সেখানে পাওয়া যেতে পারে। পরের অনুসন্ধানে কাজে লাগানোর জন্য সেই শব্দগুলো লিখে রাখুন।",
      ],
      [
        "Use the reference below when you need a starting point for checking a publisher, a funding disclosure, or a linked source.",
        "প্রকাশক কে, লেখার অর্থায়নের কথা জানানো হয়েছে কি না, কিংবা সূত্রের লিংকে কী আছে, তা যাচাই শুরু করতে নিচের নির্দেশিকাটি দেখুন। প্রথম লেখাটির পাশে একটি স্বাধীন সূত্র খুলে তাদের ভাষা মিলিয়ে দেখুন।",
      ],
    ],
  },
  category: {
    title: ["A reading guide for {subject}", "{subject} নিয়ে পড়ার নির্দেশিকা"],
    resource: "nccih",
    paragraphs: [
      [
        "This collection brings together journal articles filed under {subject} and its subtopics. Begin with the topic description, then read the summaries for the articles closest to your question. When a subtopic is listed, open it to narrow the collection. This is especially helpful when the same broad topic covers definitions, everyday routines, and questions about how to read evidence.",
        "এই সংগ্রহে {subject} ও তার উপবিভাগে রাখা জার্নালের লেখা একসঙ্গে পাওয়া যায়। প্রথমে বিষয়ের বর্ণনা পড়ুন, তারপর আপনার প্রশ্নের সঙ্গে সবচেয়ে বেশি মেলে এমন লেখার সারাংশ দেখুন। উপবিভাগ থাকলে তালিকা ছোট করতে সেটি খুলুন। একই বড় বিষয়ের মধ্যে সংজ্ঞা, দৈনন্দিন অভ্যাস ও গবেষণার প্রমাণ পড়ার প্রশ্ন থাকলে এভাবে নিজের আগ্রহের লেখাটি বেছে নেওয়া সহজ হয়।",
      ],
      [
        "Build a reading path around one question at a time. For {subject}, you might start by writing down the names or terms you need to define. Then open an article that gives context for a specific claim and record the date, the source and the question it answers. If there is a useful reference, follow it and check which details come from the original.",
        "{subject} পড়ার সময় একবারে একটি প্রশ্ন ধরে এগোন। কোন নাম বা শব্দের মানে আগে জানতে হবে তা লিখে শুরু করতে পারেন। এরপর নির্দিষ্ট দাবির পটভূমি বোঝায় এমন লেখা খুলুন। তারিখ, সূত্র এবং লেখাটি কোন প্রশ্নের উত্তর দেয় তা লিখে রাখুন। কাজে লাগার মতো সূত্র থাকলে সেটিও খুলুন। কোন তথ্য মূল সূত্রে আছে আর কোনটি লেখকের ব্যাখ্যা, তা চিহ্নিত করুন।",
      ],
      [
        "When two pieces in the collection discuss similar ideas, compare the details before combining their conclusions. Check whether they refer to the same group of people, time period, or setting. Make a note if one article describes a research finding and the other describes a tradition or a person's experience. Keeping those distinctions in your notes makes it easier to explain what you learned.",
        "সংগ্রহের দুটি লেখা কাছাকাছি ধারণা নিয়ে আলোচনা করলে তাদের সিদ্ধান্ত একসঙ্গে ধরার আগে বিস্তারিত মিলিয়ে দেখুন। একই ধরনের মানুষ, সময়কাল বা পরিস্থিতির কথা বলা হয়েছে কি না খেয়াল করুন। একটি লেখা গবেষণার ফল নিয়ে আর অন্যটি প্রচলিত চর্চা বা ব্যক্তিগত অভিজ্ঞতা নিয়ে হলে তা নোট করুন। পড়া শেষে কাউকে বিষয়টি বোঝাতে গেলে এই পার্থক্য আপনার ভাষাকে আরও স্পষ্ট করবে।",
      ],
      [
        "If this collection has little material on your question, try the journal search with a more specific phrase or follow a keyword from the closest article. Write down what you could confirm and what you still need to look up. If the question concerns your own health, take that short list with you when you speak with a qualified healthcare professional.",
        "এই সংগ্রহে প্রশ্নের উত্তর কম পাওয়া গেলে আরও নির্দিষ্ট শব্দ দিয়ে পুরো জার্নালে খুঁজুন বা সবচেয়ে কাছের লেখার কীওয়ার্ড দেখুন। কী নিশ্চিত করতে পেরেছেন আর কী এখনো খুঁজতে হবে তা আলাদাভাবে লিখুন। প্রশ্নটি নিজের স্বাস্থ্য নিয়ে হলে যোগ্য স্বাস্থ্যকর্মীর সঙ্গে আলোচনায় সেই ছোট তালিকাটি কাজে লাগবে। কোন লেখা থেকে প্রশ্নটি এসেছে, তার লিংক এবং যে বাক্যটি পরিষ্কার নয় সেটিও সঙ্গে রাখুন।",
      ],
      [
        "The reference below offers questions you can use when deciding whether a health resource belongs in your reading list.",
        "নিচের স্বাধীন নির্দেশিকায় অনলাইনের কোনো স্বাস্থ্যতথ্য পাঠতালিকায় রাখার আগে কী কী প্রশ্ন করবেন তা পাবেন। প্রকাশকের পরিচয় দিয়ে শুরু করুন, তারপর লেখার তারিখ ও মূল দাবির লিংক খুঁজে নিন।",
      ],
    ],
  },
  keyword: {
    title: ["Explore articles tagged {subject}", "{subject} কীওয়ার্ডের লেখা পড়ুন"],
    resource: "medline",
    paragraphs: [
      [
        "The {subject} tag links articles that share a theme across the journal. It can lead you from a broad introduction to pieces that use the term in a narrower setting. Read the category and summary for each result to see the angle it takes. This is a useful way to discover related material when you already know the term you want to follow.",
        "{subject} কীওয়ার্ড জার্নালের বিভিন্ন বিভাগে একই ধারণা নিয়ে লেখা একসঙ্গে দেখায়। সাধারণ পরিচয় থেকে শুরু করে নির্দিষ্ট পরিস্থিতিতে শব্দটি ব্যবহার করা লেখা পর্যন্ত এখানে পাওয়া যেতে পারে। প্রতিটি ফলাফলের বিভাগ ও সারাংশ দেখলে লেখাটি কোন দিক নিয়ে কথা বলে তা বোঝা যায়। যে শব্দটি ধরে পড়তে চান সেটি আগে থেকে জানা থাকলে নতুন সম্পর্কিত লেখা খুঁজতে এই তালিকাটি ব্যবহার করুন।",
      ],
      [
        "Start with the piece that defines {subject} or explains why it comes up in the first place. As you open other articles, note which examples make the term clearer and which introduce an additional question. If the meaning seems to change from one article to another, look at the sentences around the term and the source each author is discussing.",
        "{subject} শব্দটির সংজ্ঞা দেয় বা কেন এটি আলোচনায় আসে তা ব্যাখ্যা করে এমন লেখা আগে পড়ুন। অন্য লেখা খুললে কোন উদাহরণটি অর্থ স্পষ্ট করল এবং কোনটি নতুন প্রশ্ন তুলল তা নোট করুন। এক লেখা থেকে অন্যটিতে শব্দটির অর্থ বদলে গেছে মনে হলে তার আগে ও পরের বাক্যগুলো পড়ুন। প্রতিটি লেখক যে সূত্র নিয়ে আলোচনা করেছেন, সেখানে শব্দটির ব্যবহারও দেখুন।",
      ],
      [
        "To keep exploring, follow an article's category for a wider set of reading or search the library for a more precise phrase. If a tag has only a few pieces, the library can help you find relevant summaries that use different wording. Keep the exact phrase that worked for you so you can repeat the search or share it with someone asking a similar question.",
        "আরও পড়তে কোনো লেখার বিভাগ খুলে বিস্তৃত তালিকা দেখুন, অথবা আরও নির্দিষ্ট বাক্যাংশ দিয়ে সংগ্রহে খুঁজুন। এই কীওয়ার্ডের লেখা কম থাকলে ভিন্ন শব্দে লেখা প্রাসঙ্গিক সারাংশ অনুসন্ধানে পাওয়া যেতে পারে। যে বাক্যাংশ দিয়ে ভালো ফল পেয়েছেন সেটি লিখে রাখুন। পরে একই অনুসন্ধান করতে বা একই রকম প্রশ্ন করেছেন এমন কাউকে খুঁজতে সাহায্য করতে শব্দগুলো কাজে লাগবে।",
      ],
      [
        "Before relying on a specific claim, check the date, the source and the group it describes. A common tag makes articles easier to find, and each piece still needs to be read in its own context. If you share an article, include the link and a sentence explaining what part was useful to you. Readers can then see how you got from the article to your question.",
        "কোনো নির্দিষ্ট দাবির ওপর নির্ভর করার আগে তারিখ, সূত্র ও কাদের কথা বলা হয়েছে তা দেখুন। একই কীওয়ার্ড লেখা খুঁজতে সাহায্য করে। প্রতিটি লেখা তার নিজের প্রেক্ষাপটে পড়ুন। লেখা শেয়ার করলে লিংকের সঙ্গে কোন অংশটি আপনার কাজে লেগেছে তা এক বাক্যে লিখুন। তাহলে পাঠক দেখতে পারবেন কোন অংশ থেকে আপনার প্রশ্নটি এসেছে এবং নিজের পড়ার সময় কোন অনুচ্ছেদ থেকে শুরু করতে পারেন। একাধিক লেখা পেলে আগে যে লেখাটি আপনার মূল প্রশ্নের সঙ্গে সবচেয়ে সরাসরি মেলে সেটি পড়ুন।",
      ],
    ],
  },
  programs: {
    title: ["Choose a program and track your progress", "প্রোগ্রাম বেছে নিন ও অগ্রগতি দেখুন"],
    resource: "nccih",
    paragraphs: [
      [
        "Use this directory to compare available programs before choosing a routine. Each card shows the program title, a short description and the number of steps. Open the full program to see the kinds of activities it includes and how the steps are organized. Two programs with similar titles may differ in how much preparation they require, so read the steps before planning your time.",
        "রুটিন বেছে নেওয়ার আগে এই তালিকায় থাকা প্রোগ্রামগুলো তুলনা করুন। প্রতিটি কার্ডে প্রোগ্রামের নাম, ছোট বিবরণ ও ধাপের সংখ্যা দেওয়া আছে। পুরো প্রোগ্রাম খুললে কী ধরনের কাজ আছে এবং কোন ক্রমে ধাপগুলো সাজানো তা দেখতে পাবেন। কাছাকাছি শিরোনামের দুটি প্রোগ্রামের প্রস্তুতি আলাদা হতে পারে। তাই সময় ঠিক করার আগে প্রতিটি ধাপের বিবরণ পড়ে দেখুন।",
      ],
      [
        "You can open a published program and read its steps before creating an account. To record your progress on the site, sign in with a participant account. Reopen the same program while signed in to see what you finished and locate the next step. If you are exploring several programs, keep their links so you can return to the ones you want to compare.",
        "অ্যাকাউন্ট খোলার আগেই প্রকাশিত প্রোগ্রাম খুলে ধাপগুলো পড়তে পারবেন। সাইটে অগ্রগতি রাখতে অংশগ্রহণকারী অ্যাকাউন্ট দিয়ে প্রবেশ করুন। প্রবেশ করা অবস্থায় একই প্রোগ্রাম আবার খুললে কোন ধাপ শেষ হয়েছে আর পরের ধাপ কোনটি দেখতে পাবেন। কয়েকটি প্রোগ্রাম দেখলে তাদের লিংক রেখে দিন, যাতে পরে যে দুটি তুলনা করতে চান সেই পৃষ্ঠায় সরাসরি ফিরতে পারেন।",
      ],
      [
        "When a step includes timing, quantity or frequency, read those details together with the instructions. Use the description to decide which practical questions you need to answer first, such as what materials you need or where you will make time for the activity. Write those questions down before starting so you can refer to them when you reopen the program.",
        "কোনো ধাপে সময়, পরিমাণ বা কতবার করতে হবে তা দেওয়া থাকলে নির্দেশনার সঙ্গে সেগুলো পড়ুন। বিবরণ দেখে আগে কোন বাস্তব প্রশ্নগুলোর উত্তর দরকার তা ঠিক করুন। যেমন কী কী জিনিস হাতের কাছে লাগবে বা কাজটির জন্য কখন সময় পাবেন। শুরু করার আগে প্রশ্নগুলো লিখে রাখলে পরে প্রোগ্রাম খুলে আবার সহজে দেখতে পারবেন। কোন প্রশ্নের উত্তর কোন ধাপে আছে সেটিও লিখুন।",
      ],
      [
        "If you have questions about whether a routine suits your circumstances, save the program link and identify the step or instruction you want to discuss with a qualified professional. The journal's article library can help you look up unfamiliar terms you encounter along the way. The reference below offers another way to assess any outside health information a program prompts you to look up.",
        "কোনো রুটিন আপনার পরিস্থিতিতে উপযুক্ত কি না জানতে প্রোগ্রামের লিংক রাখুন এবং যে ধাপ বা নির্দেশনা নিয়ে প্রশ্ন সেটি চিহ্নিত করুন। যোগ্য স্বাস্থ্যকর্মীর সঙ্গে আলোচনার সময় সেই তথ্যটি কাজে লাগবে। পথে পরিচিত নয় এমন শব্দ জার্নালের লেখার সংগ্রহে খুঁজতে পারেন। প্রোগ্রাম পড়ে বাইরে যে স্বাস্থ্যতথ্য খুঁজবেন, তার উৎস যাচাই করতে নিচের স্বাধীন নির্দেশিকা দেখুন। কী জানা গেল তা লিখে রাখলে ভিন্ন দুটি প্রোগ্রাম তুলনা করাও সহজ হয়। যে প্রোগ্রামটি আবার দেখতে চান, তার নাম ও কোন ধাপটি পড়েছেন তা নিজের নোটে আলাদা করে লিখুন।",
      ],
    ],
  },
  program: {
    title: ["How to follow {subject}", "{subject} অনুসরণ করার পদ্ধতি"],
    resource: "medline",
    paragraphs: [
      [
        "Read the description for {subject}, then open the numbered steps to see the sequence from start to finish. The short label on each step tells you the type of activity, while the expanded view gives you the instructions and any timing, amount or frequency the author has listed. Read the whole step before marking it complete so that your progress reflects what you actually did.",
        "{subject} এর বিবরণ পড়ে সংখ্যায় সাজানো ধাপগুলো খুলুন। শুরু থেকে শেষ পর্যন্ত কোন কাজের পরে কোনটি আছে তা দেখা যাবে। প্রতিটি ধাপের ছোট লেবেলে কাজের ধরন দেখানো হয়। ধাপ খুললে নির্দেশনা এবং লেখক দিয়ে থাকলে সময়, পরিমাণ বা কতবার করতে হবে সেই তথ্য দেখা যায়। শেষ হয়েছে বলে চিহ্নিত করার আগে পুরো ধাপটি পড়ুন, যাতে অগ্রগতির হিসাব আপনার করা কাজের সঙ্গে মেলে।",
      ],
      [
        "If you have a participant account, sign in to save completed steps. The next incomplete step is highlighted and opens automatically when you return. The progress bar counts completed items in the current program. You can open earlier steps again if you need to reread an instruction or check which details were provided before moving on to the next activity.",
        "অংশগ্রহণকারী অ্যাকাউন্ট থাকলে শেষ করা ধাপ সংরক্ষণ করতে প্রবেশ করুন। ফিরে এলে পরের অসম্পন্ন ধাপটি আলাদা করে দেখানো হয় এবং নিজে থেকেই খোলে। অগ্রগতির বারে এই প্রোগ্রামের কতটি ধাপ শেষ হয়েছে তা দেখা যায়। পরের কাজে যাওয়ার আগে নির্দেশনা আবার পড়তে চাইলে বা আগের ধাপে কী তথ্য দেওয়া হয়েছিল দেখতে হলে আগের ধাপ আবার খুলুন।",
      ],
      [
        "Before you begin, decide what you need to have on hand and where you will keep your notes. You might record the date you began, a step you want to revisit, or a question you could not answer from the instructions. Those details give you a clearer record to use alongside the completion bar when you return after a break.",
        "শুরু করার আগে কী কী কাছে রাখতে হবে এবং কোথায় নোট রাখবেন ঠিক করুন। শুরুর তারিখ, পরে আবার দেখতে চান এমন ধাপ বা নির্দেশনা পড়েও উত্তর পাননি এমন প্রশ্ন লিখতে পারেন। বিরতির পরে ফিরলে অগ্রগতির বারের সঙ্গে সেই নোট পড়ে বুঝতে পারবেন কোথায় থেমেছিলেন। কোনো ধাপে দেওয়া তথ্য আর আপনার পরিকল্পনার মধ্যে পার্থক্য থাকলে ঠিক কোন বিষয়টি পরিষ্কার করা দরকার তাও লিখুন।",
      ],
      [
        "If you are considering whether an activity is appropriate for you, take the relevant step title, its instructions and your question to a qualified professional. You can return to the program directory if you want to compare the descriptions and requirements of other routines before committing time. For any outside health information you look up while reading, use the guide below to check where it came from.",
        "কোনো কাজ আপনার জন্য উপযুক্ত কি না জানতে সেই ধাপের নাম, নির্দেশনা ও নিজের প্রশ্ন যোগ্য স্বাস্থ্যকর্মীর কাছে নিয়ে যান। অন্য রুটিনের বর্ণনা ও প্রস্তুতি তুলনা করতে প্রোগ্রামের মূল তালিকায় ফিরতে পারেন। এই প্রোগ্রাম পড়ার সময় বাইরে স্বাস্থ্যতথ্য খুঁজলে তার উৎস যাচাইয়ে নিচের নির্দেশিকা দেখুন। তারিখ, লেখকের নাম ও লিংক লিখে রাখলে পরে একই বক্তব্য খুঁজে বের করা বা অন্য কাউকে দেখানো সহজ হবে। কাজের নির্দেশনার সঙ্গে নিজের প্রশ্নটি পাশাপাশি রাখুন যাতে আলোচনার সময় সহজে খুঁজে পান।",
      ],
    ],
  },
  account: {
    title: ["What you can do with a NatureMedi account", "NatureMedi অ্যাকাউন্ট দিয়ে কী করতে পারবেন"],
    resource: "medline",
    paragraphs: [
      [
        "Choose a participant account if you want to record your progress through a wellness program. After signing in, open the program you want to follow and read its steps in order. Mark a step complete when you have finished it. When you reopen the program, the progress indicator shows how many of its steps you have completed and where to resume.",
        "সুস্থতার প্রোগ্রামে নিজের অগ্রগতি রাখতে চাইলে অংশগ্রহণকারী অ্যাকাউন্ট বেছে নিন। প্রবেশ করার পর যে প্রোগ্রামটি অনুসরণ করতে চান সেটি খুলে ক্রমে ধাপগুলো পড়ুন। কোনো ধাপ শেষ করলে সেটিকে সম্পন্ন হিসেবে চিহ্নিত করুন। একই প্রোগ্রাম আবার খুললে সূচকে দেখতে পাবেন কতটি ধাপ শেষ করেছেন। পরের খোলা ধাপটির নির্দেশনা থেকে আবার শুরু করতে পারবেন।",
      ],
      [
        "Choose an author account to send an article to the journal for editorial review. Give your piece a title that describes its subject, select the closest category, and write a short summary that tells readers what question the article addresses. In the body, explain key terms and provide enough detail about any sources you cite for an editor to find them. Use the reference below to check the sources you plan to cite.",
        "জার্নালে সম্পাদকীয় পর্যালোচনার জন্য লেখা পাঠাতে লেখক অ্যাকাউন্ট বেছে নিন। লেখার বিষয় বোঝায় এমন শিরোনাম দিন, সবচেয়ে কাছের বিভাগটি বেছে নিন এবং ছোট একটি সারাংশ লিখুন। সারাংশে পাঠক যেন বুঝতে পারেন কোন প্রশ্ন নিয়ে লেখা হয়েছে। মূল লেখায় গুরুত্বপূর্ণ শব্দ ব্যাখ্যা করুন এবং সূত্র উল্লেখ করলে সম্পাদক যাতে তা খুঁজে পান, সে জন্য প্রয়োজনীয় তথ্য দিন। লেখায় যে স্বাস্থ্যতথ্যের সূত্র দেবেন, তা যাচাই করতে নিচের নির্দেশিকাটি দেখুন।",
      ],
      [
        "After sending an article, check Your submissions to see its status. An article awaiting review appears in that list. Once an article is published, its title links to the public page, where you can share its address. Keep your own copy of the text and sources so you can find them again if an editor asks about a particular passage.",
        "লেখা পাঠানোর পরে আপনার জমা দেওয়া লেখার তালিকায় অবস্থা দেখুন। পর্যালোচনার অপেক্ষায় থাকা লেখা সেখানে দেখা যাবে। প্রকাশ হলে শিরোনাম থেকে সবার জন্য খোলা পৃষ্ঠায় যাওয়া যাবে এবং সেই ঠিকানা শেয়ার করতে পারবেন। কোনো অনুচ্ছেদ নিয়ে সম্পাদক প্রশ্ন করলে যেন আবার খুঁজে পান, তাই নিজের কাছে লেখার একটি কপি ও সূত্রের লিংক রেখে দিন।",
      ],
      [
        "When you create an account, enter the name you want displayed and a username you will remember. Sign in with your username and password. On a shared device, use the sign out button when you finish. You can browse the journal and preview available programs from the main navigation before you decide which type of account matches what you want to do. Write down which role you used when creating your account.",
        "অ্যাকাউন্ট খোলার সময় যে নামটি দেখাতে চান তা দিন এবং মনে রাখতে পারবেন এমন ব্যবহারকারীর নাম বেছে নিন। প্রবেশের জন্য ব্যবহারকারীর নাম ও পাসওয়ার্ড ব্যবহার করুন। অন্যদের সঙ্গে ব্যবহার করেন এমন যন্ত্রে কাজ শেষ হলে বেরিয়ে যাওয়ার বোতাম চাপুন। কোন ধরনের অ্যাকাউন্ট আপনার কাজে লাগবে ঠিক করার আগে প্রধান মেনু থেকে জার্নাল পড়তে ও প্রকাশিত প্রোগ্রামের ধাপ দেখতে পারেন। আপনার উদ্দেশ্য লেখা পাঠানো নাকি প্রোগ্রামের কাজ সংরক্ষণ করা, সেটি ভেবে ফর্মে ধরন বেছে নিন। পরে প্রবেশের সময় অ্যাকাউন্ট খুলতে যে ব্যবহারকারীর নাম দিয়েছেন, সেই নামটিই ব্যবহার করুন।",
      ],
    ],
  },
  article: {
    title: ["Reading notes for this article", "এই লেখা পড়ার সময় যা খেয়াল করবেন"],
    paragraphs: [
      [
        "As you read “{subject},” write down in your own words the central question the article addresses. Then choose one statement you want to understand better. Write down the terms it uses and note which part is an observation, an explanation, or a suggested question. This gives you a specific passage to return to if you read about the subject elsewhere.",
        "“{subject}” পড়তে গিয়ে লেখাটির মূল প্রশ্নটি নিজের ভাষায় লিখুন। এরপর আরও ভালোভাবে বুঝতে চান এমন একটি বক্তব্য বেছে নিন। বক্তব্যে কোন শব্দ ব্যবহার করা হয়েছে এবং কোন অংশটি পর্যবেক্ষণ, ব্যাখ্যা বা পরের প্রশ্ন হিসেবে দেওয়া হয়েছে, তা লিখে রাখুন। পরে অন্য কোথাও একই বিষয় পড়লে তুলনার জন্য এই নির্দিষ্ট অনুচ্ছেদে ফিরে আসতে পারবেন।",
      ],
      [
        "If the article lists sources, open the one that relates most closely to that statement. Check its publication date and read enough to identify what was actually measured or described. If the answer comes from a different type of source, such as a personal account or a description of traditional practice, save that context with your notes so you remember how the information was obtained.",
        "লেখায় সূত্র দেওয়া থাকলে বক্তব্যটির সঙ্গে সবচেয়ে বেশি মেলে এমন সূত্র খুলুন। প্রকাশের তারিখ দেখুন এবং কী মাপা বা বর্ণনা করা হয়েছে তা বোঝার মতো অংশ পড়ুন। উত্তরটি ব্যক্তিগত অভিজ্ঞতা বা প্রচলিত চর্চার বিবরণের মতো অন্য ধরনের সূত্র থেকে এলে সেটি নোটে লিখুন। তাহলে পরে তথ্যটি কোন পদ্ধতিতে পাওয়া গেছে তা মনে থাকবে।",
      ],
      [
        "To compare this article with another explanation, use the category at the top or a keyword below to find related reading. Put the two main statements side by side. Ask whether they cover the same people, conditions or circumstances, and note any wording that limits the claim. A comparison is easier to revisit when you include both source links and the dates you checked them.",
        "আরেকটি ব্যাখ্যার সঙ্গে তুলনা করতে উপরের বিভাগ বা নিচের কীওয়ার্ড দিয়ে সম্পর্কিত লেখা খুঁজুন। দুই লেখার মূল বক্তব্য পাশাপাশি লিখুন। একই ধরনের মানুষ, অবস্থা বা পরিস্থিতি নিয়ে কথা হচ্ছে কি না দেখুন। দাবির সীমা বোঝায় এমন শব্দ আলাদা করে চিহ্নিত করুন। দুই সূত্রের লিংক এবং আপনি কোন তারিখে দেখেছেন তা লিখলে পরে তুলনাটি আবার বুঝতে সুবিধা হবে।",
      ],
      [
        "Finish by noting what you learned and which question is still open. If your question concerns your own care, bring the passage and any source you found to a qualified healthcare professional. If you share the article with someone else, send the page link and the section you found useful. That gives the reader enough context to see how the article relates to the conversation.",
        "শেষে কী শিখলেন এবং কোন প্রশ্নের উত্তর এখনো বাকি তা লিখুন। প্রশ্নটি নিজের যত্ন নিয়ে হলে নির্দিষ্ট অনুচ্ছেদ ও পাওয়া সূত্র যোগ্য স্বাস্থ্যকর্মীর কাছে নিয়ে যান। কাউকে লেখাটি পাঠালে পৃষ্ঠার লিংক ও যে অংশটি আপনার কাজে লেগেছে সেটির কথা জানান। এতে পাঠক বুঝতে পারবেন কথোপকথনের সঙ্গে লেখাটির কোন অংশের সম্পর্ক আছে। আপনি প্রশ্নটি কেন করেছেন, সেটিও তিনি জানতে পারবেন। নতুন তথ্য পেলে প্রথম নোটে তারিখসহ লিখে রাখুন। তাহলে পরে মনে থাকবে কোন তথ্য লেখায় পড়েছিলেন এবং কোনটি অন্য সূত্র থেকে যোগ করেছেন। একই বিষয়ের পরবর্তী লেখা পড়ার সময় সেই নোটটি আবার দেখতে পারেন।",
      ],
    ],
  },
} satisfies Record<string, Guide>;

export async function PublicPageGuide({ page, subject = "" }: {
  page: keyof typeof guides;
  subject?: string;
}) {
  const t = await translator();
  const guide: Guide = guides[page];
  const resource = guide.resource && resources[guide.resource];
  const localize = ([en, bn]: [string, string]) => t(en, bn).replaceAll("{subject}", () => subject);

  return (
    <PageInformation
      title={localize(guide.title)}
      resource={resource ? { href: resource.href, label: t(resource.label[0], resource.label[1]) } : undefined}
    >
      {guide.paragraphs.map((paragraph, index) => <p key={index}>{localize(paragraph)}</p>)}
    </PageInformation>
  );
}
