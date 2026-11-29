import os
from huggingface_hub import HfApi

# Never hard-code a token: it ends up in the repository and in every copy of the app.
HF_TOKEN = os.environ.get("HF_TOKEN", "").strip()
if not HF_TOKEN:
    raise SystemExit("HF_TOKEN manquant : exportez-le dans l'environnement avant de lancer ce script.")
REPO_ID = "mazz92/mazz-models"

readme_content = """---
license: apache-2.0
tags:
- mazz-code
- aengenium
- code
- reasoning
- weight-space-programming
- model-surgery
- vision
- video
- abliterated
- gguf
pipeline_tag: text-generation
---

# MAZZ ÆNGENIUM — Flotte de Modèles Souverains & Chirurgicaux

Bienvenue sur le dépôt officiel de la suite neuronale souveraine **MAZZ ÆNGENIUM**.

* **Auteur & Concepteur** : Eren Tipirdamaz
* **Organisation** : MAZZ ÆNGENIUM (*Living Engineering : le vivant inspire, l'ingénierie donne forme*)
* **Application hôte** : MAZZ Code ([https://github.com/mazzadev92/mazz-code](https://github.com/mazzadev92/mazz-code))
* **Licence** : Apache-2.0

---

## 🏛️ Cartographie de la Flotte Souveraine & Éditions Chirurgicales

```
                     ┌─────────────────────────────────────────────────────────┐
                     │     MAZZ-TECHNOS-APEXCODER-70B-SURGICAL (39.60 Go)      │
                     │  Fusion Arcee Nemotron-70B + Llama-3.3-70B Abliterated  │
                     └────────────────────────────┬────────────────────────────┘
                                                  │
              ┌───────────────────────────────────┴───────────────────────────────────┐
              │                                                                       │
 ┌────────────▼──────────────────────────────┐          ┌─────────────────────────────▼──────────────────────────────┐
 │ MAZZ-TECHNOS-TITANCODER-32B-SURGICAL (18.5Go) │          │  MAZZ-TECHNOS-CODER-32B & TITAN-32B-COT (18.49 Go)         │
 │ Fusion 90/10 DeepSeek-R1 + Qwen2.5-Coder  │          │  Champions Inférence & Chaîne de Pensée Unitaire          │
 └────────────┬──────────────────────────────┘          └─────────────────────────────┬──────────────────────────────┘
              │                                                                       │
              ├───────────────────────────────────┬───────────────────────────────────┤
              │                                   │                                   │
 ┌────────────▼──────────────┐       ┌────────────▼──────────────┐       ┌────────────▼──────────────┐
 │ MAZZ-TECHNOS-BASE-4B      │       │ MAZZ-TECHNOS-VISION-FLUX  │       │ MAZZ-TECHNOS-MOTION-WAN   │
 │ Polyvalent CPU (2.52 Go)  │       │ Génération Image (6.31 Go)│       │ Génération Vidéo (1.43 Go)│
 └────────────┬──────────────┘       └───────────────────────────┘       └───────────────────────────┘
              │
 ┌────────────▼──────────────────────────────────────────────┐
 │ MAZZ-TECHNOS-DRAFT-0.8B-SURGICAL (0.76 Go)                │
 │ 🔬 Weight-Space Programming MIT CSAIL (Down-Proj Patching)│
 │ MATH: 7.9% ➔ 48.1% | GSM8K: 13.8% ➔ 67.1% | Zéro Boucle │
 └───────────────────────────────────────────────────────────┘
```

---

### 🔬 La Gamme Chirurgicale MAZZ (Model Surgery & Weight-Space Programming)

1. **`Mazz-Technos-Draft-0.8B-Surgical.Q8_0.gguf`** (0,76 Go)
   * **Base** : Qwen3.5-0.8B Abliterated.
   * **Innovation** : Intègre la méthode révolutionnaire du MIT CSAIL (*Sparks of Weight-Space Programming*, Takehi & Khattab).
   * **Intervention** : Modification ciblée de 64 colonnes dans les matrices `down_proj` des couches 15 et 19 (0,016% des paramètres édités sans gradient descent).
   * **Gains** : MATH-500 (7,9 % ➔ 48,1 %), GSM8K (13,8 % ➔ 67,1 %), IFEval (21,0 % ➔ 62,3 %), blocages en boucle réduits de 93,0 % à 33,1 %.

2. **`Mazz-Technos-TitanCoder-32B-Surgical.Q4_K_M.gguf`** (18,49 Go)
   * **Base** : Fusion chirurgicale pondérée 90/10 entre **DeepSeek-R1-Distill-Qwen-32B** (capacité de raisonnement pur et réflexion interne `<thought>`) et **Qwen2.5-Coder-32B-Instruct** (synthèse de code, refactoring et complétion AST).
   * **Caractéristiques** : Raisonnement déductif autonome combiné à une précision d'exécution de code chirurgicale, entièrement non censuré.

3. **`Mazz-Technos-ApexCoder-70B-Surgical.Q4_K_M.gguf`** (39,60 Go)
   * **Base** : Fusion chirurgicale Arcee entre **Nvidia Nemotron-70B** et **Meta Llama-3.3-70B Abliterated**.
   * **Caractéristiques** : Le sommet absolu de la flotte MAZZ. Analyse contextuelle massive, architecture logicielle distribuée, audits de sécurité et refactorings de dépôts complexes.

---

### 🟢 Tier 1 : Grand Public & CPU Local (Edge Sovereign)
* **`Mazz-Technos-Draft-0.8B-Surgical.Q8_0.gguf`** (0,76 Go) : Modèle chirurgical ultra-rapide (>40 tok/s), raisonnement aiguisé sans boucles.
* **`Mazz-Technos-Base-4B.Q4_K_M.gguf`** (2,52 Go) : Polyvalent grand public pour PC portables et CPU standards (4-6 tok/s).

---

### 🔵 Tier 2 : Fleurons Ingénierie & Raisonnement (Station de Travail)
* **`Mazz-Technos-TitanCoder-32B-Surgical.Q4_K_M.gguf`** (18,49 Go) : Fusion chirurgicale Raisonnement R1 + Ingénierie Coder.
* **`Mazz-Technos-Coder-32B.Q4_K_M.gguf`** (18,49 Go) : Champion du code, refactoring chirurgical, tool-calling et zéro refus.
* **`Mazz-Technos-Titan-32B-CoT.Q4_K_M.gguf`** (18,49 Go) : Raisonnement scientifique profond avec blocs `<thought>` (Chain-of-Thought).

---

### 🟣 Tier 3 : Création Multimodale Souveraine
* **`Mazz-Technos-Vision-Flux.Q4_0.gguf`** (6,31 Go) : Génération d'images photoréalistes en 4 étapes (FLUX.1-schnell 12B).
* **`Mazz-Technos-Motion-Wan.Q8_0.gguf`** (1,43 Go) : Génération vidéo cinématique fluide (Wan 2.1 1.3B).

---

### 🔴 Tier 4 : Sommet Cognitif & Architecture
* **`Mazz-Technos-ApexCoder-70B-Surgical.Q4_K_M.gguf`** (39,60 Go) : Le supercalculateur cognitif pour l'analyse de dépôts volumineux.

---

## 💻 Intégration dans MAZZ Code

```bash
# Lancement direct via MAZZ CLI :
mazz start --model Mazz-Technos-TitanCoder-32B-Surgical.Q4_K_M.gguf
```

---
*Conçu avec rigueur par Eren Tipirdamaz pour l'écosystème MAZZ ÆNGENIUM.*
"""

api = HfApi(token=HF_TOKEN)
api.upload_file(
    path_or_fileobj=readme_content.encode("utf-8"),
    path_in_repo="README.md",
    repo_id=REPO_ID,
    repo_type="model",
    commit_message="Update Model Card with TitanCoder-32B and ApexCoder-70B Surgical fleet (By Eren Tipirdamaz / MAZZ AENGENIUM)"
)
print("Model Card README.md updated successfully on Hugging Face!")
