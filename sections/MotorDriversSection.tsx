import { SM02B_GHS_TB_LF__SN_ } from "../imports/SM02B_GHS_TB_LF__SN_"

const fp0603 = "0603"
const section = "Motor Drivers"
const connectorRefs = { 1: "J2", 2: "J5", 3: "J6", 4: "J4" } as const

const MotorMosfetFootprint = () => (
  <footprint>
    <smtpad portHints={["pin3"]} pcbX="1.15mm" pcbY="-0.95mm" width="1mm" height="0.8mm" shape="rect" />
    <smtpad portHints={["pin2"]} pcbX="1.15mm" pcbY="0.95mm" width="1mm" height="0.8mm" shape="rect" />
    <smtpad portHints={["pin1"]} pcbX="-1.15mm" pcbY="0mm" width="1mm" height="0.8mm" shape="rect" />
  </footprint>
)

const Motor = ({ n }: { n: 1 | 2 | 3 | 4 }) => {
  const connector = connectorRefs[n]
  const battPin = n === 1 || n === 3 ? 2 : 1
  const motorPin = battPin === 1 ? 2 : 1
  return (
    <group name={`motor_driver_${n}`} schAutoLayoutEnabled>
      <mosfet
        name={`T${n}`}
        channelType="n"
        mosfetMode="enhancement"
        manufacturerPartNumber="SI2302DS_T1_GE3_VB"
        supplierPartNumbers={{ jlcpcb: ["C558245"] }}
        footprint={<MotorMosfetFootprint />}
        schSectionName={section}
        connections={{
          gate: `net.MOT_${n}`,
          source: "net.GND",
          drain: `net.MOTOR_${n}_NEG`,
        }}
      />
      <resistor name={`R${17 + n}`} resistance="10k" footprint={fp0603} schSectionName={section} />
      <diode name={`D${n + 1}`} footprint="sod323" schOrientation="vertical" schSectionName={section} supplierPartNumbers={{ jlcpcb: ["C2128"] }} />
      <capacitor name={`C${14 + n}`} capacitance="1uF" footprint={fp0603} schOrientation="vertical" schSectionName={section} />
      <SM02B_GHS_TB_LF__SN_ name={connector} schSectionName={section} symbol={undefined} schWidth="1.2mm" schHeight="0.6mm" />
      <trace from={`.R${17 + n} > .pin2`} to={`net.MOT_${n}`} /><trace from={`.R${17 + n} > .pin1`} to="net.GND" />
      <trace from={`.D${n + 1} > .cathode`} to="net.BATT" /><trace from={`.D${n + 1} > .anode`} to={`net.MOTOR_${n}_NEG`} />
      <trace from={`.C${14 + n} > .pin1`} to="net.BATT" /><trace from={`.C${14 + n} > .pin2`} to={`net.MOTOR_${n}_NEG`} />
      <trace from={`.${connector} > .pin${battPin}`} to="net.BATT" /><trace from={`.${connector} > .pin${motorPin}`} to={`net.MOTOR_${n}_NEG`} />
    </group>
  )
}

export const MotorDriversSection = () => (
  <>
    <schematicsection name={section} />
    <Motor n={1} /><Motor n={2} /><Motor n={3} /><Motor n={4} />
  </>
)

export default () => (
  <board routingDisabled schAutoLayoutEnabled schTraceAutoLabelEnabled schMaxTraceDistance="8mm">
    <MotorDriversSection />
  </board>
)
