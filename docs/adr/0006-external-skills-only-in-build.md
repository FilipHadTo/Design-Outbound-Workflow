# External visual skills run only in Build, driven by the asset map

Skills that produce visuals (line illustrations, shaders, flat patterns) run only during Build, and only where the asset map assigns them to a section. The asset map is decided at the end of Concept, once the outline and the signature are fixed (ADR 0011). Running these skills earlier lets them define the page's style. Running them without a plan risks missing the sections where they fit.
