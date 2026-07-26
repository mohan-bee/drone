import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["DCD"],
  pin2: ["pin2"],
  pin3: ["GND"],
  pin4: ["D_POS"],
  pin5: ["D_NEG"],
  pin6: ["VDD"],
  pin7: ["VREGIN"],
  pin8: ["VBUS"],
  pin9: ["RSTb"],
  pin10: ["NC"],
  pin11: ["SUSPENDb"],
  pin12: ["SUSPEND"],
  pin13: ["CHREN"],
  pin14: ["CHR1"],
  pin15: ["CHR0"],
  pin16: ["pin16"],
  pin17: ["pin17"],
  pin18: ["pin18"],
  pin19: ["pin19"],
  pin20: ["pin20"],
  pin21: ["pin21"],
  pin22: ["pin22"],
  pin23: ["CTS"],
  pin24: ["RTS"],
  pin25: ["RXD"],
  pin26: ["TXD"],
  pin27: ["DSR"],
  pin28: ["DTR"],
  pin29: ["EP"]
} as const

const footprinterPinLabels = {
  ...pinLabels,
  "pin29": [...pinLabels["pin29"], "thermalpad"],
} as const

export const CP2102N_A02_GQFN28R = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={footprinterPinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C964632"
  ]
}}
      manufacturerPartNumber="CP2102N_A02_GQFN28R"
      footprint="qfn28_thermalpad3.35mmx3.35mm_p0.4999mm_h5.8599mm_pw0.28mm_pl0.905mm"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C964632.obj?uuid=61cfa56e70774ad8ac53f7c7ad5b53e4",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C964632.step?uuid=61cfa56e70774ad8ac53f7c7ad5b53e4",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0, z: 0.01 },
      }}
      {...props}
    />
  )
}