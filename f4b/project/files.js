export default {
"catalogue/slice.json": {
  "kind": "catalogue-slice",
  "formatVersion": 1,
  "schema_version": 3,
  "catalogue_rev": 30,
  "gates": {
    "uses-card-hand": {
      "any": [
        {
          "knob": "ability-presentation.shortcut",
          "eq": "all-cards"
        },
        {
          "all": [
            {
              "knob": "ability-presentation.shortcut",
              "eq": "custom"
            },
            {
              "any": [
                {
                  "knob": "ability-presentation.basic_style",
                  "eq": "card-hand"
                },
                {
                  "knob": "ability-presentation.spells_style",
                  "eq": "card-hand"
                },
                {
                  "knob": "ability-presentation.custom_groups",
                  "some": {
                    "field": "style",
                    "eq": "card-hand"
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    "uses-menu": {
      "any": [
        {
          "knob": "ability-presentation.shortcut",
          "eq": "all-menu"
        },
        {
          "all": [
            {
              "knob": "ability-presentation.shortcut",
              "eq": "custom"
            },
            {
              "any": [
                {
                  "knob": "ability-presentation.basic_style",
                  "eq": "unit-action-menu"
                },
                {
                  "knob": "ability-presentation.spells_style",
                  "eq": "unit-action-menu"
                },
                {
                  "knob": "ability-presentation.custom_groups",
                  "some": {
                    "field": "style",
                    "eq": "unit-action-menu"
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  },
  "behaviours": [
    {
      "id": "ability-presentation",
      "name": "Ability Presentation",
      "group": "Presentation",
      "summary": "How abilities are shown and picked, per ability group. Groups (Architecture v0.2 §3.4): `basic` (move, basic attack, wait) and `spells` (every ability a behaviour registers). Each group uses a unit action menu or a card hand; styles may be mixed in one project (CEO 2026-11-09). This is presentation only: abilities cost, target and resolve the same either way.",
      "scope": "grid-tactics",
      "starter_safe": true,
      "knobs": [
        {
          "id": "shortcut",
          "label": "How do players pick abilities?",
          "type": "picker",
          "default": "all-menu",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "all-menu",
              "label": "All menu",
              "renamed_from": [
                "unit-action-menu"
              ]
            },
            {
              "value": "all-cards",
              "label": "All cards",
              "renamed_from": [
                "card-hand"
              ]
            },
            {
              "value": "custom",
              "label": "Custom per group"
            }
          ],
          "proposed": [],
          "status": {
            "default": "CEO-ruling",
            "min": null,
            "max": null,
            "options": "CEO-ruling",
            "step": null
          },
          "rev": 6,
          "default_history": [
            {
              "rev": 4,
              "default": "all-menu"
            }
          ],
          "renamed_from": [
            "style"
          ],
          "depends_on": [],
          "required": true,
          "ask_in_wizard": true,
          "ruling": {
            "by": "CEO (relayed by Chief Of Staff)",
            "date": "2026-11-09",
            "note": "CEO ruling 2026-11-09, relayed by CoS: presentation styles may be mixed within one project (per ability group)"
          },
          "default_note": "Required wizard question. 'All menu' is a fallback for docs and tests only; it is never picked silently for a user. All menu / All cards set every group; Custom shows the per-group pickers."
        },
        {
          "id": "basic_style",
          "label": "Basic actions (move, basic attack, wait): how are they picked?",
          "type": "picker",
          "default": "unit-action-menu",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "unit-action-menu",
              "label": "Unit action menu"
            },
            {
              "value": "card-hand",
              "label": "Card hand"
            }
          ],
          "proposed": [],
          "status": {
            "default": "CEO-ruling",
            "min": null,
            "max": null,
            "options": "CEO-ruling",
            "step": null
          },
          "rev": 6,
          "default_history": [
            {
              "rev": 6,
              "default": "unit-action-menu"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "shortcut"
          ],
          "required": true,
          "ask_in_wizard": true,
          "ruling": {
            "by": "CEO (relayed by Chief Of Staff)",
            "date": "2026-11-09",
            "note": "CEO ruling 2026-11-09, relayed by CoS: presentation styles may be mixed within one project (per ability group)"
          },
          "active_when": {
            "knob": "shortcut",
            "eq": "custom"
          },
          "default_note": "Required only while shortcut = Custom (inactive answers are never asked or validated)."
        },
        {
          "id": "spells_style",
          "label": "Spells and abilities: how are they picked?",
          "type": "picker",
          "default": "unit-action-menu",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "unit-action-menu",
              "label": "Unit action menu"
            },
            {
              "value": "card-hand",
              "label": "Card hand"
            }
          ],
          "proposed": [],
          "status": {
            "default": "CEO-ruling",
            "min": null,
            "max": null,
            "options": "CEO-ruling",
            "step": null
          },
          "rev": 6,
          "default_history": [
            {
              "rev": 6,
              "default": "unit-action-menu"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "shortcut"
          ],
          "required": true,
          "ask_in_wizard": true,
          "ruling": {
            "by": "CEO (relayed by Chief Of Staff)",
            "date": "2026-11-09",
            "note": "CEO ruling 2026-11-09, relayed by CoS: presentation styles may be mixed within one project (per ability group)"
          },
          "active_when": {
            "knob": "shortcut",
            "eq": "custom"
          },
          "default_note": "Required only while shortcut = Custom (inactive answers are never asked or validated)."
        },
        {
          "id": "custom_groups",
          "label": "Extra ability groups",
          "type": "list",
          "default": [],
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 7,
          "default_history": [
            {
              "rev": 7,
              "default": []
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "item": {
            "style": {
              "type": "picker",
              "options": [
                {
                  "value": "unit-action-menu",
                  "label": "Unit action menu"
                },
                {
                  "value": "card-hand",
                  "label": "Card hand"
                }
              ],
              "default": "unit-action-menu"
            }
          },
          "reserved_ids": [
            "basic",
            "spells"
          ]
        },
        {
          "id": "hand_placement",
          "label": "Where does the hand show?",
          "type": "picker",
          "default": "hand-docked",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "hand-docked",
              "label": "Always visible"
            },
            {
              "value": "hand-in-menu",
              "label": "Cards entry in the unit menu"
            }
          ],
          "proposed": [
            "default",
            "options"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": "PROPOSED",
            "step": null
          },
          "rev": 6,
          "default_history": [
            {
              "rev": 6,
              "default": "hand-docked"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "ability-presentation.shortcut",
            "ability-presentation.basic_style",
            "ability-presentation.spells_style",
            "ability-presentation.custom_groups"
          ],
          "proposed_options": [
            "hand-in-menu"
          ],
          "active_when": {
            "gate": "uses-card-hand"
          }
        },
        {
          "id": "team_colours",
          "label": "Team colours (code-drawn tokens)",
          "type": "list",
          "default": [
            {
              "id": "player",
              "label": "Player side",
              "colour": "#badcff"
            },
            {
              "id": "rival",
              "label": "Rival side",
              "colour": "#c44a3a"
            },
            {
              "id": "neutral",
              "label": "Neutral side",
              "colour": "#8a8f98"
            }
          ],
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 13,
          "default_history": [
            {
              "rev": 8,
              "default": [
                {
                  "id": "player",
                  "label": "Player side",
                  "colour": "#badcff"
                },
                {
                  "id": "rival",
                  "label": "Rival side",
                  "colour": "#c44a3a"
                }
              ]
            },
            {
              "rev": 13,
              "default": [
                {
                  "id": "player",
                  "label": "Player side",
                  "colour": "#badcff"
                },
                {
                  "id": "rival",
                  "label": "Rival side",
                  "colour": "#c44a3a"
                },
                {
                  "id": "neutral",
                  "label": "Neutral side",
                  "colour": "#8a8f98"
                }
              ]
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "One colour per side id. player = the loadout, rival = enemy pools, neutral = neutrals, unless a stage reassigns them (stage.sides). A user entry whose id no stage uses is kept and gets the warning sideUnassigned, never an error.",
          "keyed_by": "side",
          "item_rulings": {
            "neutral": {
              "by": "Engine Architect",
              "date": "2026-11-09",
              "note": "side id 'neutral' is reserved; team_colours items are keyed by side id (project-format r13 section 6.5 stage.sides)"
            }
          },
          "item": {
            "colour": {
              "type": "colour",
              "default": "#badcff"
            }
          },
          "reserved_ids": [
            "player",
            "rival",
            "neutral"
          ],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "freedom principle: project default, army override"
          }
        }
      ],
      "presets": [
        {
          "id": "btf-card-hand",
          "label": "Before The Fall (menu for basics, cards for spells)",
          "deck": "Before The Fall",
          "cards": "all",
          "overrides": {
            "shortcut": "custom",
            "basic_style": "unit-action-menu",
            "spells_style": "card-hand",
            "hand_placement": "hand-docked"
          },
          "status": "src",
          "source": "/workspace/tileengine/docs/ARCHITECTURE-v0.md §3.4 / §11 C11: BTF basic -> action-menu, spells -> card-hand, hand always on screen; /workspace/g-tile-engine/src/chess/game/towerChessHand.ts (spells are dealt as cards)"
        }
      ],
      "renamed_from": [],
      "retired_knobs": [],
      "menu_order": [
        {
          "question": "How do players pick abilities?",
          "knob_ids": [
            "shortcut"
          ]
        },
        {
          "question": "Custom: how is each ability group picked?",
          "knob_ids": [
            "basic_style",
            "spells_style"
          ]
        },
        {
          "question": "Any extra ability groups, and how is each picked?",
          "knob_ids": [
            "custom_groups"
          ]
        },
        {
          "question": "Card hand: where does the hand show?",
          "knob_ids": [
            "hand_placement"
          ]
        },
        {
          "question": "Team colours for code-drawn tokens",
          "knob_ids": [
            "team_colours"
          ]
        }
      ],
      "banned_combos": [],
      "bans_note": "None known: the rev-13 coverage audit found no invalid knob combination in src or the docs (not an exhaustive proof).",
      "composable_as": []
    },
    {
      "id": "basic-attack",
      "name": "Basic Attack (reach and damage)",
      "group": "Attacks & Shots",
      "summary": "A piece's free-of-mana attack. By default it hits the tiles that piece could step to, for the piece's attack value. Some classes have their own reach (Cleric reaches farther east-west, Acolytes step diagonally but hit only straight).",
      "scope": "grid-tactics",
      "starter_safe": true,
      "knobs": [
        {
          "id": "reach_mode",
          "label": "Reach",
          "type": "picker",
          "default": "same-as-step",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "same-as-step",
              "label": "Same tiles it can step to"
            },
            {
              "value": "custom-cross",
              "label": "Custom reach (set north-south and east-west)"
            },
            {
              "value": "orth-only-1",
              "label": "One tile straight only"
            }
          ],
          "proposed": [
            "default",
            "options"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": "PROPOSED",
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": "same-as-step"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "targeting",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "custom_ns",
          "label": "Custom reach north-south",
          "type": "slider",
          "default": 2,
          "min": 1,
          "max": 3,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "ai-match",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 2
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "reach_mode"
          ],
          "ability_field": "targeting",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          },
          "active_when": {
            "knob": "reach_mode",
            "eq": "custom-cross"
          }
        },
        {
          "id": "custom_ew",
          "label": "Custom reach east-west",
          "type": "slider",
          "default": 3,
          "min": 1,
          "max": 3,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "ai-match",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 3
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "reach_mode"
          ],
          "ability_field": "targeting",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          },
          "active_when": {
            "knob": "reach_mode",
            "eq": "custom-cross"
          }
        },
        {
          "id": "damage",
          "label": "Damage = unit attack",
          "type": "slider",
          "default": 1,
          "min": 0,
          "max": 16,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "ai-match",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 1
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "Damage is '= unit attack': an alias of unit-roster.unit_atk, not a separate value (EA S1 Q5 / DSK D18 update). The engine reads the unit's attack (unit_atk). The catalogue default stays 1, the same as unit_atk. A stored answer off that default is not applied; the loader warns layerNotApplied.",
          "alias_of": "unit-roster.unit_atk",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "blocked_by_bodies",
          "label": "Bodies block a ranged basic",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "enemy_basic_crosses_barrier",
          "label": "Enemy basic crossing a barrier hits the barrier instead",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "ability_group",
          "label": "Ability group",
          "type": "ref",
          "default": "basic",
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 7,
          "default_history": [
            {
              "rev": 7,
              "default": "basic"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "ability-presentation.custom_groups"
          ],
          "ability_field": "group",
          "ref": {
            "list": "ability-presentation.custom_groups",
            "builtin": [
              "basic",
              "spells"
            ]
          }
        },
        {
          "id": "effect",
          "label": "Effect",
          "type": "ref",
          "default": "none",
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 8,
          "default_history": [
            {
              "rev": 7,
              "default": "none"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "effect",
          "ref": {
            "docs": "effect",
            "builtin": [
              "none",
              "btf-purple-drop",
              "btf-holy-blade",
              "btf-cut",
              "btf-wrath-cone",
              "btf-heaven-sword",
              "btf-chain-hook",
              "btf-feather",
              "btf-spike",
              "btf-spin-fly-together",
              "btf-spin-split"
            ]
          }
        }
      ],
      "presets": [],
      "renamed_from": [],
      "retired_knobs": [],
      "menu_order": [
        {
          "question": "Does the attack reach the same tiles as the step?",
          "knob_ids": [
            "reach_mode"
          ]
        },
        {
          "question": "If not, set its reach",
          "knob_ids": [
            "custom_ns",
            "custom_ew"
          ]
        },
        {
          "question": "How much damage?",
          "knob_ids": [
            "damage"
          ]
        },
        {
          "question": "What can block it?",
          "knob_ids": [
            "blocked_by_bodies",
            "enemy_basic_crosses_barrier"
          ]
        },
        {
          "question": "Which ability group is it in?",
          "knob_ids": [
            "ability_group"
          ]
        },
        {
          "question": "Which effect does it play?",
          "knob_ids": [
            "effect"
          ]
        }
      ],
      "banned_combos": [
        {
          "id": "basic-attack.reach-mode-eq-custom-cross",
          "when": {
            "knob": "reach_mode",
            "op": "eq",
            "value": "custom-cross"
          },
          "disable": {
            "knob": "reach_mode",
            "value": "custom-cross"
          },
          "reason": "Acolytes hit orthogonally only; a custom reach with diagonals breaks that.",
          "note": "applies only to Acolyte pieces; piece class is not a knob here"
        }
      ],
      "composable_as": [
        "primary"
      ],
      "target_pipes": [
        "unit"
      ],
      "numeric_inputs": [
        "damage"
      ],
      "goal": "attack"
    },
    {
      "id": "line-shot",
      "name": "Line Shot (stops on first hit)",
      "group": "Attacks & Shots",
      "summary": "A shot travels in a straight line up to a set range and hits the first body it meets. Can be limited to certain directions, can need a living caster class, and can double when the caster has the right neighbour.",
      "scope": "grid-tactics",
      "starter_safe": false,
      "knobs": [
        {
          "id": "directions",
          "label": "Directions",
          "type": "picker",
          "default": "orthogonal",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "orthogonal",
              "label": "Straight lines (N, E, S, W)"
            },
            {
              "value": "east-west",
              "label": "East or west only"
            },
            {
              "value": "diagonal",
              "label": "Diagonals only"
            }
          ],
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": "src",
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": "orthogonal"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "targeting"
        },
        {
          "id": "range",
          "label": "Range (tiles)",
          "type": "slider",
          "default": 3,
          "min": 1,
          "max": 4,
          "step": 1,
          "options": null,
          "proposed": [
            "min",
            "max"
          ],
          "status": {
            "default": "src",
            "min": "PROPOSED",
            "max": "PROPOSED",
            "options": null,
            "step": "src"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 3
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "targeting"
        },
        {
          "id": "damage",
          "label": "Damage",
          "type": "slider",
          "default": 2,
          "min": 1,
          "max": 3,
          "step": 1,
          "options": null,
          "proposed": [
            "min",
            "max"
          ],
          "status": {
            "default": "src",
            "min": "PROPOSED",
            "max": "PROPOSED",
            "options": null,
            "step": "src"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 2
            }
          ],
          "renamed_from": [],
          "depends_on": []
        },
        {
          "id": "stops_on_first",
          "label": "Stops on first body",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "barrier_blocks",
          "label": "Earth lines stop the shot",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 3,
          "default_history": [
            {
              "rev": 3,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "@barrier-line"
          ],
          "proposed_options": [
            false
          ],
          "depends_note": "earth lines are edges, not tiles (towerTerrain.ts EarthSeam); they live in Barrier Line"
        },
        {
          "id": "caster_class",
          "label": "Needs living class",
          "type": "picker",
          "default": "mage",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "warrior",
              "label": "Warrior"
            },
            {
              "value": "cleric",
              "label": "Cleric"
            },
            {
              "value": "mage",
              "label": "Mage"
            },
            {
              "value": "archer",
              "label": "Archer"
            }
          ],
          "proposed": [
            "default",
            "options"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": "PROPOSED",
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": "mage"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "pair_doubles",
          "label": "Doubles with a neighbour pair",
          "type": "toggle",
          "default": false,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": false
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "@adjacency-synergy"
          ],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          },
          "depends_note": "needs the Adjacency Synergy behaviour for the neighbour check"
        },
        {
          "id": "neutrals_legal",
          "label": "Can target neutral guardians",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": []
        },
        {
          "id": "hit_class",
          "label": "Counts as",
          "type": "picker",
          "default": "spell",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "spell",
              "label": "Spell hit"
            },
            {
              "value": "basic",
              "label": "Basic hit"
            }
          ],
          "proposed": [
            "default",
            "options"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": "PROPOSED",
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": "spell"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "mana_cost",
          "label": "Mana cost",
          "type": "slider",
          "default": 2,
          "min": 0,
          "max": 14,
          "step": 1,
          "options": null,
          "proposed": [],
          "status": {
            "default": "src",
            "min": "src",
            "max": "src",
            "options": null,
            "step": "src"
          },
          "rev": 13,
          "default_history": [
            {
              "rev": 13,
              "default": 2
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "cost"
        },
        {
          "id": "ability_group",
          "label": "Ability group",
          "type": "ref",
          "default": "spells",
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 7,
          "default_history": [
            {
              "rev": 7,
              "default": "spells"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "ability-presentation.custom_groups"
          ],
          "ability_field": "group",
          "ref": {
            "list": "ability-presentation.custom_groups",
            "builtin": [
              "basic",
              "spells"
            ]
          }
        },
        {
          "id": "effect",
          "label": "Effect",
          "type": "ref",
          "default": "none",
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 8,
          "default_history": [
            {
              "rev": 7,
              "default": "none"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "effect",
          "ref": {
            "docs": "effect",
            "builtin": [
              "none",
              "btf-purple-drop",
              "btf-holy-blade",
              "btf-cut",
              "btf-wrath-cone",
              "btf-heaven-sword",
              "btf-chain-hook",
              "btf-feather",
              "btf-spike",
              "btf-spin-fly-together",
              "btf-spin-split"
            ]
          }
        }
      ],
      "presets": [
        {
          "id": "btf-fireball",
          "label": "Fireball (BTF)",
          "deck": "Before The Fall",
          "cards": "Fireball",
          "overrides": {
            "barrier_blocks": true
          },
          "status": "src",
          "source": "/workspace/g-tile-engine/src/chess/game/towerTerrain.ts earthStops()"
        }
      ],
      "renamed_from": [],
      "retired_knobs": [],
      "menu_order": [
        {
          "question": "Which directions, and how far?",
          "knob_ids": [
            "directions",
            "range"
          ]
        },
        {
          "question": "How much damage, and what kind of hit?",
          "knob_ids": [
            "damage",
            "hit_class"
          ]
        },
        {
          "question": "Does it stop on the first body, and do earth lines stop it?",
          "knob_ids": [
            "stops_on_first",
            "barrier_blocks"
          ]
        },
        {
          "question": "Which class uses it?",
          "knob_ids": [
            "caster_class"
          ]
        },
        {
          "question": "Any neighbour bonus?",
          "knob_ids": [
            "pair_doubles"
          ]
        },
        {
          "question": "Can it hit neutral guardians?",
          "knob_ids": [
            "neutrals_legal"
          ]
        },
        {
          "question": "How much mana does it cost?",
          "knob_ids": [
            "mana_cost"
          ]
        },
        {
          "question": "Which ability group is it in?",
          "knob_ids": [
            "ability_group"
          ]
        },
        {
          "question": "Which effect does it play?",
          "knob_ids": [
            "effect"
          ]
        }
      ],
      "banned_combos": [],
      "bans_note": "None known: the rev-13 coverage audit found no invalid knob combination in src or the docs (not an exhaustive proof).",
      "composable_as": [
        "primary"
      ],
      "target_pipes": [
        "unit"
      ],
      "numeric_inputs": [
        "damage",
        "mana_cost"
      ],
      "goal": "attack"
    },
    {
      "id": "barrier-line",
      "name": "Barrier Line on a Tile Seam (earth) and Cage",
      "group": "Control (stun/trap/push/pull)",
      "summary": "A wall sits on the edge between two tiles, not on a tile. A seam blocks only the side it sits on. It blocks steps for both sides and soaks enemy shots that would cross it; your own shots pass. Variants grow one wall facing an enemy, scatter walls round enemies, or box an enemy in on three sides. It joins a project's closure only through a setup (the ordinary rule); a map's edges alone never pull it in, and without it authored walls are indestructible.",
      "scope": "grid-tactics",
      "starter_safe": false,
      "knobs": [
        {
          "id": "placement",
          "label": "Placed",
          "type": "picker",
          "default": "facing-edge",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "facing-edge",
              "label": "On the edge facing the enemy"
            },
            {
              "value": "random-enemy-seams",
              "label": "On random edges around enemies"
            },
            {
              "value": "cage",
              "label": "A three-sided cage"
            }
          ],
          "proposed": [
            "default",
            "options"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": "PROPOSED",
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": "facing-edge"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "targeting",
          "description": "Edges go through the TILE pipe as a cell plus an edge side (N/E/S/W) (Engine Architect 2026-11-09).",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "line_hp",
          "label": "Wall health",
          "type": "slider",
          "default": 1,
          "min": 1,
          "max": 2,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "max"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "ai-match",
            "max": "PROPOSED",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 1
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "blocks_steps",
          "label": "Blocks steps (both sides)",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "A seam blocks only the side it sits on.",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "soaks_enemy_shots",
          "label": "Soaks enemy shots crossing it",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "A seam blocks only the side it sits on.",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "own_shots_pass",
          "label": "Own shots pass",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "A seam blocks only the side it sits on.",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "max_lines",
          "label": "Lines per use",
          "type": "slider",
          "default": 3,
          "min": 1,
          "max": 3,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "card-list",
            "options": null,
            "step": "card-list"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 3
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "cage_distance",
          "label": "Cage target distance (exact)",
          "type": "slider",
          "default": 2,
          "min": 1,
          "max": 3,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min",
            "max"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "PROPOSED",
            "options": null,
            "step": "card-list"
          },
          "rev": 14,
          "default_history": [
            {
              "rev": 1,
              "default": 2
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "placement"
          ],
          "ruling_note": "CoS 2026-11-09 ruling 7: docs-only default accepted as a PROPOSED adjustable design value.",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "locked range widened, default stays the BTF value"
          },
          "default_note": "BTF uses 2. Range 1-3 is PROPOSED (CoS 2026-11-09, freedom principle): 1 = adjacent cage; 3 = half the 6-wide board. Other values are allowed; the editor warns (outsideBtf), never blocks."
        },
        {
          "id": "cage_turns",
          "label": "Cage lasts (your turns)",
          "type": "slider",
          "default": 2,
          "min": 1,
          "max": 3,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min",
            "max"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "PROPOSED",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 2
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "placement"
          ],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "mana_cost",
          "label": "Mana cost",
          "type": "slider",
          "default": 2,
          "min": 0,
          "max": 14,
          "step": 1,
          "options": null,
          "proposed": [],
          "status": {
            "default": "src",
            "min": "src",
            "max": "src",
            "options": null,
            "step": "src"
          },
          "rev": 13,
          "default_history": [
            {
              "rev": 13,
              "default": 2
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "cost"
        },
        {
          "id": "ability_group",
          "label": "Ability group",
          "type": "ref",
          "default": "spells",
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 7,
          "default_history": [
            {
              "rev": 7,
              "default": "spells"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "ability-presentation.custom_groups"
          ],
          "ability_field": "group",
          "ref": {
            "list": "ability-presentation.custom_groups",
            "builtin": [
              "basic",
              "spells"
            ]
          }
        },
        {
          "id": "effect",
          "label": "Effect",
          "type": "ref",
          "default": "none",
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 8,
          "default_history": [
            {
              "rev": 7,
              "default": "none"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ability_field": "effect",
          "ref": {
            "docs": "effect",
            "builtin": [
              "none",
              "btf-purple-drop",
              "btf-holy-blade",
              "btf-cut",
              "btf-wrath-cone",
              "btf-heaven-sword",
              "btf-chain-hook",
              "btf-feather",
              "btf-spike",
              "btf-spin-fly-together",
              "btf-spin-split"
            ]
          }
        }
      ],
      "presets": [],
      "renamed_from": [],
      "retired_knobs": [],
      "menu_order": [
        {
          "question": "How is the wall placed, and how many?",
          "knob_ids": [
            "placement",
            "max_lines"
          ]
        },
        {
          "question": "How tough is it?",
          "knob_ids": [
            "line_hp"
          ]
        },
        {
          "question": "What does it block?",
          "knob_ids": [
            "blocks_steps",
            "soaks_enemy_shots",
            "own_shots_pass"
          ]
        },
        {
          "question": "Cage options",
          "knob_ids": [
            "cage_distance",
            "cage_turns"
          ]
        },
        {
          "question": "How much mana does it cost?",
          "knob_ids": [
            "mana_cost"
          ]
        },
        {
          "question": "Which ability group is it in?",
          "knob_ids": [
            "ability_group"
          ]
        },
        {
          "question": "Which effect does it play?",
          "knob_ids": [
            "effect"
          ]
        }
      ],
      "banned_combos": [
        {
          "id": "barrier-line.placement-eq-cage",
          "when": {
            "knob": "placement",
            "op": "eq",
            "value": "cage"
          },
          "disable": {
            "knob": "cage_distance"
          },
          "reason": "The cage can't be aimed south (source text: N, E or W only).",
          "note": "direction rule, not a knob"
        }
      ],
      "rulings": [
        {
          "by": "CEO",
          "date": "2026-11-10",
          "note": "direct; seams block only their facing edge",
          "applies_to": [
            "placement",
            "blocks_steps",
            "soaks_enemy_shots",
            "own_shots_pass"
          ]
        }
      ],
      "composable_as": [
        "primary"
      ],
      "target_pipes": [
        "tile"
      ],
      "numeric_inputs": [
        "line_hp",
        "max_lines",
        "cage_distance",
        "cage_turns",
        "mana_cost"
      ],
      "invariants": [
        "A seam blocks only the side it sits on. A seam cuts only the one side neighbour across its edge; tiles on its other sides and corners are not blocked, so with a seam to a unit's left or right, attacks aimed from the north or south still hit (CEO 2026-11-10, direct; /workspace/g-tile-engine/src/chess/game/towerTerrain.ts seamBlocks() lines 1251-1263 (per edge: a seam cuts only the one side neighbour across it; corners return false))."
      ],
      "goal": "defend"
    },
    {
      "id": "adjacency-synergy",
      "name": "Adjacency Synergy (1 or 2 neighbours)",
      "group": "Adjacency",
      "summary": "'Beside' means one tile N, S, E or W, never diagonal. Abilities check who is beside whom: some need one neighbour of a named class (a gate), some scale per neighbour, some need two pieces beside each other, and some copy or spread to neighbours.",
      "scope": "grid-tactics",
      "starter_safe": false,
      "knobs": [
        {
          "id": "shape",
          "label": "What counts as beside",
          "type": "picker",
          "default": "nesw",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "nesw",
              "label": "N, E, S or W (never diagonal)"
            },
            {
              "value": "king-8",
              "label": "All 8 surrounding tiles"
            }
          ],
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": "src",
            "step": null
          },
          "rev": 5,
          "default_history": [
            {
              "rev": 1,
              "default": "nesw"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "proposed_options": [
            "king-8"
          ]
        },
        {
          "id": "mode",
          "label": "How it uses neighbours",
          "type": "picker",
          "default": "gate",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "gate",
              "label": "Needs a neighbour to work"
            },
            {
              "value": "per-neighbour",
              "label": "For each neighbour"
            },
            {
              "value": "two-beside-each-other",
              "label": "Two of your pieces side by side"
            },
            {
              "value": "copy-to-neighbours",
              "label": "Neighbours copy its stats"
            },
            {
              "value": "self-and-beside-area",
              "label": "Affects it and everyone beside it"
            },
            {
              "value": "hop-to-target-neighbours",
              "label": "Hops to the target's neighbours"
            }
          ],
          "proposed": [
            "default",
            "options"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": "PROPOSED",
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": "gate"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "min_neighbours",
          "label": "Neighbours needed",
          "type": "slider",
          "default": 1,
          "min": 1,
          "max": 2,
          "step": 1,
          "options": null,
          "proposed": [
            "max"
          ],
          "status": {
            "default": "src",
            "min": "src",
            "max": "PROPOSED",
            "options": null,
            "step": "src"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 1
            }
          ],
          "renamed_from": [],
          "depends_on": []
        },
        {
          "id": "class_filter",
          "label": "Neighbour must be",
          "type": "picker",
          "default": "any-ally",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "any-ally",
              "label": "Any ally"
            },
            {
              "value": "warrior",
              "label": "Warrior"
            },
            {
              "value": "cleric",
              "label": "Cleric"
            },
            {
              "value": "mage",
              "label": "Mage"
            },
            {
              "value": "archer",
              "label": "Archer"
            },
            {
              "value": "enemy",
              "label": "An enemy"
            }
          ],
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": "src",
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": "any-ally"
            }
          ],
          "renamed_from": [],
          "depends_on": []
        },
        {
          "id": "measured_from",
          "label": "Count around",
          "type": "picker",
          "default": "own-piece",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "own-piece",
              "label": "Around your piece"
            },
            {
              "value": "target-enemy",
              "label": "Around the target enemy"
            }
          ],
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": "src",
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": "own-piece"
            }
          ],
          "renamed_from": [],
          "depends_on": []
        },
        {
          "id": "per_neighbour",
          "label": "Bonus per neighbour",
          "type": "slider",
          "default": 1,
          "min": 1,
          "max": 2,
          "step": 1,
          "options": null,
          "proposed": [
            "max"
          ],
          "status": {
            "default": "src",
            "min": "src",
            "max": "PROPOSED",
            "options": null,
            "step": "src"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 1
            }
          ],
          "renamed_from": [],
          "depends_on": []
        },
        {
          "id": "counts_self",
          "label": "Piece counts itself",
          "type": "toggle",
          "default": false,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": false
            }
          ],
          "renamed_from": [],
          "depends_on": []
        }
      ],
      "presets": [],
      "renamed_from": [],
      "retired_knobs": [],
      "menu_order": [
        {
          "question": "What counts as beside?",
          "knob_ids": [
            "shape",
            "counts_self"
          ]
        },
        {
          "question": "How does the ability use neighbours?",
          "knob_ids": [
            "mode"
          ]
        },
        {
          "question": "Beside which class, and around whom?",
          "knob_ids": [
            "class_filter",
            "measured_from"
          ]
        },
        {
          "question": "How many neighbours, and how much each?",
          "knob_ids": [
            "min_neighbours",
            "per_neighbour"
          ]
        }
      ],
      "banned_combos": [
        {
          "id": "adjacency-synergy.counts-self-eq-true",
          "when": {
            "knob": "counts_self",
            "op": "eq",
            "value": true
          },
          "disable": {
            "knob": "counts_self",
            "value": true
          },
          "reason": "Every source rule excludes the piece itself."
        }
      ],
      "composable_as": [
        "scaler"
      ],
      "adjusts": [
        "damage",
        "base_damage",
        "amount",
        "bonus"
      ]
    },
    {
      "id": "unit-roster",
      "name": "Army Roster and Opening Formation",
      "group": "Objectives & Win",
      "summary": "Which pieces a side starts with, their health and attack, and where they stand on turn one (own back rank, or front rank).",
      "scope": "grid-tactics",
      "starter_safe": true,
      "knobs": [
        {
          "id": "board_cols",
          "label": "Board columns",
          "type": "slider",
          "default": 6,
          "min": 4,
          "max": 9,
          "step": 1,
          "options": null,
          "proposed": [
            "min",
            "max"
          ],
          "status": {
            "default": "src",
            "min": "PROPOSED",
            "max": "PROPOSED",
            "options": null,
            "step": "src"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 6
            }
          ],
          "renamed_from": [],
          "depends_on": []
        },
        {
          "id": "board_rows",
          "label": "Board rows",
          "type": "slider",
          "default": 9,
          "min": 6,
          "max": 12,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min",
            "max"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "PROPOSED",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 9
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "piece_count",
          "label": "Pieces per side",
          "type": "slider",
          "default": 6,
          "min": 1,
          "max": 12,
          "step": 1,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "ai-match",
            "max": "ai-match",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 6
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "board_cols"
          ],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "unit_hp",
          "label": "Health",
          "type": "slider",
          "default": 9,
          "min": 1,
          "max": 21,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "ai-match",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 9
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "Set per unit: the roster value is the default for every unit, and a unit can override it in that unit's own stats. L5 difficulty marker l5:'hp' (runtime difficulty.hp; B1 / P1-2).",
          "per_unit": true,
          "l5": "hp",
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "unit_atk",
          "label": "Attack",
          "type": "slider",
          "default": 1,
          "min": 0,
          "max": 2,
          "step": 1,
          "options": null,
          "proposed": [
            "default",
            "min",
            "max"
          ],
          "status": {
            "default": "PROPOSED",
            "min": "PROPOSED",
            "max": "PROPOSED",
            "options": null,
            "step": "ai-match"
          },
          "rev": 1,
          "default_history": [
            {
              "rev": 1,
              "default": 1
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "Set per unit: the roster value is the default for every unit, and a unit can override it in that unit's own stats.",
          "per_unit": true,
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "Ruling 7: docs-only default accepted as a PROPOSED adjustable design value (source doc kept)."
          }
        },
        {
          "id": "opening_row",
          "label": "Opening row",
          "type": "picker",
          "default": "back",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "back",
              "label": "Six on the far rank"
            },
            {
              "value": "second",
              "label": "Six on the second rank"
            },
            {
              "value": "front",
              "label": "Five on the front rank (deck shape)",
              "reads": {
                "from": "deck",
                "ref": "deck.openingFront",
                "deck_from": "hand-and-draw.deck",
                "type": "UnitId[]",
                "length": 5,
                "order": "west-to-east",
                "optional": true,
                "malformed": "not an array, or not exactly 5 entries",
                "if_missing": {
                  "use": "back",
                  "warning": "openingShapeMissing",
                  "once_per": "deck",
                  "warning_source": "/workspace/tileengine/data/project-format.md §6.8 (openingFront row line 1126; rules lines 1135-1144; warning table line 1539); /workspace/tileengine/data/setup-format.md §12.4i (lines 2211-2216) and §12.5 L44 (line 2223)"
                },
                "bad_id": {
                  "warning": "unknownRef",
                  "slot": "empty",
                  "note": "the other four are placed"
                },
                "type_source": "/workspace/tileengine/data/core-types.ts CoreDeck (line 194, MAY-MOVE): openingFront?: ReadonlyArray<UnitId> (line 203); UnitId = string (line 39)"
              }
            }
          ],
          "proposed": [],
          "status": {
            "default": "CEO-ruling",
            "min": null,
            "max": null,
            "options": "CEO-ruling",
            "step": null
          },
          "rev": 16,
          "default_history": [
            {
              "rev": 1,
              "default": "back"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "front reads the deck field openingFront (exactly five unit ids, west to east) of the bot side's deck (its effective hand-and-draw.deck). No deck, no openingFront, or a malformed one (not an array, or not exactly 5 entries) opens back with the warning openingShapeMissing, once per deck (once in total with no deck). An id that isn't a unit is unknownRef and that slot stays empty; the other four are placed. back and second ignore openingFront. Source: DSK project-format r14 §6.8, setup-format §12.4i/§12.5 (L44); type UnitId[] in core-types.ts CoreDeck (MAY-MOVE). DSK docs pinned to catalogue rev 17 / 544 knobs.",
          "ruling_note": "rev 17: field and warning named by DSK (project-format r14 §6.8; setup-format §12.5 L44), replacing PENDING-DSK-NAME and the PROPOSED name frontShapeMissing.",
          "ruling": {
            "by": "CEO",
            "date": "2026-11-09",
            "note": "relayed via CoS/DSK L44; user's choice"
          }
        },
        {
          "id": "clip_cues",
          "label": "Hit flash and attack lunge for units without clips",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 8,
          "default_history": [
            {
              "rev": 8,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "proposed_options": [
            false
          ]
        },
        {
          "id": "team_colour",
          "label": "Team colour",
          "type": "colour",
          "default": null,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 9,
          "default_history": [
            {
              "rev": 8,
              "default": "#badcff"
            },
            {
              "rev": 9,
              "default": null
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "ability-presentation.team_colours"
          ],
          "nullable": true,
          "ruling": {
            "by": "DSK",
            "date": "2026-11-09",
            "note": "L30: nullable, default null = palette; one source of truth (CoS ruling 'project default, army override' unchanged in substance)"
          }
        }
      ],
      "presets": [
        {
          "id": "btf-warrior",
          "label": "Warrior (BTF)",
          "deck": "Before The Fall",
          "cards": "-",
          "overrides": {
            "unit_hp": 9,
            "unit_atk": 1
          },
          "status": "src",
          "source": "/workspace/g-tile-engine/src/chess/game/towerChess.ts:92 WARRIOR_HP = 9, stampTowerArmy :931-933 hp/ad; towerStrike.ts:33 WARRIOR_DMG = 1, statueStrike :214"
        },
        {
          "id": "btf-archer",
          "label": "Archer (BTF)",
          "deck": "Before The Fall",
          "cards": "-",
          "overrides": {
            "unit_hp": 6,
            "unit_atk": 2
          },
          "status": "src",
          "source": "/workspace/g-tile-engine/src/chess/game/towerChess.ts:92 BACK_HP = 6, stampTowerArmy :934-937 isArcher hp/ad; towerStrike.ts:34 RANGER_DMG = 2, statueStrike :218"
        },
        {
          "id": "btf-mage",
          "label": "Mage (BTF)",
          "deck": "Before The Fall",
          "cards": "-",
          "overrides": {
            "unit_hp": 6,
            "unit_atk": 2
          },
          "status": "src",
          "source": "/workspace/g-tile-engine/src/chess/game/towerChess.ts:92 BACK_HP = 6, stampTowerArmy :934-937 isMage hp/ad; towerStrike.ts:35 BACK_DMG = 2, statueStrike :219"
        },
        {
          "id": "btf-cleric",
          "label": "Cleric (BTF)",
          "deck": "Before The Fall",
          "cards": "-",
          "overrides": {
            "unit_hp": 5,
            "unit_atk": 1
          },
          "status": "src",
          "source": "/workspace/g-tile-engine/src/chess/game/towerChess.ts:92 CLERIC_HP = 5, stampTowerArmy :927-929 hp/ad; towerStrike.ts statueStrike :217 return 1 (cleric is not in the :33-35 damage constants)"
        }
      ],
      "renamed_from": [],
      "retired_knobs": [
        {
          "id": "team_colour_override",
          "since_rev": 9,
          "reason": "Folded into the nullable team_colour (null = palette) (setup-format r8 §12.7 Q5, L30).",
          "fold": {
            "into": "team_colour",
            "when_false": "reset"
          }
        },
        {
          "id": "one_unit_per_tile",
          "since_rev": 15,
          "reason": "Cell density lives in the project setting settings.occupancy (project-format r14 §3.1; Engine Architect 2026-11-09).",
          "convert": {
            "to_setting": "settings.occupancy",
            "map": {
              "true": "strict1",
              "false": "softStack"
            },
            "scope": "project-level unit-roster setup only; stage values kept inactive with occupancyStageValueIgnored",
            "old_answer": "kept-inactive"
          }
        }
      ],
      "menu_order": [
        {
          "question": "Board size?",
          "knob_ids": [
            "board_cols",
            "board_rows"
          ]
        },
        {
          "question": "How many pieces?",
          "knob_ids": [
            "piece_count"
          ]
        },
        {
          "question": "Health and attack?",
          "knob_ids": [
            "unit_hp",
            "unit_atk"
          ]
        },
        {
          "question": "Where do they start?",
          "knob_ids": [
            "opening_row"
          ]
        },
        {
          "question": "Flash and lunge units that have no hit or attack clips?",
          "knob_ids": [
            "clip_cues"
          ]
        },
        {
          "question": "Team colour for this army (blank = project palette)",
          "knob_ids": [
            "team_colour"
          ]
        }
      ],
      "banned_combos": [
        {
          "id": "unit-roster.piece-count-gt-board-cols",
          "when": {
            "knob": "piece_count",
            "op": "gt",
            "value": "$board_cols"
          },
          "disable": {
            "knob": "piece_count"
          },
          "reason": "Pieces can't fit on one opening row.",
          "note": "value refers to another knob ($board_cols)"
        }
      ],
      "composable_as": [],
      "resolved_conflicts": [
        {
          "text": "Bot opening: BA 'five front A,M,C,C,W' and Terrain 'five front W,W,W,M,M' vs match-levels 'opens six on far rank'.",
          "ruling": {
            "by": "CEO",
            "date": "2026-11-09",
            "note": "relayed via CoS/DSK L44; user's choice: unit-roster.opening_row back (default) | second | front (per-deck five-piece shape)"
          }
        }
      ]
    },
    {
      "id": "talk",
      "name": "Talk",
      "group": "UI & Feedback",
      "summary": "A short spoken line on a stage neutral, with an optional effect when the line plays. Attached via stage.neutrals[].setupIds (project-format §6.5). Phase 1 interact. Not an ability owner: no ability_group; composable_as is empty. The npc-role IDEA (idle / wander / quest-giver / seller) stays an idea and may share a later placement's setupIds.",
      "scope": "grid-tactics",
      "starter_safe": true,
      "knobs": [
        {
          "id": "line",
          "label": "What they say",
          "type": "text",
          "default": "Hello, traveller.",
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [],
          "status": {
            "default": "CONFIRMED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 28,
          "default_history": [
            {
              "rev": 28,
              "default": "Hello, traveller."
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "The line this person says when talked to. max_len 140 is a Unicode code-point count. Missing or empty line shows nothing (D2). Status CONFIRMED: DSK D5 decided the exact default 'Hello, traveller.' (sha256 cf0c9d3b). There is no DSK-ruling status value; CONFIRMED is the status used elsewhere for DSK-accepted decided values (effect.parts). Used on stage.neutrals[].setupIds (project-format §6.5). Related IDEA: npc-role (idle / wander / quest-giver / seller) stays an idea; talk is the Phase 1 placement greet line. A later placement may carry both in setupIds. Rev 29: setup-format r30 (sha256 96929177) — text max_len is a Unicode code-point count (`TextKnobExtras` in §9; r30 length unit). `strayValue` is a §2.5 warning (source \"default\" with a stored value), not a §2.9 rule (§2.9 is list and ref knobs; r30 also counts list labels in code points). project-format r40 (sha256 f4427708) — stage.neutrals[].setupIds is DECIDED (§6.5).",
          "max_len": 140,
          "ruling": {
            "by": "DSK",
            "date": "2026-11-17",
            "note": "2026-11-17-phase1.md D2/D5 (sha256 cf0c9d3b): talk is a setup answer on stage.neutrals[].setupIds (project-format §6.5); line max_len 140 Unicode code points, default \"Hello, traveller.\"; fx.talk maps to talk.effect (default none = house default). There is no DSK-ruling status value; line/default uses CONFIRMED, the status used for DSK-accepted decided values (e.g. effect.parts)."
          }
        },
        {
          "id": "effect",
          "label": "Effect",
          "type": "ref",
          "default": "none",
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 28,
          "default_history": [
            {
              "rev": 28,
              "default": "none"
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "Which effect plays when this person is talked to (D5 fx.talk). Default 'none' is the house default (the game's own drawing). PROPOSED, like the other presentation effect knobs.",
          "ref": {
            "docs": "effect",
            "builtin": [
              "none",
              "btf-purple-drop",
              "btf-holy-blade",
              "btf-cut",
              "btf-wrath-cone",
              "btf-heaven-sword",
              "btf-chain-hook",
              "btf-feather",
              "btf-spike",
              "btf-spin-fly-together",
              "btf-spin-split"
            ]
          },
          "ruling": {
            "by": "DSK",
            "date": "2026-11-17",
            "note": "2026-11-17-phase1.md D2/D5 (sha256 cf0c9d3b): talk is a setup answer on stage.neutrals[].setupIds (project-format §6.5); line max_len 140 Unicode code points, default \"Hello, traveller.\"; fx.talk maps to talk.effect (default none = house default). There is no DSK-ruling status value; line/default uses CONFIRMED, the status used for DSK-accepted decided values (e.g. effect.parts)."
          }
        }
      ],
      "presets": [],
      "renamed_from": [],
      "retired_knobs": [],
      "menu_order": [
        {
          "question": "What does this person say?",
          "knob_ids": [
            "line"
          ]
        },
        {
          "question": "Which effect does it play?",
          "knob_ids": [
            "effect"
          ]
        }
      ],
      "banned_combos": [],
      "bans_note": "None: no knob combination is banned.",
      "composable_as": []
    },
    {
      "id": "terrain",
      "name": "Terrain (what each tile id means)",
      "group": "Map & Terrain",
      "summary": "The single home for tile meanings: for each logic tile id, whether units can stand, land or spawn there, whether landing kills, whether a push can enter, and whether it slows or trips. Edge walls (earth lines) are not tiles in the code: they sit on a tile's n/e/s/w edge and live in Barrier Line. Walls on tile edges (the map's logic.edges) always block movement and adjacency across that edge: that is core grid behaviour with no knob. The two wall knobs only decide whether walls also block line of sight and shots.",
      "scope": "grid-tactics",
      "starter_safe": true,
      "knobs": [
        {
          "id": "tile_types",
          "label": "Tile types",
          "type": "list",
          "default": [
            {
              "id": "floor",
              "label": "Floor",
              "open": true,
              "kills_on_landing": false,
              "push_can_enter": true,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "fallen",
              "label": "Fallen tile (abyss)",
              "open": false,
              "kills_on_landing": true,
              "push_can_enter": true,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "flask",
              "label": "Flask tile",
              "open": false,
              "kills_on_landing": false,
              "push_can_enter": false,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "rising",
              "label": "Rising tile (a unit is coming back here)",
              "open": false,
              "kills_on_landing": false,
              "push_can_enter": false,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "tide",
              "label": "Tide mark",
              "open": false,
              "kills_on_landing": false,
              "push_can_enter": false,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "warp-mark",
              "label": "Warp mark",
              "open": false,
              "kills_on_landing": false,
              "push_can_enter": false,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "sword-mark",
              "label": "Sword fade-in tile",
              "open": false,
              "kills_on_landing": false,
              "push_can_enter": false,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "boss-cover",
              "label": "Portal boss tile",
              "open": false,
              "kills_on_landing": false,
              "push_can_enter": false,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "vines",
              "label": "Vines",
              "open": true,
              "kills_on_landing": false,
              "push_can_enter": true,
              "slows_move": true,
              "trips": false,
              "buildable": false
            },
            {
              "id": "trap",
              "label": "Trap",
              "open": true,
              "kills_on_landing": false,
              "push_can_enter": true,
              "slows_move": false,
              "trips": true,
              "buildable": false
            },
            {
              "id": "water",
              "label": "Water",
              "open": false,
              "kills_on_landing": false,
              "push_can_enter": false,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "lava",
              "label": "Lava",
              "open": true,
              "kills_on_landing": true,
              "push_can_enter": true,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "wall-block",
              "label": "Wall block",
              "open": false,
              "kills_on_landing": false,
              "push_can_enter": false,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "path",
              "label": "Path",
              "open": true,
              "kills_on_landing": false,
              "push_can_enter": true,
              "slows_move": false,
              "trips": false,
              "buildable": false
            },
            {
              "id": "dirt",
              "label": "Dirt",
              "open": true,
              "kills_on_landing": false,
              "push_can_enter": true,
              "slows_move": false,
              "trips": false,
              "buildable": false
            }
          ],
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 23,
          "default_history": [
            {
              "rev": 7,
              "default": [
                {
                  "id": "floor",
                  "label": "Floor",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "fallen",
                  "label": "Fallen tile (abyss)",
                  "open": false,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "flask",
                  "label": "Flask tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "rising",
                  "label": "Rising tile (a unit is coming back here)",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "tide",
                  "label": "Tide mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "warp-mark",
                  "label": "Warp mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "sword-mark",
                  "label": "Sword fade-in tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "boss-cover",
                  "label": "Portal boss tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "vines",
                  "label": "Vines",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": true,
                  "trips": false
                },
                {
                  "id": "trap",
                  "label": "Trap",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": true
                }
              ]
            },
            {
              "rev": 9,
              "default": [
                {
                  "id": "floor",
                  "label": "Floor",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "fallen",
                  "label": "Fallen tile (abyss)",
                  "open": false,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "flask",
                  "label": "Flask tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "rising",
                  "label": "Rising tile (a unit is coming back here)",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "tide",
                  "label": "Tide mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "warp-mark",
                  "label": "Warp mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "sword-mark",
                  "label": "Sword fade-in tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "boss-cover",
                  "label": "Portal boss tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "vines",
                  "label": "Vines",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": true,
                  "trips": false
                },
                {
                  "id": "trap",
                  "label": "Trap",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": true
                },
                {
                  "id": "water",
                  "label": "Water",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "lava",
                  "label": "Lava",
                  "open": true,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "wall-block",
                  "label": "Wall block",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                }
              ]
            },
            {
              "rev": 10,
              "default": [
                {
                  "id": "floor",
                  "label": "Floor",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "fallen",
                  "label": "Fallen tile (abyss)",
                  "open": false,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "flask",
                  "label": "Flask tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "rising",
                  "label": "Rising tile (a unit is coming back here)",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "tide",
                  "label": "Tide mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "warp-mark",
                  "label": "Warp mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "sword-mark",
                  "label": "Sword fade-in tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "boss-cover",
                  "label": "Portal boss tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "vines",
                  "label": "Vines",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": true,
                  "trips": false
                },
                {
                  "id": "trap",
                  "label": "Trap",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": true
                },
                {
                  "id": "water",
                  "label": "Water",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "lava",
                  "label": "Lava",
                  "open": true,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false
                },
                {
                  "id": "wall-block",
                  "label": "Wall block",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false
                }
              ]
            },
            {
              "rev": 15,
              "default": [
                {
                  "id": "floor",
                  "label": "Floor",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "fallen",
                  "label": "Fallen tile (abyss)",
                  "open": false,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "flask",
                  "label": "Flask tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "rising",
                  "label": "Rising tile (a unit is coming back here)",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "tide",
                  "label": "Tide mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "warp-mark",
                  "label": "Warp mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "sword-mark",
                  "label": "Sword fade-in tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "boss-cover",
                  "label": "Portal boss tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "vines",
                  "label": "Vines",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": true,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "trap",
                  "label": "Trap",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": true,
                  "buildable": false
                },
                {
                  "id": "water",
                  "label": "Water",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "lava",
                  "label": "Lava",
                  "open": true,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "wall-block",
                  "label": "Wall block",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                }
              ]
            },
            {
              "rev": 23,
              "default": [
                {
                  "id": "floor",
                  "label": "Floor",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "fallen",
                  "label": "Fallen tile (abyss)",
                  "open": false,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "flask",
                  "label": "Flask tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "rising",
                  "label": "Rising tile (a unit is coming back here)",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "tide",
                  "label": "Tide mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "warp-mark",
                  "label": "Warp mark",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "sword-mark",
                  "label": "Sword fade-in tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "boss-cover",
                  "label": "Portal boss tile",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "vines",
                  "label": "Vines",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": true,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "trap",
                  "label": "Trap",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": true,
                  "buildable": false
                },
                {
                  "id": "water",
                  "label": "Water",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "lava",
                  "label": "Lava",
                  "open": true,
                  "kills_on_landing": true,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "wall-block",
                  "label": "Wall block",
                  "open": false,
                  "kills_on_landing": false,
                  "push_can_enter": false,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "path",
                  "label": "Path",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                },
                {
                  "id": "dirt",
                  "label": "Dirt",
                  "open": true,
                  "kills_on_landing": false,
                  "push_can_enter": true,
                  "slows_move": false,
                  "trips": false,
                  "buildable": false
                }
              ]
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "Built-ins water, lava and wall-block are CONFIRMED engine defaults (Engine Architect 2026-11-09, L27) and the defaultTileType targets of the procedural recipes (project-format r13 section 6.2.2 / 6.4): water@2 and murk@1 give water, lava@2 gives lava, wall gives wall-block, ice@1 gives floor in v1 (slippery ice is a future tile type), the rest give floor. buildable (item field, rev 15, PROPOSED, modes: td; v1: false): whether a structure may be placed on the tile. False on every built-in, floor included: grid tactics has no building and BTF never places structures, so false keeps tactics unchanged; a TD project sets it on its own tile types (Engine Architect / Modes Designer MODES-v2 §3, DSK L41). An added item field, so stored lists are not flagged. Rev 23 (DSK L45): built-ins path and dirt (walkable land, like floor, not buildable); 15 reserved items. wall-block stays the only catalogue spelling; wall_block is a reader alias in the format only (setup-format §2.9.3 rule 7). Existing answers drift by §2.9.3 rules 4 and 6 (appended to the effective value, nothing written).",
          "item_rulings": {
            "water": {
              "by": "Engine Architect",
              "date": "2026-11-09",
              "note": "L27 confirmed: open false, kills_on_landing false, push_can_enter false, slows_move false, trips false"
            },
            "lava": {
              "by": "Engine Architect",
              "date": "2026-11-09",
              "note": "L27 confirmed: open true, kills_on_landing true, push_can_enter true, slows_move false, trips false"
            },
            "wall-block": {
              "by": "Engine Architect",
              "date": "2026-11-09",
              "note": "L27 confirmed: open false, kills_on_landing false, push_can_enter false, slows_move false, trips false"
            },
            "path": {
              "by": "Engine Architect",
              "date": "2026-11-12",
              "note": "L45: built-in walkable land path and dirt (EUX r65 Q-A1/Q-A4); same walkability as floor, not buildable"
            },
            "dirt": {
              "by": "Engine Architect",
              "date": "2026-11-12",
              "note": "L45: built-in walkable land path and dirt (EUX r65 Q-A1/Q-A4); same walkability as floor, not buildable"
            }
          },
          "item": {
            "open": {
              "type": "toggle",
              "default": true
            },
            "kills_on_landing": {
              "type": "toggle",
              "default": false
            },
            "push_can_enter": {
              "type": "toggle",
              "default": true
            },
            "slows_move": {
              "type": "toggle",
              "default": false
            },
            "trips": {
              "type": "toggle",
              "default": false
            },
            "buildable": {
              "type": "toggle",
              "default": false
            }
          },
          "reserved_ids": [
            "floor",
            "fallen",
            "flask",
            "rising",
            "tide",
            "warp-mark",
            "sword-mark",
            "boss-cover",
            "vines",
            "trap",
            "water",
            "lava",
            "wall-block",
            "path",
            "dirt"
          ]
        },
        {
          "id": "lethal_landing_scope",
          "label": "Deadly tiles kill on",
          "type": "picker",
          "default": "any",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "any",
              "label": "Any landing"
            },
            {
              "value": "forced_only",
              "label": "Only forced landings (push, pull)"
            }
          ],
          "proposed": [
            "default",
            "options"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": "PROPOSED",
            "step": null
          },
          "rev": 14,
          "default_history": [
            {
              "rev": 14,
              "default": "any"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "tile_types"
          ],
          "description": "Which landings on a kills_on_landing tile kill. UX: the move highlight marks lethal cells and asks to confirm; the AI avoids them unless the scope or rules make it worthwhile.",
          "ruling": {
            "by": "Engine Architect",
            "date": "2026-11-09",
            "note": "lethal landing scope: any (default) or forced_only; shipped as DSK L36"
          }
        },
        {
          "id": "wall_blocks_los",
          "label": "Walls block line of sight",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 8,
          "default_history": [
            {
              "rev": 8,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "proposed_options": [
            false
          ]
        },
        {
          "id": "wall_blocks_shots",
          "label": "Walls block shots",
          "type": "toggle",
          "default": true,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 8,
          "default_history": [
            {
              "rev": 8,
              "default": true
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "proposed_options": [
            false
          ]
        },
        {
          "id": "push_into_walls",
          "label": "Forced moves slam into walls",
          "type": "toggle",
          "default": false,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [
            "default"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 10,
          "default_history": [
            {
              "rev": 10,
              "default": false
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "description": "Slams into walls. On: a forced move that meets a wall-block or an edge wall stops on the last open cell and the core emits pushBlocked {unit, blocker: wall-block | edge | unit, cellsRemaining}; push-knockback's wall_slam_damage applies. Off: it still stops short, with no event.",
          "ruling_note": "Engine Architect 2026-11-09 supersedes the rev-10 'wall-block tiles only' reading: push_into_walls now covers edge walls too (for the event). No unit enters a closed tile either way (invariant).",
          "ruling": {
            "by": "DSK",
            "date": "2026-11-09",
            "note": "L34: wall-block blocks ordinary moves and all forced movement"
          }
        },
        {
          "id": "lanes_enabled",
          "label": "Board has lanes",
          "type": "toggle",
          "default": false,
          "min": null,
          "max": null,
          "step": null,
          "options": null,
          "proposed": [],
          "status": {
            "default": "CoS-default",
            "min": null,
            "max": null,
            "options": null,
            "step": null
          },
          "rev": 14,
          "default_history": [
            {
              "rev": 14,
              "default": false
            }
          ],
          "renamed_from": [],
          "depends_on": [],
          "ruling": {
            "by": "CoS",
            "date": "2026-11-09",
            "note": "lanes are an optional tile-region tag plus a rule hook, off by default"
          }
        },
        {
          "id": "lane_axis",
          "label": "Lanes run along",
          "type": "picker",
          "default": "row",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "row",
              "label": "Rows (left to right)"
            },
            {
              "value": "column",
              "label": "Columns (top to bottom)"
            }
          ],
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": "src",
            "step": null
          },
          "rev": 14,
          "default_history": [
            {
              "rev": 14,
              "default": "row"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "lanes_enabled"
          ],
          "active_when": {
            "knob": "lanes_enabled",
            "eq": true
          }
        },
        {
          "id": "lane_count",
          "label": "Number of lanes",
          "type": "slider",
          "default": 3,
          "min": 1,
          "max": 9,
          "step": 1,
          "options": null,
          "proposed": [
            "min"
          ],
          "status": {
            "default": "src",
            "min": "PROPOSED",
            "max": "ai-match",
            "options": null,
            "step": "ai-match"
          },
          "rev": 14,
          "default_history": [
            {
              "rev": 14,
              "default": 3
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "lanes_enabled"
          ],
          "active_when": {
            "knob": "lanes_enabled",
            "eq": true
          }
        },
        {
          "id": "lane_field_lanes",
          "label": "Lane fields can land on",
          "type": "picker",
          "default": "centre-only",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "centre-only",
              "label": "The middle lane only"
            },
            {
              "value": "any",
              "label": "Any lane"
            }
          ],
          "proposed": [],
          "status": {
            "default": "src",
            "min": null,
            "max": null,
            "options": "src",
            "step": null
          },
          "rev": 14,
          "default_history": [
            {
              "rev": 14,
              "default": "centre-only"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "lanes_enabled"
          ],
          "description": "With an even lane_count, 'centre-only' covers both centre lanes (n/2 and n/2+1) (Engine Architect, DSK L43).",
          "active_when": {
            "knob": "lanes_enabled",
            "eq": true
          }
        },
        {
          "id": "centre_lane",
          "label": "Centre lane (even lane counts)",
          "type": "picker",
          "default": "lower",
          "min": null,
          "max": null,
          "step": null,
          "options": [
            {
              "value": "lower",
              "label": "Lower (n/2)"
            },
            {
              "value": "upper",
              "label": "Upper (n/2 + 1)"
            }
          ],
          "proposed": [
            "default",
            "options"
          ],
          "status": {
            "default": "PROPOSED",
            "min": null,
            "max": null,
            "options": "PROPOSED",
            "step": null
          },
          "rev": 15,
          "default_history": [
            {
              "rev": 15,
              "default": "lower"
            }
          ],
          "renamed_from": [],
          "depends_on": [
            "lanes_enabled",
            "lane_count"
          ],
          "description": "Used where a behaviour needs one centre lane. lane_field_lanes 'centre-only' covers both centre lanes.",
          "ruling": {
            "by": "Engine Architect",
            "date": "2026-11-09",
            "note": "L43 even lane counts: a single-centre picker, default lower"
          },
          "active_when": {
            "knob": "lanes_enabled",
            "eq": true
          }
        }
      ],
      "presets": [],
      "events": [
        {
          "id": "landedOn",
          "when": "a move ends on a tile (normal, forced, warp/teleport, summon/placement); passing over never counts (EA 2026-11-09)"
        },
        {
          "id": "pushBlocked",
          "when": "push_into_walls on and a forced move meets a wall-block, an edge wall or a unit: {unit, blocker, cellsRemaining} (EA 2026-11-09)"
        },
        {
          "id": "enteredLane",
          "when": "lanes_enabled and a unit's move ends in another lane: {unit, lane} (rule hook, CoS 2026-11-09)"
        }
      ],
      "renamed_from": [],
      "retired_knobs": [],
      "menu_order": [
        {
          "question": "What does each tile type mean?",
          "knob_ids": [
            "tile_types",
            "lethal_landing_scope"
          ]
        },
        {
          "question": "Do walls block line of sight, shots and forced moves?",
          "knob_ids": [
            "wall_blocks_los",
            "wall_blocks_shots",
            "push_into_walls"
          ]
        },
        {
          "question": "Does the board have lanes?",
          "knob_ids": [
            "lanes_enabled"
          ]
        },
        {
          "question": "How are the lanes laid out?",
          "knob_ids": [
            "lane_axis",
            "lane_count",
            "lane_field_lanes",
            "centre_lane"
          ]
        }
      ],
      "banned_combos": [],
      "closure": "always",
      "bans_note": "None known: the rev-13 coverage audit found no invalid knob combination in src or the docs (not an exhaustive proof).",
      "composable_as": [],
      "invariants": [
        "No unit ever occupies a tile with open: false (Engine Architect 2026-11-09)."
      ]
    }
  ]
}
,
"maps/map_01JDAM00000000000000000001.json": {
  "kind": "map",
  "formatVersion": 5,
  "id": "map_01JDAM00000000000000000001",
  "rev": 1,
  "name": "Demo 6x9",
  "cols": 6,
  "rows": 9,
  "tile": null,
  "background": {
    "layers": []
  },
  "layers": [
    {
      "id": "ground",
      "tileset": "asset_1acb525986a436a3",
      "aboveUnits": false,
      "visible": true,
      "tiles": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        472,
        0,
        0,
        0,
        0,
        257,
        0,
        0,
        0,
        0,
        0,
        393,
        153,
        0,
        0,
        0,
        0,
        321,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        474,
        487,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "autotile": 8
    }
  ],
  "logic": {
    "terrain": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      1,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2,
      2,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ],
    "palette": {
      "0": "floor",
      "1": "water",
      "2": "wall-block"
    },
    "edges": []
  },
  "objects": [
    {
      "id": "oak-1",
      "assetId": "asset_07aac8f778572536",
      "at": {
        "c": 4,
        "r": 2
      },
      "footprint": {
        "w": 1,
        "h": 1
      }
    },
    {
      "id": "oak-2",
      "assetId": "asset_fdf4ea322976111f",
      "at": {
        "c": 5,
        "r": 5
      },
      "footprint": {
        "w": 1,
        "h": 1
      }
    },
    {
      "id": "house-1",
      "assetId": "asset_4e35d3f410735c07",
      "at": {
        "c": 3,
        "r": 6
      },
      "footprint": {
        "w": 2,
        "h": 1
      }
    }
  ],
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
,
"project.json": {
  "kind": "tile-project",
  "formatVersion": 6,
  "project": {
    "id": "project_01JDAP00000000000000000001",
    "rev": 1,
    "name": "Demo",
    "createdAt": "2026-11-18T00:00:00Z",
    "updatedAt": "2026-11-18T00:00:00Z",
    "copiedFrom": null,
    "catalogueRev": 30,
    "settings": {
      "wrapEdges": false,
      "budgets": {
        "units": {
          "warn": 40,
          "limit": 80
        },
        "activeAi": {
          "warn": 12,
          "limit": 24
        },
        "effects": {
          "warn": 8,
          "limit": 12
        },
        "stageTiles": {
          "warn": 16384,
          "limit": 65536
        }
      },
      "tileSize": 32
    },
    "difficulty": {
      "hp": 1,
      "damage": 1,
      "appliesTo": "enemies"
    },
    "stages": [
      "stage_01JDAS00000000000000000001"
    ],
    "rules": [
      "setup_01JDAT00000000000000000002",
      "setup_01JDAT00000000000000000003"
    ],
    "loadout": {
      "roster": [
        "unit_01JDAN00000000000000000001",
        "unit_01JDAN00000000000000000002",
        "unit_01JDAN00000000000000000003"
      ],
      "size": 3,
      "required": [
        "unit_01JDAN00000000000000000001"
      ]
    },
    "render": {
      "excludedStages": [],
      "targets": [
        "browser"
      ],
      "proceduralShip": "auto",
      "credits": true
    },
    "assets": {
      "asset_07aac8f778572536": {
        "name": "oak-400-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "oak-400-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 50,
          "h": 69
        },
        "anchor": {
          "x": 25,
          "y": 66,
          "units": "px"
        },
        "shadow": [
          [
            "e",
            11.88,
            -3.7800000000000002,
            17.82,
            8.64
          ]
        ]
      },
      "asset_176b2fee9de99983": {
        "name": "archer-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "archer-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 36,
          "h": 48
        },
        "grid": {
          "columns": 4,
          "rows": 5
        },
        "anchor": {
          "x": 18,
          "y": 46,
          "units": "px"
        },
        "shadow": [
          [
            "e",
            0,
            -0.3,
            7,
            2.4
          ]
        ],
        "clips": [
          {
            "name": "idle-down",
            "frames": [
              0
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-up",
            "frames": [
              1
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-right",
            "frames": [
              2
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-left",
            "frames": [
              3
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "walk-down",
            "frames": [
              4,
              5,
              6,
              7
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-up",
            "frames": [
              8,
              9,
              10,
              11
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-right",
            "frames": [
              12,
              13,
              14,
              15
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-left",
            "frames": [
              16,
              17,
              18,
              19
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          }
        ],
        "noMirror": true
      },
      "asset_1acb525986a436a3": {
        "name": "ground-32",
        "kind": "tileset",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "ground-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "tile": {
          "w": 32,
          "h": 32
        },
        "grid": {
          "columns": 16,
          "rows": 33
        },
        "tileProps": {
          "0": {
            "logic": "floor"
          },
          "1": {
            "logic": "floor"
          },
          "49": {
            "logic": "water",
            "anim": "pond-0"
          },
          "57": {
            "logic": "water",
            "anim": "pond-1"
          },
          "65": {
            "logic": "water",
            "anim": "pond-4"
          },
          "73": {
            "logic": "water",
            "anim": "pond-5"
          },
          "81": {
            "logic": "water",
            "anim": "pond-7"
          },
          "89": {
            "logic": "water",
            "anim": "pond-16"
          },
          "97": {
            "logic": "water",
            "anim": "pond-17"
          },
          "105": {
            "logic": "water",
            "anim": "pond-20"
          },
          "113": {
            "logic": "water",
            "anim": "pond-21"
          },
          "121": {
            "logic": "water",
            "anim": "pond-23"
          },
          "129": {
            "logic": "water",
            "anim": "pond-28"
          },
          "137": {
            "logic": "water",
            "anim": "pond-29"
          },
          "145": {
            "logic": "water",
            "anim": "pond-31"
          },
          "153": {
            "logic": "water",
            "anim": "pond-64"
          },
          "161": {
            "logic": "water",
            "anim": "pond-65"
          },
          "169": {
            "logic": "water",
            "anim": "pond-68"
          },
          "177": {
            "logic": "water",
            "anim": "pond-69"
          },
          "185": {
            "logic": "water",
            "anim": "pond-71"
          },
          "193": {
            "logic": "water",
            "anim": "pond-80"
          },
          "201": {
            "logic": "water",
            "anim": "pond-81"
          },
          "209": {
            "logic": "water",
            "anim": "pond-84"
          },
          "217": {
            "logic": "water",
            "anim": "pond-85"
          },
          "225": {
            "logic": "water",
            "anim": "pond-87"
          },
          "233": {
            "logic": "water",
            "anim": "pond-92"
          },
          "241": {
            "logic": "water",
            "anim": "pond-93"
          },
          "249": {
            "logic": "water",
            "anim": "pond-95"
          },
          "257": {
            "logic": "water",
            "anim": "pond-112"
          },
          "265": {
            "logic": "water",
            "anim": "pond-113"
          },
          "273": {
            "logic": "water",
            "anim": "pond-116"
          },
          "281": {
            "logic": "water",
            "anim": "pond-117"
          },
          "289": {
            "logic": "water",
            "anim": "pond-119"
          },
          "297": {
            "logic": "water",
            "anim": "pond-124"
          },
          "305": {
            "logic": "water",
            "anim": "pond-125"
          },
          "313": {
            "logic": "water",
            "anim": "pond-127"
          },
          "321": {
            "logic": "water",
            "anim": "pond-193"
          },
          "329": {
            "logic": "water",
            "anim": "pond-197"
          },
          "337": {
            "logic": "water",
            "anim": "pond-199"
          },
          "345": {
            "logic": "water",
            "anim": "pond-209"
          },
          "353": {
            "logic": "water",
            "anim": "pond-213"
          },
          "361": {
            "logic": "water",
            "anim": "pond-215"
          },
          "369": {
            "logic": "water",
            "anim": "pond-221"
          },
          "377": {
            "logic": "water",
            "anim": "pond-223"
          },
          "385": {
            "logic": "water",
            "anim": "pond-241"
          },
          "393": {
            "logic": "water",
            "anim": "pond-245"
          },
          "401": {
            "logic": "water",
            "anim": "pond-247"
          },
          "409": {
            "logic": "water",
            "anim": "pond-253"
          },
          "417": {
            "logic": "water",
            "anim": "pond-255"
          },
          "472": {
            "logic": "wall-block"
          },
          "473": {
            "logic": "wall-block"
          },
          "474": {
            "logic": "wall-block"
          },
          "475": {
            "logic": "wall-block"
          },
          "476": {
            "logic": "wall-block"
          },
          "477": {
            "logic": "wall-block"
          },
          "478": {
            "logic": "wall-block"
          },
          "479": {
            "logic": "wall-block"
          },
          "480": {
            "logic": "wall-block"
          },
          "481": {
            "logic": "wall-block"
          },
          "482": {
            "logic": "wall-block"
          },
          "483": {
            "logic": "wall-block"
          },
          "484": {
            "logic": "wall-block"
          },
          "485": {
            "logic": "wall-block"
          },
          "486": {
            "logic": "wall-block"
          },
          "487": {
            "logic": "wall-block"
          },
          "488": {
            "logic": "wall-block"
          },
          "489": {
            "logic": "wall-block"
          },
          "490": {
            "logic": "wall-block"
          },
          "491": {
            "logic": "wall-block"
          },
          "492": {
            "logic": "wall-block"
          },
          "493": {
            "logic": "wall-block"
          },
          "494": {
            "logic": "wall-block"
          },
          "495": {
            "logic": "wall-block"
          },
          "496": {
            "logic": "wall-block"
          },
          "497": {
            "logic": "wall-block"
          },
          "498": {
            "logic": "wall-block"
          },
          "499": {
            "logic": "wall-block"
          },
          "500": {
            "logic": "wall-block"
          },
          "501": {
            "logic": "wall-block"
          },
          "502": {
            "logic": "wall-block"
          },
          "503": {
            "logic": "wall-block"
          },
          "504": {
            "logic": "wall-block"
          },
          "505": {
            "logic": "wall-block"
          },
          "506": {
            "logic": "wall-block"
          },
          "507": {
            "logic": "wall-block"
          },
          "508": {
            "logic": "wall-block"
          },
          "509": {
            "logic": "wall-block"
          },
          "510": {
            "logic": "wall-block"
          },
          "511": {
            "logic": "wall-block"
          },
          "512": {
            "logic": "wall-block"
          },
          "513": {
            "logic": "wall-block"
          },
          "514": {
            "logic": "wall-block"
          },
          "515": {
            "logic": "wall-block"
          },
          "516": {
            "logic": "wall-block"
          },
          "517": {
            "logic": "wall-block"
          },
          "518": {
            "logic": "wall-block"
          }
        },
        "clips": [
          {
            "name": "pond-0",
            "frames": [
              49,
              50,
              51,
              52,
              53,
              54,
              55,
              56
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-1",
            "frames": [
              57,
              58,
              59,
              60,
              61,
              62,
              63,
              64
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-4",
            "frames": [
              65,
              66,
              67,
              68,
              69,
              70,
              71,
              72
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-5",
            "frames": [
              73,
              74,
              75,
              76,
              77,
              78,
              79,
              80
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-7",
            "frames": [
              81,
              82,
              83,
              84,
              85,
              86,
              87,
              88
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-16",
            "frames": [
              89,
              90,
              91,
              92,
              93,
              94,
              95,
              96
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-17",
            "frames": [
              97,
              98,
              99,
              100,
              101,
              102,
              103,
              104
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-20",
            "frames": [
              105,
              106,
              107,
              108,
              109,
              110,
              111,
              112
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-21",
            "frames": [
              113,
              114,
              115,
              116,
              117,
              118,
              119,
              120
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-23",
            "frames": [
              121,
              122,
              123,
              124,
              125,
              126,
              127,
              128
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-28",
            "frames": [
              129,
              130,
              131,
              132,
              133,
              134,
              135,
              136
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-29",
            "frames": [
              137,
              138,
              139,
              140,
              141,
              142,
              143,
              144
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-31",
            "frames": [
              145,
              146,
              147,
              148,
              149,
              150,
              151,
              152
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-64",
            "frames": [
              153,
              154,
              155,
              156,
              157,
              158,
              159,
              160
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-65",
            "frames": [
              161,
              162,
              163,
              164,
              165,
              166,
              167,
              168
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-68",
            "frames": [
              169,
              170,
              171,
              172,
              173,
              174,
              175,
              176
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-69",
            "frames": [
              177,
              178,
              179,
              180,
              181,
              182,
              183,
              184
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-71",
            "frames": [
              185,
              186,
              187,
              188,
              189,
              190,
              191,
              192
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-80",
            "frames": [
              193,
              194,
              195,
              196,
              197,
              198,
              199,
              200
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-81",
            "frames": [
              201,
              202,
              203,
              204,
              205,
              206,
              207,
              208
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-84",
            "frames": [
              209,
              210,
              211,
              212,
              213,
              214,
              215,
              216
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-85",
            "frames": [
              217,
              218,
              219,
              220,
              221,
              222,
              223,
              224
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-87",
            "frames": [
              225,
              226,
              227,
              228,
              229,
              230,
              231,
              232
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-92",
            "frames": [
              233,
              234,
              235,
              236,
              237,
              238,
              239,
              240
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-93",
            "frames": [
              241,
              242,
              243,
              244,
              245,
              246,
              247,
              248
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-95",
            "frames": [
              249,
              250,
              251,
              252,
              253,
              254,
              255,
              256
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-112",
            "frames": [
              257,
              258,
              259,
              260,
              261,
              262,
              263,
              264
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-113",
            "frames": [
              265,
              266,
              267,
              268,
              269,
              270,
              271,
              272
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-116",
            "frames": [
              273,
              274,
              275,
              276,
              277,
              278,
              279,
              280
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-117",
            "frames": [
              281,
              282,
              283,
              284,
              285,
              286,
              287,
              288
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-119",
            "frames": [
              289,
              290,
              291,
              292,
              293,
              294,
              295,
              296
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-124",
            "frames": [
              297,
              298,
              299,
              300,
              301,
              302,
              303,
              304
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-125",
            "frames": [
              305,
              306,
              307,
              308,
              309,
              310,
              311,
              312
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-127",
            "frames": [
              313,
              314,
              315,
              316,
              317,
              318,
              319,
              320
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-193",
            "frames": [
              321,
              322,
              323,
              324,
              325,
              326,
              327,
              328
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-197",
            "frames": [
              329,
              330,
              331,
              332,
              333,
              334,
              335,
              336
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-199",
            "frames": [
              337,
              338,
              339,
              340,
              341,
              342,
              343,
              344
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-209",
            "frames": [
              345,
              346,
              347,
              348,
              349,
              350,
              351,
              352
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-213",
            "frames": [
              353,
              354,
              355,
              356,
              357,
              358,
              359,
              360
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-215",
            "frames": [
              361,
              362,
              363,
              364,
              365,
              366,
              367,
              368
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-221",
            "frames": [
              369,
              370,
              371,
              372,
              373,
              374,
              375,
              376
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-223",
            "frames": [
              377,
              378,
              379,
              380,
              381,
              382,
              383,
              384
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-241",
            "frames": [
              385,
              386,
              387,
              388,
              389,
              390,
              391,
              392
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-245",
            "frames": [
              393,
              394,
              395,
              396,
              397,
              398,
              399,
              400
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-247",
            "frames": [
              401,
              402,
              403,
              404,
              405,
              406,
              407,
              408
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-253",
            "frames": [
              409,
              410,
              411,
              412,
              413,
              414,
              415,
              416
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "pond-255",
            "frames": [
              417,
              418,
              419,
              420,
              421,
              422,
              423,
              424
            ],
            "ms": [
              150,
              150,
              150,
              150,
              150,
              150,
              150,
              150
            ]
          }
        ]
      },
      "asset_341db3a88e232227": {
        "name": "knight-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "knight-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 36,
          "h": 48
        },
        "grid": {
          "columns": 4,
          "rows": 5
        },
        "anchor": {
          "x": 18,
          "y": 46,
          "units": "px"
        },
        "shadow": [
          [
            "e",
            0,
            -0.3,
            7,
            2.4
          ]
        ],
        "clips": [
          {
            "name": "idle-down",
            "frames": [
              0
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-up",
            "frames": [
              1
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-right",
            "frames": [
              2
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-left",
            "frames": [
              3
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "walk-down",
            "frames": [
              4,
              5,
              6,
              7
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-up",
            "frames": [
              8,
              9,
              10,
              11
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-right",
            "frames": [
              12,
              13,
              14,
              15
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-left",
            "frames": [
              16,
              17,
              18,
              19
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          }
        ],
        "noMirror": true
      },
      "asset_455dbbb90711c7fe": {
        "name": "villager-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "villager-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 36,
          "h": 48
        },
        "grid": {
          "columns": 4,
          "rows": 5
        },
        "anchor": {
          "x": 18,
          "y": 46,
          "units": "px"
        },
        "shadow": [
          [
            "e",
            0,
            -0.3,
            7,
            2.4
          ]
        ],
        "clips": [
          {
            "name": "idle-down",
            "frames": [
              0
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-up",
            "frames": [
              1
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-right",
            "frames": [
              2
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-left",
            "frames": [
              3
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "walk-down",
            "frames": [
              4,
              5,
              6,
              7
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-up",
            "frames": [
              8,
              9,
              10,
              11
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-right",
            "frames": [
              12,
              13,
              14,
              15
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-left",
            "frames": [
              16,
              17,
              18,
              19
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          }
        ],
        "noMirror": false
      },
      "asset_4e35d3f410735c07": {
        "name": "house-red-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "house-red-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 80,
          "h": 66
        },
        "anchor": {
          "x": 40,
          "y": 58,
          "units": "px"
        },
        "shadow": [
          [
            "p",
            [
              [
                35,
                -46
              ],
              [
                41,
                -42
              ],
              [
                41,
                4
              ],
              [
                -26,
                4
              ],
              [
                -30,
                2
              ],
              [
                35,
                2
              ]
            ]
          ]
        ]
      },
      "asset_71a22df8baed503f": {
        "name": "wolf-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "wolf-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 36,
          "h": 48
        },
        "grid": {
          "columns": 4,
          "rows": 5
        },
        "anchor": {
          "x": 18,
          "y": 46,
          "units": "px"
        },
        "shadow": [
          [
            "e",
            0,
            -0.3,
            7,
            2.4
          ]
        ],
        "clips": [
          {
            "name": "idle-down",
            "frames": [
              0
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-up",
            "frames": [
              1
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-right",
            "frames": [
              2
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-left",
            "frames": [
              3
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "walk-down",
            "frames": [
              4,
              5,
              6,
              7
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-up",
            "frames": [
              8,
              9,
              10,
              11
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-right",
            "frames": [
              12,
              13,
              14,
              15
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-left",
            "frames": [
              16,
              17,
              18,
              19
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          }
        ],
        "noMirror": false
      },
      "asset_943a88e4667c9547": {
        "name": "cleric-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "cleric-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 36,
          "h": 48
        },
        "grid": {
          "columns": 4,
          "rows": 5
        },
        "anchor": {
          "x": 18,
          "y": 46,
          "units": "px"
        },
        "shadow": [
          [
            "e",
            0,
            -0.3,
            7,
            2.4
          ]
        ],
        "clips": [
          {
            "name": "idle-down",
            "frames": [
              0
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-up",
            "frames": [
              1
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-right",
            "frames": [
              2
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-left",
            "frames": [
              3
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "walk-down",
            "frames": [
              4,
              5,
              6,
              7
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-up",
            "frames": [
              8,
              9,
              10,
              11
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-right",
            "frames": [
              12,
              13,
              14,
              15
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-left",
            "frames": [
              16,
              17,
              18,
              19
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          }
        ],
        "noMirror": true
      },
      "asset_a5c0832297ce0b31": {
        "name": "merchant-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "merchant-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 36,
          "h": 48
        },
        "grid": {
          "columns": 4,
          "rows": 5
        },
        "anchor": {
          "x": 18,
          "y": 46,
          "units": "px"
        },
        "shadow": [
          [
            "e",
            0,
            -0.3,
            7,
            2.4
          ]
        ],
        "clips": [
          {
            "name": "idle-down",
            "frames": [
              0
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-up",
            "frames": [
              1
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-right",
            "frames": [
              2
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "idle-left",
            "frames": [
              3
            ],
            "ms": [
              150
            ]
          },
          {
            "name": "walk-down",
            "frames": [
              4,
              5,
              6,
              7
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-up",
            "frames": [
              8,
              9,
              10,
              11
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-right",
            "frames": [
              12,
              13,
              14,
              15
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          },
          {
            "name": "walk-left",
            "frames": [
              16,
              17,
              18,
              19
            ],
            "ms": [
              150,
              150,
              150,
              150
            ]
          }
        ],
        "noMirror": false
      },
      "asset_fdf4ea322976111f": {
        "name": "oak-417-32",
        "kind": "sprite",
        "ext": "png",
        "origin": {
          "kind": "upload",
          "fileName": "oak-417-32.png"
        },
        "credit": {
          "author": "RaiKynn",
          "license": "LicenseRef-TileEngine-Own",
          "source": "own, procedural",
          "aiGenerated": false
        },
        "frame": {
          "w": 46,
          "h": 64
        },
        "anchor": {
          "x": 23,
          "y": 61,
          "units": "px"
        },
        "shadow": [
          [
            "e",
            10.929600000000002,
            -3.4776000000000002,
            16.3944,
            7.948800000000001
          ]
        ]
      }
    }
  }
}
,
"setups/setup_01JDAT00000000000000000001.json": {
  "kind": "behaviour-setup",
  "formatVersion": 3,
  "id": "setup_01JDAT00000000000000000001",
  "rev": 1,
  "name": "Villager talk",
  "behaviourId": "talk",
  "catalogue": {
    "rev": 30
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z",
  "copiedFrom": null,
  "answers": {
    "line": {
      "source": "user",
      "value": "Hello, traveler.",
      "rev": 1,
      "defaultRef": {
        "rev": 28
      },
      "needsReask": null
    },
    "effect": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 28
      },
      "needsReask": null
    }
  },
  "orphans": {},
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  }
}
,
"setups/setup_01JDAT00000000000000000002.json": {
  "kind": "behaviour-setup",
  "formatVersion": 3,
  "id": "setup_01JDAT00000000000000000002",
  "rev": 1,
  "name": "Ability presentation",
  "behaviourId": "ability-presentation",
  "catalogue": {
    "rev": 30
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z",
  "copiedFrom": null,
  "answers": {
    "shortcut": {
      "source": "user",
      "value": "all-menu",
      "rev": 1,
      "defaultRef": {
        "rev": 6
      },
      "needsReask": null
    },
    "basic_style": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 6
      },
      "needsReask": null
    },
    "spells_style": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 6
      },
      "needsReask": null
    },
    "custom_groups": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 7
      },
      "needsReask": null
    },
    "hand_placement": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 6
      },
      "needsReask": null
    },
    "team_colours": {
      "source": "user",
      "value": [
        {
          "id": "player",
          "label": "Player side",
          "colour": "#2f6fad"
        },
        {
          "id": "rival",
          "label": "Rival side",
          "colour": "#c44a3a"
        },
        {
          "id": "neutral",
          "label": "Neutral side",
          "colour": "#c6a15a"
        },
        {
          "id": "wolves",
          "label": "Wolves",
          "colour": "#b23b32"
        }
      ],
      "rev": 1,
      "defaultRef": {
        "rev": 13
      },
      "needsReask": null
    }
  },
  "orphans": {},
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  }
}
,
"setups/setup_01JDAT00000000000000000003.json": {
  "kind": "behaviour-setup",
  "formatVersion": 3,
  "id": "setup_01JDAT00000000000000000003",
  "rev": 1,
  "name": "Army",
  "behaviourId": "unit-roster",
  "catalogue": {
    "rev": 30
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z",
  "copiedFrom": null,
  "answers": {
    "board_cols": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "board_rows": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "piece_count": {
      "source": "user",
      "value": 3,
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "unit_hp": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "unit_atk": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "opening_row": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 16
      },
      "needsReask": null
    },
    "clip_cues": {
      "source": "user",
      "value": false,
      "rev": 1,
      "defaultRef": {
        "rev": 8
      },
      "needsReask": null
    },
    "team_colour": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 9
      },
      "needsReask": null
    }
  },
  "orphans": {},
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  }
}
,
"setups/setup_01JDAT00000000000000000004.json": {
  "kind": "behaviour-setup",
  "formatVersion": 3,
  "id": "setup_01JDAT00000000000000000004",
  "rev": 1,
  "name": "Archer basic attack",
  "behaviourId": "basic-attack",
  "catalogue": {
    "rev": 30
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z",
  "copiedFrom": null,
  "answers": {
    "reach_mode": {
      "source": "user",
      "value": "custom-cross",
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "custom_ns": {
      "source": "user",
      "value": 3,
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "custom_ew": {
      "source": "user",
      "value": 3,
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "damage": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "blocked_by_bodies": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "enemy_basic_crosses_barrier": {
      "source": "user",
      "value": false,
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "ability_group": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 7
      },
      "needsReask": null
    },
    "effect": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 8
      },
      "needsReask": null
    }
  },
  "orphans": {},
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  }
}
,
"setups/setup_01JDAT00000000000000000005.json": {
  "kind": "behaviour-setup",
  "formatVersion": 3,
  "id": "setup_01JDAT00000000000000000005",
  "rev": 1,
  "name": "Archer line shot",
  "behaviourId": "line-shot",
  "catalogue": {
    "rev": 30
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z",
  "copiedFrom": null,
  "answers": {
    "directions": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "range": {
      "source": "user",
      "value": 3,
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "damage": {
      "source": "user",
      "value": 2,
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "stops_on_first": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "barrier_blocks": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 3
      },
      "needsReask": null
    },
    "caster_class": {
      "source": "user",
      "value": "archer",
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "pair_doubles": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "neutrals_legal": {
      "source": "user",
      "value": false,
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "hit_class": {
      "source": "user",
      "value": "basic",
      "rev": 1,
      "defaultRef": {
        "rev": 1
      },
      "needsReask": null
    },
    "mana_cost": {
      "source": "user",
      "value": 0,
      "rev": 1,
      "defaultRef": {
        "rev": 13
      },
      "needsReask": null
    },
    "ability_group": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 7
      },
      "needsReask": null
    },
    "effect": {
      "source": "default",
      "rev": 0,
      "defaultRef": {
        "rev": 8
      },
      "needsReask": null
    }
  },
  "orphans": {},
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  }
}
,
"stages/stage_01JDAS00000000000000000001.json": {
  "kind": "stage",
  "formatVersion": 2,
  "id": "stage_01JDAS00000000000000000001",
  "rev": 1,
  "name": "Demo stage",
  "mapRef": "map_01JDAM00000000000000000001",
  "seed": 24301,
  "playerSpawns": [
    {
      "c": 0,
      "r": 8,
      "facing": "N"
    },
    {
      "c": 1,
      "r": 8
    }
  ],
  "neutrals": [
    {
      "unitId": "unit_01JDAN00000000000000000006",
      "at": {
        "c": 3,
        "r": 4
      }
    },
    {
      "unitId": "unit_01JDAN00000000000000000007",
      "at": {
        "c": 4,
        "r": 4
      },
      "facing": "W",
      "side": "player"
    },
    {
      "unitId": "unit_01JDAN00000000000000000005",
      "at": {
        "c": 5,
        "r": 4
      },
      "facing": "S",
      "setupIds": [
        "setup_01JDAT00000000000000000001"
      ]
    }
  ],
  "sides": {
    "enemyPool": "wolves"
  },
  "enemyPool": {
    "mode": "fixed",
    "entries": [
      {
        "unitId": "unit_01JDAN00000000000000000004",
        "at": {
          "c": 2,
          "r": 0
        },
        "facing": "S"
      },
      {
        "unitId": "unit_01JDAN00000000000000000004",
        "at": {
          "c": 3,
          "r": 0
        }
      }
    ]
  },
  "loadout": null,
  "rules": [],
  "overrides": {
    "setups": {},
    "units": {}
  },
  "difficulty": null,
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
,
"units/unit_01JDAN00000000000000000001.json": {
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000001",
  "rev": 1,
  "name": "Knight",
  "sprite": "asset_341db3a88e232227",
  "setupIds": [],
  "stats": {},
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
,
"units/unit_01JDAN00000000000000000002.json": {
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000002",
  "rev": 1,
  "name": "Archer",
  "sprite": "asset_176b2fee9de99983",
  "setupIds": [
    "setup_01JDAT00000000000000000004",
    "setup_01JDAT00000000000000000005"
  ],
  "stats": {
    "unit_hp": {
      "value": 6,
      "rev": 1
    },
    "unit_atk": {
      "value": 2,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
,
"units/unit_01JDAN00000000000000000003.json": {
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000003",
  "rev": 1,
  "name": "Cleric",
  "sprite": "asset_943a88e4667c9547",
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 7,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
,
"units/unit_01JDAN00000000000000000004.json": {
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000004",
  "rev": 1,
  "name": "Wolf",
  "sprite": "asset_71a22df8baed503f",
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 4,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
,
"units/unit_01JDAN00000000000000000005.json": {
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000005",
  "rev": 1,
  "name": "Villager",
  "sprite": "asset_455dbbb90711c7fe",
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 4,
      "rev": 1
    },
    "unit_atk": {
      "value": 0,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
,
"units/unit_01JDAN00000000000000000006.json": {
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000006",
  "rev": 1,
  "name": "Crate",
  "sprite": null,
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 3,
      "rev": 1
    },
    "unit_atk": {
      "value": 0,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}
,
"units/unit_01JDAN00000000000000000007.json": {
  "kind": "unit",
  "formatVersion": 2,
  "id": "unit_01JDAN00000000000000000007",
  "rev": 1,
  "name": "Merchant",
  "sprite": "asset_a5c0832297ce0b31",
  "setupIds": [],
  "stats": {
    "unit_hp": {
      "value": 5,
      "rev": 1
    },
    "unit_atk": {
      "value": 0,
      "rev": 1
    }
  },
  "history": {
    "cap": 200,
    "baseSeq": 1,
    "ops": []
  },
  "createdAt": "2026-11-18T00:00:00Z",
  "updatedAt": "2026-11-18T00:00:00Z"
}

};
