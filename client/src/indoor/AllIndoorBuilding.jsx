import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SandipBuilding from "../../public/sandip-building.jpeg";

// ===== CONFIG (EDIT HERE ONLY) =====
const DEFAULT_IMAGE_HEIGHT = "200px";

const buildings = [
  { id: 1, name: "Admin Building", description: "Administration & Management", image: SandipBuilding, route: "/adminBuilding", height: "220px" },
  { id: 2, name: "Core Building", description: "Central Facilities", image: "", route: "/coreBuilding" },
  { id: 3, name: "Building A", description: "Engineering Block", image: "", route: "/buildingA" },
  { id: 4, name: "Building B", description: "Science Block", image: "", route: "/buildingB" },
  { id: 5, name: "Building C", description: "Computer Labs", image: "", route: "/buildingC" },
  { id: 6, name: "Building D", description: "Lecture Halls", image: "", route: "/buildingD" },
  { id: 7, name: "Building E", description: "Research Center", image: "", route: "/buildingE" },
];

// ===== CARD =====
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

function BuildingCard({ building, index }) {
  const navigate = useNavigate();
  const height = building.height || DEFAULT_IMAGE_HEIGHT;

  const handleNavigate = () => {
    navigate(building.route);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleNavigate();
    }
  };

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      onClick={handleNavigate}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Visit ${building.name}`}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-500/20 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-400/0 to-blue-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:from-cyan-400/10 group-hover:to-blue-500/5" />

      {/* Image section */}
      <div className="relative w-full overflow-hidden" style={{ height }}>
        {building.image ? (
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
            style={{ backgroundImage: `url(${building.image})` }}
            aria-hidden="true"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cyan-500/10 via-slate-800/40 to-slate-950/60">
            <Building2 className="h-12 w-12 text-cyan-300/30" strokeWidth={1.5} />
          </div>
        )}

        {/* Readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

        {/* ID badge */}
        <div className="absolute right-3 top-3 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-cyan-200 backdrop-blur-md">
          #{String(building.id).padStart(2, "0")}
        </div>

        {/* Title block */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-lg font-semibold text-white">
                {building.name}
              </h3>
              {building.description && (
                <p className="mt-0.5 truncate text-xs text-white/60">
                  {building.description}
                </p>
              )}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNavigate();
              }}
              className="flex shrink-0 items-center gap-1.5 rounded-lg border border-cyan-300/30 bg-cyan-500/15 px-3 py-1.5 text-xs font-medium text-cyan-100 backdrop-blur-md transition-all hover:border-cyan-300/60 hover:bg-cyan-500/30 hover:text-white hover:shadow-lg hover:shadow-cyan-500/30"
              aria-label={`Visit ${building.name}`}
            >
              Visit
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ===== MAIN =====
export default function BuildingCards() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative">
        <div className="mx-auto max-w-7xl">
          {/* Section header */}
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                  Campus Directory
                </span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Explore <span className="text-cyan-300">Buildings</span>
              </h2>
              <p className="mt-1 text-sm text-white/50">
                Navigate across campus with indoor & outdoor wayfinding
              </p>
            </div>

            <div className="hidden text-right sm:block">
              <p className="text-xs uppercase tracking-wider text-white/40">Total</p>
              <p className="text-xl font-bold text-white">{buildings.length}</p>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {buildings.map((building, index) => (
              <BuildingCard key={building.id} building={building} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
