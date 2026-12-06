# Cross-modal images from TerraWorld

The current gallery uses the original PNG triplets from the supplied SAR-to-optical and NIR-to-optical exports. Each triplet contains the input, generated image and optical reference for the same sample.

| Scene | Modality | Sample | Dimensions |
| --- | --- | --- | --- |
| Marina | SAR | 017857 | 256 × 256 |
| Village roads | SAR | 018676 | 256 × 256 |
| River valley | NIR | 006515 | 512 × 512 |
| Farmland | NIR | 006930 | 512 × 512 |

## Manuscript figures

The earlier examples come from image objects embedded in the author-supplied manuscript **TerraWorld: A Conditional Generative Foundation Model for Sparse-to-Continuous Earth Observation**.

| Case | PDF page | Figure / row | Embedded image dimensions |
| --- | ---: | --- | --- |
| SAR → optical, harbor | 19 | Figure 10 / (a) | 256 × 256 |
| SAR → optical, urban | 19 | Figure 10 / (c) | 256 × 256 |
| NIR → optical, urban | 20 | Figure 11 / (a) | 512 × 512 |
| NIR → optical, farmland | 20 | Figure 11 / (d) | 512 × 512 |

Each scene contains the conditioning image, the generated optical image from the figure's “Ours” column, and the observed optical target.

## Extraction

SAR files preserve the PNG bytes returned by PyMuPDF's image extractor. The NIR image objects have a negative vertical display transform in the PDF, so their rows are reversed to match the page orientation. This permutation preserves the pixel values, including the source NIR inputs' dark, quantized appearance.

The dimensions above describe the embedded manuscript images. The website caps each comparison at those dimensions and provides enlargement controls for the source images.

[provenance.json](provenance.json) records the manuscript SHA-256, PDF page, image object identifiers, coordinates, orientation and output hashes.

## Related source figures

Complete comparison figures are stored in `modules/terraworld/docs/figures/`. The archive at `static/images/crossmodal-*.png` contains 137 × 137 SAR and 140 × 140 NIR crops from those figures.
