/** What the studio offers. Prices and inclusions are demo placeholders. */
export type Service = {
  key: string;
  color: string;
  from: string;
  image: string;
  description: string;
  includes: string[];
  /** Titles of related shoots (must match lib/shots titles). */
  related: string[];
};

export const services: Service[] = [
  {
    key: "Weddings",
    color: "#ed1c2b",
    from: "From $2,400",
    image: "/images/photo-1.jpg",
    description:
      "Quiet glances, loud laughter and everything in between. Documentary coverage of your whole day, told honestly and without stiff posing.",
    includes: ["Full-day coverage", "Engagement shoot", "Private online gallery", "Second shooter"],
    related: ["Golden Hour Vows", "Old Friends"],
  },
  {
    key: "Portraits",
    color: "#f5a524",
    from: "From $350",
    image: "/images/photo-2.jpg",
    description:
      "Portraits that feel like you on a good day: relaxed, confident and real. Studio, home or out on location.",
    includes: ["Studio or outdoor", "Wardrobe guidance", "15 retouched images"],
    related: ["Quiet Confidence", "Behind the Lens", "Street Couture"],
  },
  {
    key: "Events",
    color: "#3ddc84",
    from: "From $600",
    image: "/images/photo-3.jpg",
    description:
      "Parties, launches, graduations and celebrations documented naturally, with a preview gallery in your inbox within 48 hours.",
    includes: ["Parties & galas", "Corporate events", "48h preview gallery"],
    related: ["Night of Lights", "Caps in the Air", "Old Friends"],
  },
  {
    key: "Commercial",
    color: "#3b82f6",
    from: "Custom quote",
    image: "/images/photo-4.jpg",
    description:
      "Campaigns, products and brand stories for businesses that need a strong, consistent visual identity across web and print.",
    includes: ["Product & brand", "Campaign shoots", "Full usage licence"],
    related: ["Brand in Focus"],
  },
  {
    key: "Travel",
    color: "#c084fc",
    from: "From $900 / day",
    image: "/images/about-3.jpg",
    description:
      "Editorial and lifestyle work on the road for creators, journals and tourism brands. Early starts, long days, honest light.",
    includes: ["Multi-day trips", "Lifestyle & landscape", "Licensing for print & web"],
    related: ["Above the Clouds", "Long Road Home", "Wanderlust"],
  },
];

export const SERVICE_KEYS = services.map((s) => s.key);
