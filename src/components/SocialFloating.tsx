import { motion } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";

const TikTokIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const socials = [
  { Icon: TikTokIcon, label: "TikTok", href: "#" },
  { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/velmor.tn?igsh=MThyYWhmc2tjZDcyNg==" },
  { Icon: Facebook, label: "Facebook", href: "#" },
];

const SocialFloating = () => {
  return (
    <motion.div
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-6 hidden md:flex"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
    >
      {socials.map(({ Icon, label, href }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="text-muted-foreground hover:text-foreground hover:glow-icon transition-all duration-300"
        >
          <Icon size={18} />
        </a>
      ))}
    </motion.div>
  );
};

export default SocialFloating;
