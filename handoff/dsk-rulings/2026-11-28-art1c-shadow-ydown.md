# DSK ruling: manifest shadow axis is y-down (2026-11-28)

Amends: P3 of handoff/dsk-rulings/2026-11-28-art1-palette.md (main 8420f4f8), and ART1b2 Ruling 3. Asked by: Engine Architect, 2026-11-28, for ART1c. Bake-tool scope only: no project-format, core-types, version or migration change.

## S1. Shadow shapes are y-down from the foot (option a)
- manifest.json `shadow` entries keep the numbers exactly as the Python engine returns them (engine.py shadow_mask: fy + cy·k). They are base px from the foot, with x to the right and **y down**. This replaces "y up" in P3.
- No negation at bake time. The bake stays pixel- and byte-identical to the Python.
- Reason: the engine draws y-down too, so only one direction exists end to end. ART2 needs no axis flip, which removes the y-up to y-down conversion that P3's "Not ruled yet" line asked for. Shadow and `k` in projects still need a format ruling and a CN before ART2 stores them.
