import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
//auth routes
import { authRoutes } from "./feature/auth/routes.jsx";

import LandingPage from "./pages/LandingPage";
import AboutPage from "./routes/About.jsx";
import FeaturesPage from "./routes/Features.jsx";
import Contact from "./routes/Contact.jsx";
import MapPage from "./routes/MapPage.jsx";
import RouteNavigator from "./components/Map/RouteNavigator.jsx";
import HybridNavigatorPage from "./routes/HybridNavigatorPage.jsx";

// multi-floor building renderers
import BuildingARenderer from "./BuildingARenderer.jsx";
import BuildingBRenderer from "./BuildingBRenderer.jsx";

// admin building 2 floors
import { adminBuildingData } from "./indoor/data/admin_building.js";
import { libraryLayoutJson } from "./indoor/data/library.js";

// corebuildings 2 floors
import { coreBuildingF1 } from './indoor/data/coreBuildingF1.js';
import { coreBuildingF2 } from './indoor/data/coreBuildingF2.js';

// Building A 3 floors
import { buildingAbasement } from './indoor/data/buildingAbasement.js';
import { buildingAGround }   from './indoor/data/buildingAGround.js';
import { buildingAFirst }    from './indoor/data/buildingAFirst.js';

// Building B 3 floors
import { buildinBbasement } from './indoor/data/buildingBbasement.js';
import { buildinBGround }   from './indoor/data/buildingBGround.js';
import { buildingBFirst }   from './indoor/data/buildingBFirst.js';

// new buildings with data
import { BuildingA } from './indoor/data/buildings/buildingA/BuildingARenderer.jsx';
import { BuildingB } from './indoor/data/buildings/buildingB/BuildingBRenderer.jsx';
import { BuildingC } from './indoor/data/buildings/buildingC/BuildingCRenderer.jsx';
import { BuildingD } from './indoor/data/buildings/buildingD/BuildingDRenderer.jsx';
import { BuildingE } from './indoor/data/buildings/buildingE/BuildingERenderer.jsx';
import { AdminBuilding } from './indoor/data/buildings/AdminBuilding/AdminBuildingRenderer.jsx';
import { CoreBuilding } from './indoor/data/buildings/CoreBuilding/CoreBuildingRenderer.jsx';

import AllIndoorBuildings from './indoor/AllIndoorBuilding.jsx';
import ScanPage from "./routes/ScanPage.jsx";
import Header from "./pages/Header.jsx";
import { useLocation } from "react-router-dom";

const EnhancedFloorPlan = lazy(() => import("./indoor/enhanced_floor_plan.jsx"));

function renderRouteConfig(route, index = 0) {
  const key = route.path ?? `index-${index}`;

  if (route.children?.length) {
    return (
      <Route key={key} path={route.path} element={route.element}>
        {route.index ? <Route index element={route.index.element} /> : null}
        {route.children.map((child, childIndex) => renderRouteConfig(child, childIndex))}
      </Route>
    );
  }

  if (route.index) {
    return <Route key={key} index element={route.element} />;
  }

  return <Route key={key} path={route.path} element={route.element} />;
}

export default function App() {
  const location = useLocation();
  const isLandingPage = location.pathname === "/";
  const isScanPage = location.pathname === "/scan";
  const isMapPage = location.pathname === "/map" || location.pathname.startsWith("/map/");

  return (
    <>
      {!isLandingPage && !isScanPage && !isMapPage && <Header />}
      <Routes>
        {authRoutes.map((route, index) => renderRouteConfig(route, index))}
        <Route path="/" element={<LandingPage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/map/:startNode/:endNode" element={<MapPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/scan" element={<ScanPage />} />

        {/* Hybrid Navigation Orchestrator */}
        <Route path="/hybrid" element={<HybridNavigatorPage />} />

        {/* Multi-floor building views */}
        <Route path="/buildingA"                       element={<BuildingA />} />
        <Route path="/buildingA/:startNode"            element={<BuildingA />} />
        <Route path="/buildingA/:startNode/:endNode"   element={<BuildingA />} />
        <Route path="/buildingB"                       element={<BuildingB />} />
        <Route path="/buildingB/:startNode"            element={<BuildingB />} />
        <Route path="/buildingB/:startNode/:endNode"   element={<BuildingB />} />

        {/* Indoor Navigation (direct floor plan views) */}
        <Route path="/indoor" element={<AllIndoorBuildings />} />

        <Route path="/adminBuilding"                     element={<AdminBuilding />} />
        <Route path="/adminBuilding/:startNode"          element={<AdminBuilding />} />
        <Route path="/adminBuilding/:startNode/:endNode" element={<AdminBuilding />} />

        <Route path="/coreBuilding"                     element={<CoreBuilding />} />
        <Route path="/coreBuilding/:startNode"          element={<CoreBuilding />} />
        <Route path="/coreBuilding/:startNode/:endNode" element={<CoreBuilding />} />

        <Route
          path="/indoor/library"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={libraryLayoutJson} />
            </Suspense>
          }
        />
        <Route
          path="/indoor/coreBuildingF1"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={coreBuildingF1} />
            </Suspense>
          }
        />
        <Route
          path="/indoor/coreBuildingF2"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={coreBuildingF2} />
            </Suspense>
          }
        />
        <Route
          path="/indoor/buildingAbasement"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={buildingAbasement} />
            </Suspense>
          }
        />
        <Route
          path="/indoor/buildingAGround"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={buildingAGround} />
            </Suspense>
          }
        />
        <Route
          path="/indoor/buildingAFirst"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={buildingAFirst} />
            </Suspense>
          }
        />
        <Route
          path="/indoor/buildinBbasement"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={buildinBbasement} />
            </Suspense>
          }
        />
        <Route
          path="/indoor/buildinBGround"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={buildinBGround} />
            </Suspense>
          }
        />
        <Route
          path="/indoor/buildingBFirst"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <EnhancedFloorPlan layoutJson={buildingBFirst} />
            </Suspense>
          }
        />

        <Route path="/buildingC"                       element={<BuildingC />} />
        <Route path="/buildingC/:startNode"            element={<BuildingC />} />
        <Route path="/buildingC/:startNode/:endNode"   element={<BuildingC />} />

        <Route path="/buildingD"                       element={<BuildingD />} />
        <Route path="/buildingD/:startNode"            element={<BuildingD />} />
        <Route path="/buildingD/:startNode/:endNode"   element={<BuildingD />} />

        <Route path="/buildingE"                       element={<BuildingE />} />
        <Route path="/buildingE/:startNode"            element={<BuildingE />} />
        <Route path="/buildingE/:startNode/:endNode"   element={<BuildingE />} />

        <Route path="/newBuildingA"                       element={<BuildingA />} />
        <Route path="/newBuildingA/:startNode"            element={<BuildingA />} />
        <Route path="/newBuildingA/:startNode/:endNode"   element={<BuildingA />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
