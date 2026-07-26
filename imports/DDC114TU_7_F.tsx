import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["E1"],
  pin2: ["B1"],
  pin3: ["C2"],
  pin4: ["E2"],
  pin5: ["B2"],
  pin6: ["C1"]
} as const

export const DDC114TU_7_F = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C526523"
  ]
}}
      manufacturerPartNumber="DDC114TU_7_F"
      footprint="sot563_p0.65mm_w2.7602mm_pl0.78mm_pin1location(leftside,bottom)"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C526523.obj?uuid=c48363a009b446bc89c236a3f3be363d",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C526523.step?uuid=c48363a009b446bc89c236a3f3be363d",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: -0.000012700000070253736, z: 0 },
      }}
      {...props}
    />
  )
}