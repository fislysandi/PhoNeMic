# Architecture

- Shared logic in `.cljc` where possible.
- Reagent UI compiled by shadow-cljs.
- Android and Linux host the same UI bundle with thin native shells.
- Linux audio path targets PipeWire virtual microphone.
