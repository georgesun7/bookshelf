import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";

type StoryType = "written" | "visualization" | "data";

// Label and colors for each story type. Change the colors here.
const storyTypes: Record<StoryType, { label: string; className: string }> = {
  written: {
    label: "Written",
    className: "bg-blue-100 text-blue-800",
  },
  visualization: {
    label: "Visualization Highlight",
    className: "bg-amber-100 text-amber-800",
  },
  data: {
    label: "Data Story",
    className: "bg-emerald-100 text-emerald-800",
  },
};

interface WrittenWorkItem {
  title: string;
  date: string;
  description: string;
  href: string;
  type: StoryType;
  external?: boolean;
}

const writtenWorks: WrittenWorkItem[] = [
  {
    title: "What challenges will Chicago’s next elected school board face?",
    date: "July 2026",
    description: "Chicago’s second school board election is set for November 3, with all 21 Board of Education seats up for grabs.",
    href: "/written/elected-school-board",
    type: "visualization",
  },
  {
    title: "How are nonviolent gun possession cases handled in Cook County?",
    date: "July 2026",
    description: "Three diversion programs now offer alternatives to prosecution in cases where licensing is often the main issue, though a relatively small number of cases are being referred to them.",
    href: "/written/nonviolent-gun-possession",
    type: "visualization",
  },
  {
    title: "By the Numbers: Rent in Evanston is rising, mainly near Northwestern",
    date: "November 2026",
    description: "by George Sun",
    href: "https://dailynorthwestern.com/2026/11/11/data-visualization/by-the-numbers-rent-in-evanston-is-rising-mainly-near-northwestern/",
    type: "data",
    external: true,
  },
  {
    title: "A dive into the Red Line’s crime problem",
    date: "May 2026",
    description: "A decade of data shows that theft dominates crime near Red Line stations.",
    href: "/written/cta-crime",
    type: "data",
  },
  {
    title: "Artistic swimming’s beauty comes at a cost",
    date: "March 2026",
    description: "Athletes endure injuries, exhaustion and financial strain.",
    href: "/written/artistic-swimming",
    type: "written",
  },
  {
    title: "Trinkets and Treasure",
    date: "June 2026",
    description: "Curating identity through collectibles.",
    href: "/written/trinkets-and-treasure",
    type: "written",
  },

  {
    title: "Rallying together",
    date: "March 2025",
    description: "Cultivating community across the net.",
    href: "https://nuazn.com/rallying-together",
    type: "written",
    external: true,
  },

  {
    title: "By the Numbers: Defensive failures, lack of threes key to ’Cats men’s basketball losses",
    date: "January 2026",
    description: "by George Sun",
    href: "https://dailynorthwestern.com/2026/01/20/data-visualization/by-the-numbers-defensive-failures-lack-of-threes-key-to-cats-mens-basketball-losses/",
    type: "data",
    external: true,
  },

  {
    title: "Sneakerheads at Northwestern collect, sell sneakers",
    date: "May 2025",
    description: "by George Sun",
    href: "https://dailynorthwestern.com/2025/05/28/ae/sneakerheads-at-northwestern-collect-sell-sneakers/",
    type: "written",
    external: true,
  },
];

const WrittenWorkRow = ({ item, index }: { item: WrittenWorkItem; index: number }) => {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="flex items-start justify-between py-7 md:py-9 border-b border-border hover:bg-secondary/50 transition-colors px-1 -mx-1 group"
    >
      <div className="flex-1 min-w-0 pr-4">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-body">
            {item.date}
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.15em] font-body font-medium px-2 py-0.5 rounded-full ${storyTypes[item.type].className}`}
          >
            {storyTypes[item.type].label}
          </span>
        </div>

        <h3 className="text-lg md:text-xl font-display font-semibold text-foreground group-hover:opacity-70 transition-opacity mb-2">
          {item.title}
        </h3>

        <p className="text-sm text-muted-foreground font-body leading-relaxed">
          {item.description}
        </p>
      </div>

      <span className="text-muted-foreground group-hover:text-foreground transition-colors mt-1 flex-shrink-0">
        <ExternalLink className="w-3.5 h-3.5" />
      </span>
    </motion.div>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={item.href} className="block">
      {content}
    </Link>
  );
};

const WorkList = () => {
  return (
    <section id="work" className="py-16 md:py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-body">
            work samples
          </h2>
        </div>

        <div>
          {writtenWorks.map((item, index) => (
            <WrittenWorkRow key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkList;