export default {
 "pack": "B r6b",
 "tile": 32,
 "layout": "v1: terrain, variant, mask, frame",
 "script": {
  "file": "tools/art-bake/pack.ts",
  "sha256": "d85c4156d01a33800cfc634704e20fe2c5cb7eaa47adc54c9cfb67fde495c6a5"
 },
 "assets": [
  {
   "file": "pack/ground-32.png",
   "kind": "tileset",
   "w": 512,
   "h": 1056,
   "rgbaSha256": "47a49aa1256d80c9b7b72eed07f290074a6ea38bc6517aba843969284c5a9162",
   "tile": {
    "w": 32,
    "h": 32
   },
   "grid": {
    "columns": 16,
    "rows": 33
   },
   "terrains": [
    {
     "name": "grass",
     "logic": "floor",
     "offset": 0,
     "variants": [
      "grass",
      "flowers"
     ],
     "masks": [
      255
     ],
     "frames": 1
    },
    {
     "name": "path",
     "logic": "path",
     "offset": 2,
     "variants": [
      "path"
     ],
     "masks": [
      0,
      1,
      4,
      5,
      7,
      16,
      17,
      20,
      21,
      23,
      28,
      29,
      31,
      64,
      65,
      68,
      69,
      71,
      80,
      81,
      84,
      85,
      87,
      92,
      93,
      95,
      112,
      113,
      116,
      117,
      119,
      124,
      125,
      127,
      193,
      197,
      199,
      209,
      213,
      215,
      221,
      223,
      241,
      245,
      247,
      253,
      255
     ],
     "frames": 1
    },
    {
     "name": "pond",
     "logic": "water",
     "offset": 49,
     "variants": [
      "pond"
     ],
     "masks": [
      0,
      1,
      4,
      5,
      7,
      16,
      17,
      20,
      21,
      23,
      28,
      29,
      31,
      64,
      65,
      68,
      69,
      71,
      80,
      81,
      84,
      85,
      87,
      92,
      93,
      95,
      112,
      113,
      116,
      117,
      119,
      124,
      125,
      127,
      193,
      197,
      199,
      209,
      213,
      215,
      221,
      223,
      241,
      245,
      247,
      253,
      255
     ],
     "frames": 8
    },
    {
     "name": "stone",
     "logic": "floor",
     "offset": 425,
     "variants": [
      "stone"
     ],
     "masks": [
      0,
      1,
      4,
      5,
      7,
      16,
      17,
      20,
      21,
      23,
      28,
      29,
      31,
      64,
      65,
      68,
      69,
      71,
      80,
      81,
      84,
      85,
      87,
      92,
      93,
      95,
      112,
      113,
      116,
      117,
      119,
      124,
      125,
      127,
      193,
      197,
      199,
      209,
      213,
      215,
      221,
      223,
      241,
      245,
      247,
      253,
      255
     ],
     "frames": 1
    },
    {
     "name": "rock",
     "logic": "wall-block",
     "offset": 472,
     "variants": [
      "rock"
     ],
     "masks": [
      0,
      1,
      4,
      5,
      7,
      16,
      17,
      20,
      21,
      23,
      28,
      29,
      31,
      64,
      65,
      68,
      69,
      71,
      80,
      81,
      84,
      85,
      87,
      92,
      93,
      95,
      112,
      113,
      116,
      117,
      119,
      124,
      125,
      127,
      193,
      197,
      199,
      209,
      213,
      215,
      221,
      223,
      241,
      245,
      247,
      253,
      255
     ],
     "frames": 1
    },
    {
     "name": "bloom",
     "logic": "floor",
     "offset": 519,
     "variants": [
      "bloom"
     ],
     "masks": [
      255
     ],
     "frames": 1
    }
   ],
   "tileProps": {
    "0": {
     "logic": "floor"
    },
    "1": {
     "logic": "floor"
    },
    "2": {
     "logic": "path"
    },
    "3": {
     "logic": "path"
    },
    "4": {
     "logic": "path"
    },
    "5": {
     "logic": "path"
    },
    "6": {
     "logic": "path"
    },
    "7": {
     "logic": "path"
    },
    "8": {
     "logic": "path"
    },
    "9": {
     "logic": "path"
    },
    "10": {
     "logic": "path"
    },
    "11": {
     "logic": "path"
    },
    "12": {
     "logic": "path"
    },
    "13": {
     "logic": "path"
    },
    "14": {
     "logic": "path"
    },
    "15": {
     "logic": "path"
    },
    "16": {
     "logic": "path"
    },
    "17": {
     "logic": "path"
    },
    "18": {
     "logic": "path"
    },
    "19": {
     "logic": "path"
    },
    "20": {
     "logic": "path"
    },
    "21": {
     "logic": "path"
    },
    "22": {
     "logic": "path"
    },
    "23": {
     "logic": "path"
    },
    "24": {
     "logic": "path"
    },
    "25": {
     "logic": "path"
    },
    "26": {
     "logic": "path"
    },
    "27": {
     "logic": "path"
    },
    "28": {
     "logic": "path"
    },
    "29": {
     "logic": "path"
    },
    "30": {
     "logic": "path"
    },
    "31": {
     "logic": "path"
    },
    "32": {
     "logic": "path"
    },
    "33": {
     "logic": "path"
    },
    "34": {
     "logic": "path"
    },
    "35": {
     "logic": "path"
    },
    "36": {
     "logic": "path"
    },
    "37": {
     "logic": "path"
    },
    "38": {
     "logic": "path"
    },
    "39": {
     "logic": "path"
    },
    "40": {
     "logic": "path"
    },
    "41": {
     "logic": "path"
    },
    "42": {
     "logic": "path"
    },
    "43": {
     "logic": "path"
    },
    "44": {
     "logic": "path"
    },
    "45": {
     "logic": "path"
    },
    "46": {
     "logic": "path"
    },
    "47": {
     "logic": "path"
    },
    "48": {
     "logic": "path"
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
    "425": {
     "logic": "floor"
    },
    "426": {
     "logic": "floor"
    },
    "427": {
     "logic": "floor"
    },
    "428": {
     "logic": "floor"
    },
    "429": {
     "logic": "floor"
    },
    "430": {
     "logic": "floor"
    },
    "431": {
     "logic": "floor"
    },
    "432": {
     "logic": "floor"
    },
    "433": {
     "logic": "floor"
    },
    "434": {
     "logic": "floor"
    },
    "435": {
     "logic": "floor"
    },
    "436": {
     "logic": "floor"
    },
    "437": {
     "logic": "floor"
    },
    "438": {
     "logic": "floor"
    },
    "439": {
     "logic": "floor"
    },
    "440": {
     "logic": "floor"
    },
    "441": {
     "logic": "floor"
    },
    "442": {
     "logic": "floor"
    },
    "443": {
     "logic": "floor"
    },
    "444": {
     "logic": "floor"
    },
    "445": {
     "logic": "floor"
    },
    "446": {
     "logic": "floor"
    },
    "447": {
     "logic": "floor"
    },
    "448": {
     "logic": "floor"
    },
    "449": {
     "logic": "floor"
    },
    "450": {
     "logic": "floor"
    },
    "451": {
     "logic": "floor"
    },
    "452": {
     "logic": "floor"
    },
    "453": {
     "logic": "floor"
    },
    "454": {
     "logic": "floor"
    },
    "455": {
     "logic": "floor"
    },
    "456": {
     "logic": "floor"
    },
    "457": {
     "logic": "floor"
    },
    "458": {
     "logic": "floor"
    },
    "459": {
     "logic": "floor"
    },
    "460": {
     "logic": "floor"
    },
    "461": {
     "logic": "floor"
    },
    "462": {
     "logic": "floor"
    },
    "463": {
     "logic": "floor"
    },
    "464": {
     "logic": "floor"
    },
    "465": {
     "logic": "floor"
    },
    "466": {
     "logic": "floor"
    },
    "467": {
     "logic": "floor"
    },
    "468": {
     "logic": "floor"
    },
    "469": {
     "logic": "floor"
    },
    "470": {
     "logic": "floor"
    },
    "471": {
     "logic": "floor"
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
    },
    "519": {
     "logic": "floor"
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
   ],
   "pngSha256": "1acb525986a436a3915843ea27c6e9a55d4b1bab1acde3c5f0acfa31b85baa94",
   "bytes": 66398
  },
  {
   "file": "pack/oak-400-32.png",
   "kind": "sprite",
   "name": "oak-400",
   "recipe": "oak",
   "w": 50,
   "h": 69,
   "rgbaSha256": "7b9560664ebf9ff00727fdb7ed1bfd0d0014f148176bd61a2c394c760832b9c4",
   "anchor": {
    "x": 25,
    "y": 66,
    "units": "px"
   },
   "k": 1.08,
   "shadow": [
    [
     "e",
     11,
     -3.5,
     16.5,
     8
    ]
   ],
   "pngSha256": "07aac8f7785725367c9e9f0c2b5d99a7648728c482c3957ae12ff4c3196f3140",
   "bytes": 585
  },
  {
   "file": "pack/oak-417-32.png",
   "kind": "sprite",
   "name": "oak-417",
   "recipe": "oak",
   "w": 46,
   "h": 64,
   "rgbaSha256": "48af965adc9d17b94c29ac98932c89703216b24ed0ca141287bf6ebb8d18e2be",
   "anchor": {
    "x": 23,
    "y": 61,
    "units": "px"
   },
   "k": 1.08,
   "shadow": [
    [
     "e",
     10.120000000000001,
     -3.22,
     15.180000000000001,
     7.36
    ]
   ],
   "pngSha256": "fdf4ea322976111f686abc0a10d65de279b43f380b5ec3cef6341707b4f8776d",
   "bytes": 512
  },
  {
   "file": "pack/house-red-32.png",
   "kind": "sprite",
   "name": "house-red",
   "recipe": "house-red",
   "w": 80,
   "h": 66,
   "rgbaSha256": "08a7b9f6980fa035f41e623034a0cab4b355a130abbb2f59f825f37555faa270",
   "anchor": {
    "x": 40,
    "y": 58,
    "units": "px"
   },
   "k": 1,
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
   ],
   "pngSha256": "4e35d3f410735c075f808c299ad7ca8308f9cab6a734b3e072f3abfa7110a89c",
   "bytes": 1173
  },
  {
   "file": "pack/knight-32.png",
   "kind": "sprite",
   "recipe": "body",
   "name": "knight",
   "from": "knight5 (ART1d3)",
   "w": 144,
   "h": 240,
   "rgbaSha256": "43bf11f2c4f65437a293b7d532af858527cfedbf0747fed17d59012f608edf7b",
   "tile": {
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
   "noMirror": true,
   "shadow": [
    [
     "e",
     0,
     -0.3,
     7,
     2.4
    ]
   ],
   "pngSha256": "341db3a88e2322279a86cabf29eb69970e087d2e1470d8d2c23e3561eca14dc1",
   "bytes": 2115
  },
  {
   "file": "pack/archer-32.png",
   "kind": "sprite",
   "recipe": "body",
   "name": "archer",
   "from": "new (UX)",
   "w": 144,
   "h": 240,
   "rgbaSha256": "34244e88ac5be26bc3eb3d2c34e1caba91e26b4bd8681d1109bd04b7370b2938",
   "tile": {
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
   "noMirror": true,
   "shadow": [
    [
     "e",
     0,
     -0.3,
     7,
     2.4
    ]
   ],
   "pngSha256": "176b2fee9de999832732bc4c26a7156cee266d87359981a259aacf3a4e71cbf4",
   "bytes": 2456
  },
  {
   "file": "pack/cleric-32.png",
   "kind": "sprite",
   "recipe": "body",
   "name": "cleric",
   "from": "new (UX)",
   "w": 144,
   "h": 240,
   "rgbaSha256": "b34c85d00123ac470505373e2434caf8ca9d420cc6833f3691e65bb643bea8a2",
   "tile": {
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
   "noMirror": true,
   "shadow": [
    [
     "e",
     0,
     -0.3,
     7,
     2.4
    ]
   ],
   "pngSha256": "943a88e4667c9547de34ab877197d565ee0bb407a972ee3dd86e6ccc85abf7af",
   "bytes": 2267
  },
  {
   "file": "pack/villager-32.png",
   "kind": "sprite",
   "recipe": "body",
   "name": "villager",
   "from": "boy (ART1d3)",
   "w": 144,
   "h": 240,
   "rgbaSha256": "0809471278e7cd47029991ba0a48466196bd2d7f241723124207e83a751a84a2",
   "tile": {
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
   "noMirror": false,
   "shadow": [
    [
     "e",
     0,
     -0.3,
     7,
     2.4
    ]
   ],
   "pngSha256": "455dbbb90711c7fe86a709338caccc3cf37f436c00a35a8faf9ce6b00dff8ff2",
   "bytes": 2224
  },
  {
   "file": "pack/merchant-32.png",
   "kind": "sprite",
   "recipe": "body",
   "name": "merchant",
   "from": "farmer (ART1d3)",
   "w": 144,
   "h": 240,
   "rgbaSha256": "dece1e145597ce3d48184749d38f8a5d8ae08f64d6bae7c0448ade39b9efb399",
   "tile": {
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
   "noMirror": false,
   "shadow": [
    [
     "e",
     0,
     -0.3,
     7,
     2.4
    ]
   ],
   "pngSha256": "a5c0832297ce0b31f50f0daf1de2febd5246ead0c3ba4ebca1940d23c7b7894a",
   "bytes": 2396
  },
  {
   "file": "pack/wolf-32.png",
   "kind": "sprite",
   "recipe": "body",
   "name": "wolf",
   "from": "new (UX)",
   "w": 144,
   "h": 240,
   "rgbaSha256": "b8c0c8e76b54142cabaa3973c08e44da97f38b87fe8a393166f531b389a9f396",
   "tile": {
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
   "noMirror": false,
   "shadow": [
    [
     "e",
     0,
     -0.3,
     7,
     2.4
    ]
   ],
   "pngSha256": "71a22df8baed503f528c5c12810807774ca39c986f400adda9ce025608c9e80b",
   "bytes": 2401
  }
 ]
}
