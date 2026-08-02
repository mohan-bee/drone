import { K3_1280S_F1 } from "../imports/K3_1280S_F1"

const section = "On/Off Circuit"

export const OnOffSection = () => (
  <>
    <schematicsection name={section} />
    <K3_1280S_F1
      name="SW1"
      schSectionName={section}
      pcbX="30mm"
      pcbY="-26mm"
    />
    <resistor
      name="R2"
      resistance="100k"
      footprint="0603"
      schSectionName={section}
    />

    <trace from="net.VBUS" to=".R2 > .pin1" />
    <trace from=".R2 > .pin2" to="net.LDO_H" />
    <trace from=".SW1 > .pin3" to="net.LDO_H" />
    <trace from=".SW1 > .pin2" to="net.LDO_EN" />
    <trace from=".SW1 > .pin1" to="net.GND" />
  </>
)

export default () => (
  <board
    routingDisabled
    schAutoLayoutEnabled
    schTraceAutoLabelEnabled
    schMaxTraceDistance="8mm"
  >
    <OnOffSection />
  </board>
)
