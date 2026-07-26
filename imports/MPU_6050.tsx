import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["CLKIN"],
  pin2: ["NC1"],
  pin3: ["NC2"],
  pin4: ["NC3"],
  pin5: ["NC4"],
  pin6: ["AUX_DA"],
  pin7: ["AUX_CL"],
  pin8: ["VLOGIC"],
  pin9: ["AD0"],
  pin10: ["REGOUT"],
  pin11: ["FSYNC"],
  pin12: ["INT"],
  pin13: ["VDD"],
  pin14: ["NC5"],
  pin15: ["NC6"],
  pin16: ["NC7"],
  pin17: ["NC8"],
  pin18: ["GND"],
  pin19: ["RESV1"],
  pin20: ["CPOUT"],
  pin21: ["RESV2"],
  pin22: ["RESV3"],
  pin23: ["SCL"],
  pin24: ["SDA"],
  pin25: ["EP"]
} as const

const footprinterPinLabels = {
  ...pinLabels,
  "pin25": [...pinLabels["pin25"], "thermalpad"],
} as const

export const MPU_6050 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={footprinterPinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C24112"
  ]
}}
      manufacturerPartNumber="MPU_6050"
      footprint="qfn24_thermalpad2.7mmx2.7mm_pillpads_p0.4999mm_pw0.28mm_pl0.8mm_pin1location(bottomside,left)"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C24112.obj?uuid=78358972877945cb927aaf48cb6c1c63",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C24112.step?uuid=78358972877945cb927aaf48cb6c1c63",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0, z: 0 },
      }}
      {...props}
    />
  )
}