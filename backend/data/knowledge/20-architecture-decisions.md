# Architecture Decisions

## Why a layered detection-then-segmentation pipeline for BIM?

Floor-plan parsing is bimodal: large structural elements (walls) vs small
fixtures (doors, windows). YOLO is great at the bounding-box stage; SAM
+ Detectron2 give clean instance masks for downstream geometry. Combining
them outperforms either alone on real CAD/PDF inputs.

## Why FastAPI + Redis async microservices?

CV inference + Autodesk APS calls are I/O-bound at the request level but
GPU-bound at the inference level. FastAPI gives clean async endpoints,
Redis acts as the queue between web workers and inference workers, and
the architecture scales horizontally per worker class. Net effect: 3×
throughput vs a synchronous monolith.

## Why FAISS over a managed vector DB?

For internal engineering corpora, FAISS Flat IP gives exact recall with
zero training overhead. When the corpus crosses ~50K chunks, the same
interface migrates to IVF / HNSW or pgvector without changing call sites.

## Why LangGraph for the multi-agent SDLC platform?

Free-form chains are hard to debug. LangGraph's explicit graph + typed
state lets us put a verification step after every artifact and
auto-regenerate when a stage fails — that's the difference between a
"demo" agent and one engineers actually use.

## Why GEE × Autodesk Forma for flood resilience?

GEE owns the geospatial data layer; Forma owns the design surface. The
agent is the bridge: it grounds reasoning in real DEM + rainfall +
land-use data and writes recommendations back into the design context.
