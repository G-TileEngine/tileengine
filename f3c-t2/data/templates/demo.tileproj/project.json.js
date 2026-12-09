export default {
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
        }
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
        }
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
        }
      }
    }
  }
}
