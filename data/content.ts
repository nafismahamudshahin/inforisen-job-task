export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#story" },
  { label: "Contact Us", href: "#affiliate" },
  { label: "Blog", href: "#blog" },
];

export const stats = [
  { label: "Total Active Users", value: 13485, icon: "users" },
  { label: "Total Services", value: 4298, icon: "target" },
  { label: "Total Users", value: 13590, icon: "user" },
  { label: "Total Orders", value: 1390199, icon: "clipboard" },
  { label: "Total Completed Orders", value: 1109869, icon: "package" },
  { label: "Total Ticket", value: 10561, icon: "ticket" },
] as const;

export const platforms = [
  { name: "Facebook", icon: "facebook" },
  { name: "Instagram", icon: "instagram" },
  { name: "YouTube", icon: "youtube" },
  { name: "LinkedIn", icon: "linkedin" },
  { name: "X (Twitter)", icon: "x-twitter" },
  { name: "TikTok", icon: "tiktok" },
  { name: "Telegram", icon: "telegram" },
  { name: "Spotify", icon: "spotify" },
  { name: "Sound Cloud", icon: "sound-cloud" },
  { name: "Threads", icon: "threads" },
  { name: "Discord", icon: "discord" },
  { name: "Traffic", icon: "website-traffic" },
  { name: "Shopee", icon: "shopee" },
] as const;

export const platformCopy: Record<string, string> = {
  Facebook: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
  Instagram: "Grow your Instagram with followers, likes, reel views and story reach delivered through safe, drip-fed orders. Choose a trustworthy provider that never asks for your password and keeps your account secure.",
  YouTube: "Boost YouTube subscribers, views and watch time to help your channel get discovered faster. Our delivery is steady and natural-looking so your growth stays sustainable.",
  LinkedIn: "Strengthen your professional presence with followers, connections and post engagement on LinkedIn, delivered gradually to look natural to your network.",
  "X (Twitter)": "Gain followers, retweets, likes and impressions on X to amplify your voice. Fast start times and stable delivery on every order.",
  TikTok: "Push your videos further with TikTok views, likes and followers. Our panel helps your content reach more For You pages with reliable delivery.",
  Telegram: "Grow channels and groups with members, post views and reactions that build real social proof for your community.",
  Spotify: "Raise your profile as an artist with plays, followers and playlist saves that help your music get noticed.",
  "Sound Cloud": "Increase plays, likes and followers on SoundCloud to get your tracks in front of more listeners.",
  Threads: "Build your presence on Threads with followers and engagement that make your profile look active and trusted.",
  Discord: "Fill your Discord server with members and activity to build a lively community from day one.",
  Traffic: "Drive real website traffic from targeted sources to boost visibility, rankings and conversions for your business.",
  Shopee: "Improve your Shopee store credibility with followers and engagement that help your products stand out.",
};

export const steps = [
  { n: "I", title: "Sign Up", text: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.", cta: "Sign Up Now", primary: true },
  { n: "II", title: "Add Funds", text: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.", cta: "Check Payment Methods" },
  { n: "III", title: "Browse Our Services", text: "4,562+ services across 12 platforms — find the right service for your campaign.", cta: "Check Our Service" },
  { n: "IV", title: "Place Your Order", text: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.", cta: "Sign Up Now" },
  { n: "V", title: "Get Result", text: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.", cta: "Sign Up Now" },
];

export const features = [
  { icon: "/images/icons/api.png", title: "API Integration", text: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration." },
  { icon: "/images/icons/mass-order.png", title: "Mass Order", text: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save." },
  { icon: "drip", title: "Drip Feed System", text: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel." },
];

export const advantages = [
  { icon: "adv-quality", title: "High-Quality Engagements", text: "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel." },
  { icon: "adv-range", title: "Wide Range of Services", text: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns." },
  { icon: "adv-dashboard", title: "User-Friendly Dashboard", text: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance." },
  { icon: "adv-cost", title: "Cost-Effective SMM Services (From $0.01)", text: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save." },
  { icon: "adv-payments", title: "10+ methods Payment Systems", text: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways." },
  { icon: "adv-start", title: "Orders start in 1 minute", text: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard." },
  { icon: "adv-response", title: "Avg response under 5 minutes (24/7 Support)", text: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu." },
  { icon: "adv-refund", title: "Refund Opportunity", text: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount is credited to your panel balance within 12 hours. Every service qualifies, no fine print." },
  { icon: "adv-country", title: "Country-Specific Services", text: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign." },
];

export const benefit = [
  { q: "Digital Marketing Agencies", a: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry, more volume, less friction, better margins." },
  { q: "E-commerce & Local Businesses", a: "Social proof sells. Boost your store's followers, likes and reviews-style engagement so new visitors trust your brand faster, and keep your campaigns affordable even on a small budget." },
  { q: "Influencers & Content Creators", a: "Reach the milestones that unlock brand deals and monetization sooner. Add views, likes and followers across Instagram, TikTok and YouTube while you focus on creating." },
  { q: "Musicians & Artists", a: "Get your tracks heard. Increase plays and followers on Spotify and SoundCloud so your music climbs discovery algorithms and reaches more listeners." },
  { q: "Startups & New Brands", a: "Launching from zero is the hardest part. Build instant credibility with steady, natural-looking growth so your first customers find an active, trusted brand." },
  { q: "Non-Profits & Event Organisers", a: "Spread your message further. Grow your community and promote events with affordable engagement that helps your cause get the attention it deserves." },
];

export const trust = [
  { name: "google" },
  { name: "trustpilot" },
  { name: "facebook" },
];

export const testimonials = [
  { name: "Zin Min Khant", role: "Business Owner", text: "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!" },
  { name: "Emily", role: "Social Media Influencer", text: "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!" },
  { name: "Rahim Ahmed", role: "Digital Marketer", text: "Fast delivery, fair prices and real support. Orders start almost instantly and refills actually work. By far the most reliable panel I have used for my client campaigns." },
  { name: "Sara Khan", role: "Content Creator", text: "My Instagram engagement doubled in two weeks. The dashboard is clean and support replies in minutes. I recommend Inforisen to every creator I know." },
  { name: "Tanvir Hasan", role: "Agency Owner", text: "The API and mass order tools save my team hours every day. Perfect for reselling to clients at wholesale pricing without any hassle." },
  { name: "Maria Lopez", role: "Brand Manager", text: "Great value and consistent quality. We use Inforisen for every product launch campaign now and the results speak for themselves." },
];

export const countries = [
  { title: "Best SMM Panel in the USA", text: "YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster." },
  { title: "Best SMM Panel in India", text: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market." },
  { title: "Best SMM Panel in Bangladesh", text: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platform without payment friction." },
  { title: "Best SMM Panel in the UK", text: "Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns." },
];

export const faqs = [
  { q: "What is an SMM panel?", a: "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing." },
  { q: "Is my account safe? Do you need my password?", a: "Your account is safe. We never ask for your password — only the public link to your profile or post. Drip-feed delivery keeps growth looking natural." },
  { q: "How fast does delivery start?", a: "Most orders start within 1 minute of placement. Each service page lists its own delivery speed so you know what to expect before ordering." },
  { q: "Do you offer refills?", a: "Yes. Services marked with a refill guarantee are automatically refilled if the count drops within the guarantee period." },
  { q: "Can I get a refund?", a: "Yes. If an order fails or only partially completes, the remaining amount is credited back to your panel balance, usually within 12 hours." },
  { q: "What is drip feed delivery?", a: "Drip feed spreads an order over time in smaller batches instead of delivering everything at once, so growth looks organic and avoids sudden spikes." },
  { q: "What is the minimum order?", a: "Most services have a minimum of 100 units and start at just $0.01, so you can test any service without overspending." },
];

export const posts = [
  { title: "What is SMM Panel? Why SMM Panels are important in 2024?", tag: "Smm Panel", date: "Sunday, 08 Mar 2026", text: "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...", kind: "brain" },
  { title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from", tag: "Marketing", date: "Sunday, 08 Mar 2026", text: "Welcome to the most complete guide on \"TikTok SMM Panels\". If you want to improve your TikTok presence, gain more followers, likes, views, and comments,", kind: "cubes" },
  { title: "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh", tag: "Smm Panel", date: "Sunday, 08 Mar 2026", text: "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...", kind: "eth" },
];

export const footerCols = [
  { title: "Quick Links", links: ["Home", "Services", "Sign Up"] },
  { title: "Help", links: ["API", "Payment Method", "Blog", "Tutorial Video"] },
  { title: "Our Services", links: ["Facebook SMM Panel", "Youtube SMM Channel", "TikTok SMM Channel", "X(Twitter) SMM Channel", "Telegram SMM Channel", "Spotify SMM Channel"] },
  { title: "Service Area", links: ["SMM Panel BD", "SMM Panel UK", "SMM Panel India", "SMM Panel Indonesia", "SMM Panel Thailand", "SMM Panel Pakistan"] },
];
