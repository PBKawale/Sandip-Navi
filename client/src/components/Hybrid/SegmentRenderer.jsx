import IndoorMapView    from '../Indoor/IndoorMapView';
import ConfirmationCard from './ConfirmationCard';
import OutdoorView      from './OutdoorView';

export default function SegmentRenderer({ segment, onAdvance }) {
  if (!segment) return null;

  switch (segment.type) {

    case "indoor":
      return <IndoorMapView building={segment.building} floor={segment.floor}
               path={segment.path} onReachedDestination={onAdvance} />;

    case "floor_transition":
      return <ConfirmationCard
               icon={segment.direction === "up" ? "⬆️" : "⬇️"}
               message={`Take stairs ${segment.direction} to Floor ${segment.toFloor}`}
               subtext={`Currently on Floor ${segment.fromFloor}`}
               confirmLabel="I'm on the correct floor"
               onConfirm={onAdvance} />;

    case "exit_confirmation":
      return <ConfirmationCard
               icon="🚪"
               message={`Exit ${segment.building.toUpperCase()} now`}
               subtext="Walk out through the main entrance, then confirm."
               confirmLabel="I've exited the building"
               onConfirm={onAdvance} />;  // ← THIS triggers outdoor nav

    case "outdoor":
      return <OutdoorView path={segment.path} onReachedDestination={onAdvance} />;

    case "entry_confirmation":
      return <ConfirmationCard
               icon="🏢"
               message={`Enter ${segment.building.toUpperCase()} now`}
               subtext="Walk inside through the main entrance, then confirm."
               confirmLabel="I've entered the building"
               onConfirm={onAdvance} />;

    default:
      return null;
  }
}