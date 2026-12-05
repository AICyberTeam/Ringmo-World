# SAR angle-conditioned examples

Four DZX cases from Figure 8 of the author-supplied manuscript *FAIR-SAR-2M: A Measured-Generated Full-Aspect SAR Dataset for Automatic Target Recognition* (`TPAMI-2026-09-3756_Proof_hi.pdf`, PDF page 16, manuscript page 11).

Each case pairs the **SPhy-DiT (Ours)** and **True** images from the same figure row. Row numbers count the six data rows from top to bottom.

| Case | Angle | Protocol | Figure row | Generated | Measured |
| --- | ---: | --- | ---: | --- | --- |
| DZX | 10° | Interpolation | 1 | [Generated](dzx-angle-010-generated.png) | [Measured](dzx-angle-010-measured.png) |
| DZX | 340° | Interpolation | 2 | [Generated](dzx-angle-340-generated.png) | [Measured](dzx-angle-340-measured.png) |
| DZX | 310° | Extrapolation | 4 | [Generated](dzx-angle-310-generated.png) | [Measured](dzx-angle-310-measured.png) |
| DZX | 315° | Extrapolation | 5 | [Generated](dzx-angle-315-generated.png) | [Measured](dzx-angle-315-measured.png) |

## Extraction

All eight source image objects are **128 × 128 pixels**, encoded as JPEG in the PDF. They were decoded directly and saved as PNG at the same dimensions, preserving the decoded pixels. Their PDF display matrices require no rotation or reflection. No cropping, resampling, contrast adjustment, or image generation was applied. Display the images at no more than 128 CSS pixels per side.

The source PDF SHA-256 is `172043eecefd8deae2862cb3a1925667af83a2e7e1c2cef1a4bdbb8953e4507c`. [provenance.json](provenance.json) records each original prompt, protocol, row, column, PDF xref, page rectangle, pixel dimensions, and source/output hashes.

## Presentation

Use these as individual angle-conditioned cases. The selected figure rows do not identify a shared physical aircraft or polarization settings, so they do not establish a continuous rotation sequence or a polarization comparison.
