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
    width="110mm"
    height="80mm"
    routingDisabled
    schAutoLayoutEnabled
    schTraceAutoLabelEnabled
    schMaxTraceDistance="8mm"
  >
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
