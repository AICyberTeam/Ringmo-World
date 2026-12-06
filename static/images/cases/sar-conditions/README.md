# SAR angle and polarization images

The current angle examples pair measured and generated 128 × 128 images for T504N at 150° and 155° and DZX at 300° and 305°.

The full-polarization example uses JAC Junling acquisition 345080. The supplied 1200 × 1200 PNGs show the HH, HV, VH and VV equivalent intensities derived from T3 on a common decibel scale. HV and VH coincide under reciprocity.

## Manuscript figures

Four DZX cases from Figure 8 of the author-supplied manuscript *FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition* (`TPAMI-2026-09-3756_Proof_hi.pdf`, PDF page 16, manuscript page 11).

Each case pairs **SPhy-DiT (Ours)** with **True** from the same figure row. Row numbers count the six data rows from top to bottom.

| Case | Angle | Protocol | Figure row | Generated | Measured |
| --- | ---: | --- | ---: | --- | --- |
| DZX | 10° | Interpolation | 1 | [Generated](dzx-angle-010-generated.png) | [Measured](dzx-angle-010-measured.png) |
| DZX | 340° | Interpolation | 2 | [Generated](dzx-angle-340-generated.png) | [Measured](dzx-angle-340-measured.png) |
| DZX | 310° | Extrapolation | 4 | [Generated](dzx-angle-310-generated.png) | [Measured](dzx-angle-310-measured.png) |
| DZX | 315° | Extrapolation | 5 | [Generated](dzx-angle-315-generated.png) | [Measured](dzx-angle-315-measured.png) |

## Extraction and display

All eight source objects are 128 × 128 JPEG images embedded in the PDF. They are decoded directly to PNG at the same dimensions and orientation, preserving the decoded pixels. The gallery displays each image at up to 128 CSS pixels per side.

The source PDF SHA-256 is `172043eecefd8deae2862cb3a1925667af83a2e7e1c2cef1a4bdbb8953e4507c`. [provenance.json](provenance.json) records each prompt, protocol, figure row and column, PDF xref, page rectangle, pixel dimensions and source/output hashes.

## Case scope

Each row is an independent comparison conditioned on target class and azimuth. The figure identifies DZX as the target class and gives the angle for each example. Dataset-level polarization conditions are described in [FAIR-SAR-2M](../../../../docs/fair-sar-2m.md).
