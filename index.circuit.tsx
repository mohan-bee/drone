import {
  droneBoardCutouts,
  droneBoardOutline,
} from "./board/DroneFrameGeometry"
import { ChargerSection } from "./sections/ChargerSection"
import { ControllerSection } from "./sections/ControllerSection"
import { DebugLedsSection } from "./sections/DebugLedsSection"
import { ImuExpansionSection } from "./sections/ImuExpansionSection"
import { MotorDriversSection } from "./sections/MotorDriversSection"
import { OnOffSection } from "./sections/OnOffSection"
import { PowerSection } from "./sections/PowerSection"
import { UsbUartSection } from "./sections/UsbUartSection"

export default () => (
  <board
    outline={droneBoardOutline}
    routingDisabled
    schAutoLayoutEnabled
    schTraceAutoLabelEnabled
    schMaxTraceDistance="8mm"
  >
    {droneBoardCutouts.map((points, index) => (
      <cutout
        key={`drone-frame-cutout-${index + 1}`}
        name={`CUTOUT${index + 1}`}
        shape="polygon"
        points={points}
      />
    ))}
    <PowerSection />
    <OnOffSection />
    <ChargerSection />
    <UsbUartSection />
    <ControllerSection />
    <ImuExpansionSection />
    <MotorDriversSection />
    <DebugLedsSection />
  </board>
)
