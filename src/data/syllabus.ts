// Syllabus data + derived structures, ported 1:1 from hsc-syllabus_colored.html
// (lines 54-76, 80, 101). Side-effect-free and deterministic: safe in server and
// client components. No localStorage, no document access here.
//
// Ordering is load-bearing: exam order, kids order and chip order match the
// original single-file app exactly.
import type {
  CtData,
  DoneMap,
  Exam,
  RawTopic,
  SubjectData,
  SubjectStyle,
  SyllabusData,
  TermKey,
  ThemeStyle,
  TopicNode,
  YearKey,
} from '../lib/types';

/** The full syllabus JSON exactly as embedded in the original single-file app (line 54). */
export const D: SyllabusData = {
  "terms": {
    "HY": "Half-Yearly (Year 1)",
    "YF": "Year Final (Year 1)",
    "PT": "Pre-Test (Year 2)",
    "TT": "Test (Year 2)"
  },
  "subjects": [
    {
      "id": "bangla",
      "name": "বাংলা (Bangla)",
      "papers": [
        "1st",
        "2nd"
      ],
      "terms": {
        "HY": {
          "year": 1,
          "exam_marks": {
            "p1": 80,
            "p2": 20
          },
          "topics": [
            {
              "id": "bn-HY-prose",
              "title": "গদ্য",
              "paper": "1st",
              "children": [
                {
                  "id": "bn-HY-prose-1",
                  "title": "বাঙ্গালার নব্য লেখকদিগের প্রতি নিবেদন"
                },
                {
                  "id": "bn-HY-prose-2",
                  "title": "অপরিচিতা"
                },
                {
                  "id": "bn-HY-prose-3",
                  "title": "সাহিত্যে খেলা"
                },
                {
                  "id": "bn-HY-prose-4",
                  "title": "অর্ধাঙ্গী"
                },
                {
                  "id": "bn-HY-prose-5",
                  "title": "কপিলদাস মুর্মুর শেষ কাজ"
                },
                {
                  "id": "bn-HY-prose-6",
                  "title": "রেইনকোট"
                }
              ]
            },
            {
              "id": "bn-HY-poem",
              "title": "পদ্য/কবিতা",
              "paper": "1st",
              "children": [
                {
                  "id": "bn-HY-poem-1",
                  "title": "ঋতু বর্ণন"
                },
                {
                  "id": "bn-HY-poem-2",
                  "title": "বিভীষণের প্রতি মেঘনাদ"
                },
                {
                  "id": "bn-HY-poem-3",
                  "title": "সোনার তরী"
                },
                {
                  "id": "bn-HY-poem-4",
                  "title": "ফেব্রুয়ারি ১৯৬৯"
                },
                {
                  "id": "bn-HY-poem-5",
                  "title": "আমি কিংবদন্তির কথা বলছি"
                },
                {
                  "id": "bn-HY-poem-6",
                  "title": "প্রত্যাবর্তনের লজ্জা"
                }
              ]
            },
            {
              "id": "bn-HY-novel",
              "title": "উপন্যাস: লালসালু (সৈয়দ ওয়ালীউল্লাহ্)",
              "paper": "1st"
            },
            {
              "id": "bn-HY-gram",
              "title": "ব্যাকরণ/নির্মিতি",
              "paper": "2nd",
              "children": [
                {
                  "id": "bn-HY-g1",
                  "title": "বাংলা উচ্চারণের নিয়ম"
                },
                {
                  "id": "bn-HY-g2",
                  "title": "প্রতিবেদন"
                },
                {
                  "id": "bn-HY-g3",
                  "title": "দিনলিপি"
                }
              ]
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "bn-HY-prose-1",
                "bn-HY-poem-1"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "bn-HY-g1",
                "bn-HY-g2",
                "bn-HY-g3"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "YF": {
          "year": 1,
          "exam_marks": {
            "p1": 80,
            "p2": 20
          },
          "topics": [
            {
              "id": "bn-YF-prose",
              "title": "গদ্য (অতিরিক্ত)",
              "paper": "1st",
              "children": [
                {
                  "id": "bn-YF-prose-1",
                  "title": "বিলাসী"
                },
                {
                  "id": "bn-YF-prose-2",
                  "title": "যৌবনের গান"
                },
                {
                  "id": "bn-YF-prose-3",
                  "title": "জীবন ও বৃক্ষ"
                },
                {
                  "id": "bn-YF-prose-4",
                  "title": "গন্তব্য কাবুল"
                },
                {
                  "id": "bn-YF-prose-5",
                  "title": "মাসি-পিসি"
                },
                {
                  "id": "bn-YF-prose-6",
                  "title": "নেকলেস"
                }
              ]
            },
            {
              "id": "bn-YF-poem",
              "title": "পদ্য/কবিতা (অতিরিক্ত)",
              "paper": "1st",
              "children": [
                {
                  "id": "bn-YF-poem-1",
                  "title": "বিদ্রোহী"
                },
                {
                  "id": "bn-YF-poem-2",
                  "title": "সুচেতনা"
                },
                {
                  "id": "bn-YF-poem-3",
                  "title": "প্রতিদান"
                },
                {
                  "id": "bn-YF-poem-4",
                  "title": "তাহারেই পড়ে মনে"
                },
                {
                  "id": "bn-YF-poem-5",
                  "title": "পদ্মা"
                },
                {
                  "id": "bn-YF-poem-6",
                  "title": "আঠারো বছর বয়স"
                }
              ]
            },
            {
              "id": "bn-YF-drama",
              "title": "নাটক: সিরাজউদ্দৌলা (সিকান্দার আবু জাফর)",
              "paper": "1st"
            },
            {
              "id": "bn-YF-gram",
              "title": "ব্যাকরণ/নির্মিতি (অতিরিক্ত)",
              "paper": "2nd",
              "children": [
                {
                  "id": "bn-YF-g1",
                  "title": "বাংলা বানানের নিয়ম"
                },
                {
                  "id": "bn-YF-g2",
                  "title": "ভাষণ"
                },
                {
                  "id": "bn-YF-g3",
                  "title": "অভিজ্ঞতা বর্ণন"
                }
              ]
            }
          ],
          "includes_all_of": [
            "HY"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "bn-YF-prose-2",
                "bn-YF-poem-2"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "bn-YF-g1",
                "bn-YF-g2",
                "bn-YF-g3"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "PT": {
          "year": 2,
          "exam_marks": {
            "p2": 100
          },
          "topics": [
            {
              "id": "bn-PT-gram",
              "title": "ব্যাকরণ",
              "paper": "2nd",
              "children": [
                {
                  "id": "bn-PT-g1",
                  "title": "বাংলা উচ্চারণের নিয়ম"
                },
                {
                  "id": "bn-PT-g2",
                  "title": "বাংলা বানানের নিয়ম"
                },
                {
                  "id": "bn-PT-g3",
                  "title": "ব্যাকরণিক শব্দশ্রেণি"
                },
                {
                  "id": "bn-PT-g4",
                  "title": "শব্দগঠন (উপসর্গ, প্রত্যয়, সমাস)"
                },
                {
                  "id": "bn-PT-g5",
                  "title": "বাক্যতত্ত্ব"
                },
                {
                  "id": "bn-PT-g6",
                  "title": "অপপ্রয়োগ ও শুদ্ধ প্রয়োগ"
                }
              ]
            },
            {
              "id": "bn-PT-nirmiti",
              "title": "নির্মিতি",
              "paper": "2nd",
              "children": [
                {
                  "id": "bn-PT-n1",
                  "title": "পারিভাষিক শব্দ"
                },
                {
                  "id": "bn-PT-n2",
                  "title": "অনুবাদ (ইংরেজি থেকে বাংলা)"
                },
                {
                  "id": "bn-PT-n3",
                  "title": "দিনলিপি"
                },
                {
                  "id": "bn-PT-n4",
                  "title": "ভাষণ"
                },
                {
                  "id": "bn-PT-n5",
                  "title": "অভিজ্ঞতা বর্ণন"
                },
                {
                  "id": "bn-PT-n6",
                  "title": "প্রতিবেদন"
                },
                {
                  "id": "bn-PT-n7",
                  "title": "বৈদ্যুতিন চিঠি/পত্র লিখন"
                },
                {
                  "id": "bn-PT-n8",
                  "title": "ক্ষুদে বার্তা"
                },
                {
                  "id": "bn-PT-n9",
                  "title": "আবেদনপত্র"
                },
                {
                  "id": "bn-PT-n10",
                  "title": "ভাবসম্প্রসারণ/সারাংশ/সারমর্ম"
                },
                {
                  "id": "bn-PT-n11",
                  "title": "ক্ষুদে গল্প"
                },
                {
                  "id": "bn-PT-n12",
                  "title": "সংলাপ"
                },
                {
                  "id": "bn-PT-n13",
                  "title": "প্রবন্ধ-নিবন্ধ"
                }
              ]
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "bn-PT-g4",
                "bn-PT-n9",
                "bn-PT-n7"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "bn-PT-g5",
                "bn-PT-n6",
                "bn-PT-n7"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "TT": {
          "year": 2,
          "exam_marks": {
            "p1": 100,
            "p2": 100
          },
          "topics": [
            {
              "id": "bn-TT-p1",
              "title": "প্রথম পত্র: প্রথম বর্ষের সব গদ্য/পদ্য/উপন্যাস/নাটক",
              "paper": "1st"
            },
            {
              "id": "bn-TT-p2",
              "title": "দ্বিতীয় পত্র: PT-এর সব বিষয়",
              "paper": "2nd"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "bn-PT-g2",
                "bn-PT-n3"
              ],
              "cq": 10,
              "short": 10,
              "note": "ব্যাকরণিক শব্দশ্রেণি; সারাংশ/সারমর্ম/ভাবসম্প্রসারণ"
            },
            {
              "no": 2,
              "topics": [
                "bn-PT-g6",
                "bn-PT-n11",
                "bn-PT-n12"
              ],
              "cq": 10,
              "short": 10,
              "note": "অপপ্রয়োগ ও শুদ্ধ প্রয়োগ; সংলাপ/ক্ষুদে গল্প"
            }
          ]
        }
      }
    },
    {
      "id": "english",
      "name": "English",
      "papers": [
        "1st",
        "2nd"
      ],
      "terms": {
        "HY": {
          "year": 1,
          "topics": [
            {
              "id": "en-HY-eft",
              "title": "English for Today",
              "children": [
                {
                  "id": "en-HY-u8",
                  "title": "Unit 8: Relationships"
                },
                {
                  "id": "en-HY-u10",
                  "title": "Unit 10: Lifestyle"
                },
                {
                  "id": "en-HY-u6",
                  "title": "Unit 6: Dreams"
                },
                {
                  "id": "en-HY-u9",
                  "title": "Unit 9: Adolescence"
                },
                {
                  "id": "en-HY-u11",
                  "title": "Unit 11: Peace and Conflict"
                },
                {
                  "id": "en-HY-u12",
                  "title": "Unit 12: Environment and Nature"
                }
              ]
            },
            {
              "id": "en-HY-gram",
              "title": "Grammar",
              "children": [
                {
                  "id": "en-HY-g1",
                  "title": "Use of modifiers (pre/post)"
                },
                {
                  "id": "en-HY-g2",
                  "title": "Use of verb (regular/irregular, finite, transitive, infinitive, gerund, participle, modal)"
                },
                {
                  "id": "en-HY-g3",
                  "title": "Tense"
                },
                {
                  "id": "en-HY-g4",
                  "title": "Subject-verb agreement"
                },
                {
                  "id": "en-HY-g5",
                  "title": "Conditional sentences"
                }
              ]
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "en-HY-eft"
              ],
              "format": "Graph chart; gap filling without clues; short notes",
              "marks": 20
            },
            {
              "no": 2,
              "topics": [
                "en-HY-eft"
              ],
              "format": "Theme writing; completing stories",
              "marks": 20
            }
          ]
        },
        "YF": {
          "year": 1,
          "topics": [
            {
              "id": "en-YF-eft",
              "title": "English for Today",
              "children": [
                {
                  "id": "en-YF-u4",
                  "title": "Unit 4: History"
                },
                {
                  "id": "en-YF-u1",
                  "title": "Unit 1: Education and Life"
                },
                {
                  "id": "en-YF-u7",
                  "title": "Unit 7: Youthful Achievers"
                },
                {
                  "id": "en-YF-u3",
                  "title": "Unit 3: Myths and Literature"
                },
                {
                  "id": "en-YF-u2",
                  "title": "Unit 2: Art and Craft"
                },
                {
                  "id": "en-YF-u5",
                  "title": "Unit 5: Human Rights"
                }
              ]
            },
            {
              "id": "en-YF-gram",
              "title": "Grammar: Synonyms and antonyms"
            }
          ],
          "includes_all_of": [
            "HY"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "en-YF-eft"
              ],
              "format": "Summary 8; paragraph 8; short note 4",
              "marks": 20
            },
            {
              "no": 2,
              "topics": [
                "en-YF-eft"
              ],
              "format": "Cloze test without clues 10; theme/answering questions 10",
              "marks": 20
            }
          ]
        },
        "PT": {
          "year": 2,
          "topics": [
            {
              "id": "en-PT-gram",
              "title": "Grammar",
              "children": [
                {
                  "id": "en-PT-g1",
                  "title": "Gap filling with clues; introductory there/it; special uses"
                },
                {
                  "id": "en-PT-g2",
                  "title": "Completing sentences: conditionals, clauses, phrases"
                },
                {
                  "id": "en-PT-g3",
                  "title": "Articles"
                },
                {
                  "id": "en-PT-g4",
                  "title": "Changing sentences: types, components, degree, voice"
                },
                {
                  "id": "en-PT-g5",
                  "title": "Prepositions"
                },
                {
                  "id": "en-PT-g6",
                  "title": "Pronouns and references"
                },
                {
                  "id": "en-PT-g7",
                  "title": "Sentence connectors"
                },
                {
                  "id": "en-PT-g8",
                  "title": "Verb review, tense, SV agreement, conditionals"
                }
              ]
            },
            {
              "id": "en-PT-comp",
              "title": "Composition: formal letter/e-mail/CV, newspaper report, paragraph, free writing"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "en-PT-g2",
                "en-PT-g6"
              ],
              "format": "Completing sentences/paragraph; modifiers/pronoun reference",
              "marks": 20
            },
            {
              "no": 2,
              "topics": [
                "en-PT-g4",
                "en-PT-g7",
                "en-PT-comp"
              ],
              "format": "Transformation of sentences; report writing/connectors",
              "marks": 20
            }
          ]
        },
        "TT": {
          "year": 2,
          "topics": [
            {
              "id": "en-TT-gram",
              "title": "Grammar",
              "children": [
                {
                  "id": "en-TT-g1",
                  "title": "Narration (direct/indirect)"
                },
                {
                  "id": "en-TT-g2",
                  "title": "Punctuation"
                },
                {
                  "id": "en-TT-g3",
                  "title": "Prepositions"
                },
                {
                  "id": "en-TT-g4",
                  "title": "Synonyms and antonyms"
                },
                {
                  "id": "en-TT-g5",
                  "title": "Revision of Pre-Test topics"
                }
              ]
            },
            {
              "id": "en-TT-comp",
              "title": "Composition (same as Pre-Test)"
            }
          ],
          "includes_all_of": [
            "PT"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "en-TT-g1",
                "en-TT-comp"
              ],
              "marks": 20,
              "format": "Narration; paragraph/formal letter"
            },
            {
              "no": 2,
              "topics": [
                "en-TT-g5",
                "en-TT-comp"
              ],
              "marks": 20,
              "format": "Modifiers; right form of verbs; report writing"
            }
          ]
        }
      }
    },
    {
      "id": "hmath",
      "name": "Higher Mathematics",
      "papers": [
        "1st",
        "2nd"
      ],
      "terms": {
        "HY": {
          "year": 1,
          "topics": [
            {
              "id": "hm-1st-1",
              "title": "Chapter 1: Matrix and Determinant",
              "chapter": 1,
              "paper": "1st"
            },
            {
              "id": "hm-1st-2",
              "title": "Chapter 2: Vector",
              "chapter": 2,
              "paper": "1st"
            },
            {
              "id": "hm-1st-3",
              "title": "Chapter 3: Straight Line",
              "chapter": 3,
              "paper": "1st"
            },
            {
              "id": "hm-1st-5",
              "title": "Chapter 5: Permutation and Combination",
              "chapter": 5,
              "paper": "1st"
            },
            {
              "id": "hm-1st-6",
              "title": "Chapter 6: Trigonometric Ratios",
              "chapter": 6,
              "paper": "1st"
            },
            {
              "id": "hm-1st-7",
              "title": "Chapter 7: Trigonometric Ratios of Associated Angles",
              "chapter": 7,
              "paper": "1st"
            },
            {
              "id": "hm-1st-9",
              "title": "Chapter 9: Differentiation",
              "chapter": 9,
              "paper": "1st"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "hm-1st-1",
                "hm-1st-5"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "hm-1st-6",
                "hm-1st-7"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "YF": {
          "year": 1,
          "topics": [
            {
              "id": "hm-1st-4",
              "title": "Chapter 4: Circle",
              "chapter": 4,
              "paper": "1st"
            },
            {
              "id": "hm-1st-8",
              "title": "Chapter 8: Function",
              "chapter": 8,
              "paper": "1st"
            },
            {
              "id": "hm-1st-10",
              "title": "Chapter 10: Integration",
              "chapter": 10,
              "paper": "1st"
            }
          ],
          "includes_all_of": [
            "HY"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "hm-1st-4"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "hm-1st-10"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "PT": {
          "year": 2,
          "topics": [
            {
              "id": "hm-2nd-1",
              "title": "Chapter 1: Real Numbers & Inequalities",
              "chapter": 1,
              "paper": "2nd"
            },
            {
              "id": "hm-2nd-2",
              "title": "Chapter 2: Linear Programming",
              "chapter": 2,
              "paper": "2nd"
            },
            {
              "id": "hm-2nd-3",
              "title": "Chapter 3: Complex Numbers",
              "chapter": 3,
              "paper": "2nd"
            },
            {
              "id": "hm-2nd-6",
              "title": "Chapter 6: Conics",
              "chapter": 6,
              "paper": "2nd"
            },
            {
              "id": "hm-2nd-7",
              "title": "Chapter 7: Inverse Trigonometric Functions & Trigonometric Equations",
              "chapter": 7,
              "paper": "2nd"
            },
            {
              "id": "hm-2nd-8",
              "title": "Chapter 8: Statics",
              "chapter": 8,
              "paper": "2nd"
            },
            {
              "id": "hm-2nd-10",
              "title": "Chapter 10: Measures of Dispersion & Probability",
              "chapter": 10,
              "paper": "2nd"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "hm-2nd-1",
                "hm-2nd-2"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "hm-2nd-3",
                "hm-2nd-6"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "TT": {
          "year": 2,
          "topics": [
            {
              "id": "hm-2nd-4",
              "title": "Chapter 4: Polynomial & Polynomial Equations",
              "chapter": 4,
              "paper": "2nd"
            },
            {
              "id": "hm-2nd-5",
              "title": "Chapter 5: Binomial Expansions",
              "chapter": 5,
              "paper": "2nd"
            },
            {
              "id": "hm-2nd-9",
              "title": "Chapter 9: Motion of Particles in a Plane",
              "chapter": 9,
              "paper": "2nd"
            }
          ],
          "includes_all_of": [
            "HY",
            "YF",
            "PT"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "hm-2nd-5",
                "hm-2nd-6"
              ],
              "cq": 10,
              "short": 10,
              "note": "Ch 6 is a Pre-Test chapter, revised"
            },
            {
              "no": 2,
              "topics": [
                "hm-2nd-9"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        }
      }
    },
    {
      "id": "biology",
      "name": "Biology",
      "papers": [
        "1st",
        "2nd"
      ],
      "terms": {
        "HY": {
          "year": 1,
          "topics": [
            {
              "id": "bio-1st-1",
              "title": "Chapter 1: Cell & Cell Structure",
              "chapter": 1,
              "paper": "1st"
            },
            {
              "id": "bio-1st-2",
              "title": "Chapter 2: Cell Division",
              "chapter": 2,
              "paper": "1st"
            },
            {
              "id": "bio-1st-3",
              "title": "Chapter 3: Cell Chemistry",
              "chapter": 3,
              "paper": "1st"
            },
            {
              "id": "bio-1st-10",
              "title": "Chapter 10: Plant Reproduction",
              "chapter": 10,
              "paper": "1st"
            },
            {
              "id": "bio-1st-12",
              "title": "Chapter 12: Environment, Distribution & Conservation of Organisms",
              "chapter": 12,
              "paper": "1st"
            },
            {
              "id": "bio-2nd-1",
              "title": "Chapter 1: Animal Diversity and Taxonomy",
              "chapter": 1,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-2",
              "title": "Chapter 2: Rohu Fish & Grasshopper",
              "chapter": 2,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-12",
              "title": "Chapter 12: Animal Behaviour",
              "chapter": 12,
              "paper": "2nd"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "bio-1st-1",
                "bio-2nd-2"
              ],
              "note": "Rohu fish only",
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "bio-1st-3",
                "bio-2nd-1"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "YF": {
          "year": 1,
          "topics": [
            {
              "id": "bio-1st-4",
              "title": "Chapter 4: Micro-organisms",
              "chapter": 4,
              "paper": "1st"
            },
            {
              "id": "bio-1st-5",
              "title": "Chapter 5: Algae & Fungi",
              "chapter": 5,
              "paper": "1st"
            },
            {
              "id": "bio-1st-6",
              "title": "Chapter 6: Bryophyta & Pteridophyta",
              "chapter": 6,
              "paper": "1st"
            },
            {
              "id": "bio-1st-7",
              "title": "Chapter 7: Gymnosperm & Angiosperm",
              "chapter": 7,
              "paper": "1st"
            },
            {
              "id": "bio-1st-9",
              "title": "Chapter 9: Plant Physiology",
              "chapter": 9,
              "paper": "1st"
            },
            {
              "id": "bio-2nd-2h",
              "title": "Second Paper Ch 2: Hydra",
              "chapter": 2,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-11",
              "title": "Second Paper Ch 11: Genetics",
              "chapter": 11,
              "paper": "2nd"
            }
          ],
          "includes_all_of": [
            "HY"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "bio-1st-4",
                "bio-1st-5",
                "bio-1st-6",
                "bio-1st-7",
                "bio-2nd-2h"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "bio-1st-9",
                "bio-2nd-11"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "PT": {
          "year": 2,
          "topics": [
            {
              "id": "bio-1st-8",
              "title": "Chapter 8: Tissue & Tissue System",
              "chapter": 8,
              "paper": "1st"
            },
            {
              "id": "bio-1st-11",
              "title": "Chapter 11: Biotechnology",
              "chapter": 11,
              "paper": "1st"
            },
            {
              "id": "bio-2nd-3",
              "title": "Chapter 3: Digestion and Absorption",
              "chapter": 3,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-4",
              "title": "Chapter 4: Blood & Blood Circulation",
              "chapter": 4,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-5",
              "title": "Chapter 5: Respiration & Respiratory System",
              "chapter": 5,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-6",
              "title": "Chapter 6: Excretory System",
              "chapter": 6,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-7",
              "title": "Chapter 7: Locomotion & Movement",
              "chapter": 7,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-8",
              "title": "Chapter 8: Coordination & Control",
              "chapter": 8,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-9",
              "title": "Chapter 9: Continuation of Human Life",
              "chapter": 9,
              "paper": "2nd"
            },
            {
              "id": "bio-2nd-10",
              "title": "Chapter 10: Immunity",
              "chapter": 10,
              "paper": "2nd"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "bio-1st-8",
                "bio-2nd-3",
                "bio-2nd-4"
              ],
              "note": "includes 2nd paper ch 2",
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "bio-2nd-5",
                "bio-2nd-6",
                "bio-1st-11"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "TT": {
          "year": 2,
          "topics": [
            {
              "id": "bio-TT-1",
              "title": "First Paper: all chapters",
              "paper": "1st"
            },
            {
              "id": "bio-TT-2",
              "title": "Second Paper: all chapters",
              "paper": "2nd"
            }
          ],
          "cts": []
        }
      }
    },
    {
      "id": "chemistry",
      "name": "Chemistry",
      "papers": [
        "1st",
        "2nd"
      ],
      "terms": {
        "HY": {
          "year": 1,
          "topics": [
            {
              "id": "chem-1st-1",
              "title": "1st Paper Ch 1: Safe Use of Laboratory"
            },
            {
              "id": "chem-1st-2",
              "title": "1st Paper Ch 2: Qualitative Chemistry"
            },
            {
              "id": "chem-2nd-1",
              "title": "2nd Paper Ch 1: Environmental Chemistry"
            },
            {
              "id": "chem-2nd-3t",
              "title": "2nd Paper Ch 3: Quantitative Chemistry (titration part)"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "chem-1st-2"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "chem-2nd-1"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "YF": {
          "year": 1,
          "topics": [
            {
              "id": "chem-1st-3",
              "title": "1st Paper Ch 3: Periodic Properties & Chemical Bonding"
            },
            {
              "id": "chem-1st-4",
              "title": "1st Paper Ch 4: Chemical Changes"
            }
          ],
          "includes_all_of": [
            "HY"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "chem-1st-3"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "chem-1st-4"
              ],
              "cq": 10,
              "short": 10
            }
          ],
          "note": "OCR also lists Ch 1-2 under YF; treat as revision"
        },
        "PT": {
          "year": 2,
          "topics": [
            {
              "id": "chem-2nd-2",
              "title": "2nd Paper Ch 2: Organic Chemistry"
            },
            {
              "id": "chem-2nd-3r",
              "title": "2nd Paper Ch 3: Quantitative Chemistry (oxidation-reduction part)"
            },
            {
              "id": "chem-1st-5",
              "title": "1st Paper Ch 5: Application Oriented Chemistry"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "chem-2nd-3r"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "chem-2nd-2"
              ],
              "note": "partial",
              "cq": 10,
              "short": 10
            }
          ]
        },
        "TT": {
          "year": 2,
          "topics": [
            {
              "id": "chem-TT",
              "title": "2nd Paper: all chapters (Ch 4 partial in CT-2)"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "chem-2nd-2"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "chem-TT"
              ],
              "note": "2nd Paper Ch 4 (partial)",
              "cq": 10,
              "short": 10
            }
          ]
        }
      }
    },
    {
      "id": "physics",
      "name": "Physics",
      "papers": [
        "1st",
        "2nd"
      ],
      "terms": {
        "HY": {
          "year": 1,
          "topics": [
            {
              "id": "phy-1st-1",
              "title": "Chapter 1: Physical World and Measurement",
              "chapter": 1,
              "paper": "1st"
            },
            {
              "id": "phy-1st-2",
              "title": "Chapter 2: Vector",
              "chapter": 2,
              "paper": "1st"
            },
            {
              "id": "phy-1st-3",
              "title": "Chapter 3: Dynamics",
              "chapter": 3,
              "paper": "1st"
            },
            {
              "id": "phy-1st-4",
              "title": "Chapter 4: Newtonian Mechanics",
              "chapter": 4,
              "paper": "1st"
            },
            {
              "id": "phy-1st-5",
              "title": "Chapter 5: Work, Energy and Power",
              "chapter": 5,
              "paper": "1st"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "phy-1st-1",
                "phy-1st-2"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "phy-1st-3",
                "phy-1st-4"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 3,
              "topics": [
                "phy-1st-5"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "YF": {
          "year": 1,
          "topics": [
            {
              "id": "phy-1st-6",
              "title": "Chapter 6: Gravitation and Gravity",
              "chapter": 6,
              "paper": "1st"
            },
            {
              "id": "phy-1st-7",
              "title": "Chapter 7: Structural Properties of Matter",
              "chapter": 7,
              "paper": "1st"
            },
            {
              "id": "phy-1st-8",
              "title": "Chapter 8: Periodic Motion",
              "chapter": 8,
              "paper": "1st"
            },
            {
              "id": "phy-1st-9",
              "title": "Chapter 9: Waves",
              "chapter": 9,
              "paper": "1st"
            },
            {
              "id": "phy-1st-10",
              "title": "Chapter 10: Ideal Gas and Kinetic Theory of Gases",
              "chapter": 10,
              "paper": "1st"
            }
          ],
          "includes_all_of": [
            "HY"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "phy-1st-6"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "phy-1st-7"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 3,
              "topics": [
                "phy-1st-8"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "PT": {
          "year": 2,
          "topics": [
            {
              "id": "phy-2nd-1",
              "title": "Chapter 1: Thermodynamics",
              "chapter": 1,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-2",
              "title": "Chapter 2: Static Electricity",
              "chapter": 2,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-3",
              "title": "Chapter 3: Current Electricity",
              "chapter": 3,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-4",
              "title": "Chapter 4: Magnetic Effect of Current and Magnetism",
              "chapter": 4,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-5",
              "title": "Chapter 5: Electromagnetic Induction and Alternating Current",
              "chapter": 5,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-6",
              "title": "Chapter 6: Geometrical Optics",
              "chapter": 6,
              "paper": "2nd"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "phy-2nd-1",
                "phy-2nd-2"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "phy-2nd-3",
                "phy-2nd-4"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "TT": {
          "year": 2,
          "topics": [
            {
              "id": "phy-2nd-7",
              "title": "Chapter 7: Physical Optics",
              "chapter": 7,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-8",
              "title": "Chapter 8: Introduction to Modern Physics",
              "chapter": 8,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-9",
              "title": "Chapter 9: Atomic Model and Nuclear Physics",
              "chapter": 9,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-10",
              "title": "Chapter 10: Semiconductor and Electronics",
              "chapter": 10,
              "paper": "2nd"
            },
            {
              "id": "phy-2nd-11",
              "title": "Chapter 11: Astrophysics",
              "chapter": 11,
              "paper": "2nd"
            }
          ],
          "includes_all_of": [
            "PT"
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "phy-2nd-7",
                "phy-2nd-8"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "phy-2nd-9",
                "phy-2nd-10"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        }
      }
    },
    {
      "id": "ict",
      "name": "ICT",
      "papers": [
        "1st"
      ],
      "terms": {
        "HY": {
          "year": 1,
          "topics": [
            {
              "id": "ict-1st-1",
              "title": "Chapter 1: ICT: World & Bangladesh Perspective",
              "chapter": 1,
              "paper": "1st"
            },
            {
              "id": "ict-1st-3a",
              "title": "Chapter 3: Number Systems (3.1)",
              "chapter": 3,
              "paper": "1st"
            },
            {
              "id": "ict-1st-3b",
              "title": "Chapter 3: Digital Devices (3.2)",
              "chapter": 3,
              "paper": "1st"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "ict-1st-1",
                "ict-1st-3a"
              ],
              "note": "Chapter 1 (1st half), 3.1",
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "ict-1st-3b",
                "ict-1st-1"
              ],
              "note": "Chapter 3.2, Chapter 1 (2nd half)",
              "cq": 10,
              "short": 10
            }
          ]
        },
        "YF": {
          "year": 1,
          "includes_all_of": [
            "HY"
          ],
          "topics": [
            {
              "id": "ict-1st-2",
              "title": "Chapter 2: Communication Systems & Networking",
              "chapter": 2,
              "paper": "1st"
            },
            {
              "id": "ict-1st-4",
              "title": "Chapter 4: Introduction to Web Design & HTML",
              "chapter": 4,
              "paper": "1st"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "ict-1st-2"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "ict-1st-4"
              ],
              "cq": 10,
              "short": 10
            }
          ],
          "note": "Also some chapters from the Half-Yearly exam"
        },
        "PT": {
          "year": 2,
          "topics": [
            {
              "id": "ict-2nd-5",
              "title": "Chapter 5: Programming Language",
              "chapter": 5,
              "paper": "2nd"
            },
            {
              "id": "ict-2nd-6",
              "title": "Chapter 6: Database Management System",
              "chapter": 6,
              "paper": "2nd"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "ict-2nd-5"
              ],
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "ict-2nd-6"
              ],
              "cq": 10,
              "short": 10
            }
          ]
        },
        "TT": {
          "year": 2,
          "includes_all_of": [
            "HY",
            "YF",
            "PT"
          ],
          "topics": [
            {
              "id": "ict-TT",
              "title": "Full book: all chapters (Half-Yearly + Year Final + Pre-Test)"
            }
          ],
          "cts": [
            {
              "no": 1,
              "topics": [
                "ict-1st-3a",
                "ict-1st-3b",
                "ict-1st-4"
              ],
              "note": "Chapter 3, 4",
              "cq": 10,
              "short": 10
            },
            {
              "no": 2,
              "topics": [
                "ict-2nd-5",
                "ict-2nd-6"
              ],
              "note": "Chapter 5, 6",
              "cq": 10,
              "short": 10
            }
          ],
          "note": "Full book (Board standard pattern)"
        }
      }
    }
  ]
};

/** Term keys in syllabus order. */
export const TERMS: TermKey[] = ['HY', 'YF', 'PT', 'TT'];

/** Display names per term (= D.terms). */
export const TN: Record<TermKey, string> = D.terms;

/** Subjects in syllabus order (= D.subjects). */
export const subs: SubjectData[] = D.subjects;

/** Flattened topic nodes keyed by topic id. */
export const T: Record<string, TopicNode> = {};

/** Top-level topic ids per `${sid}${term}` (no separator, exactly like the original). */
export const roots: Record<string, string[]> = {};

/** Every exam in the original order: per subject, per term: CTs first, then the EX exam. */
export const exams: Exam[] = [];

/**
 * Recursive walk that flattens RawTopic into T; paper is inherited, parent is the owning topic id.
 * `paper` stays optional (the original leaves it undefined for root topics that do not declare one);
 * `parent` is normalised to null for roots, matching the TopicNode type. The original leaves the
 * `parent` key absent on roots (undefined), which indexes T identically to null in crumbOf.
 */
function walk(t: RawTopic, sid: string, term: TermKey, year: YearKey, paper?: string, parent?: string | null): void {
  const p = t.paper || paper;
  T[t.id] = {
    id: t.id,
    title: t.title,
    sid,
    term,
    year,
    ...(p !== undefined ? { paper: p } : {}),
    parent: parent ?? null,
    kids: (t.children || []).map(c => c.id),
  };
  (t.children || []).forEach(c => walk(c, sid, term, year, p, t.id));
}

/** Leaf topic ids under `id` (recursive; `[id]` when the node has no children). */
export function leaves(id: string): string[] {
  const k = T[id].kids;
  return k.length ? k.flatMap(leaves) : [id];
}

/** Order-preserving de-duplication. */
export function uniq<T>(a: T[]): T[] {
  return [...new Set(a)];
}

subs.forEach(s => {
  TERMS.forEach(k => {
    const v = s.terms[k];
    if (!v) return;
    v.topics.forEach(t => walk(t, s.id, k, v.year));
    roots[s.id + k] = v.topics.map(t => t.id);
  });
  TERMS.forEach(k => {
    const v = s.terms[k];
    if (!v) return;
    (v.cts || []).forEach((c: CtData) => exams.push({
      sid: s.id,
      term: k,
      kind: 'CT',
      label: 'CT-' + c.no,
      ids: uniq(c.topics.flatMap(leaves)),
      note: [c.note, c.format, c.marks ? c.marks + ' marks' : '', c.cq ? 'CQ ' + c.cq + ' · short ' + c.short : ''].filter(Boolean).join(' · '),
    }));
    const inc: TermKey[] = [k, ...(v.includes_all_of || [])];
    exams.push({
      sid: s.id,
      term: k,
      kind: 'EX',
      label: 'Exam',
      ids: uniq(inc.flatMap(x => (roots[s.id + x] || []).flatMap(leaves))),
      note: inc.length > 1 ? 'Includes ' + inc.map(x => TN[x]).join(' + ') : '',
    });
  });
});

/** `<term> <label>` strings per leaf id, from all CT exams (insertion order preserved). */
export const ctOf: Record<string, string[]> = {};
exams.filter(e => e.kind === 'CT').forEach(e => e.ids.forEach(l => (ctOf[l] = ctOf[l] || []).push(e.term + ' ' + e.label)));

/** Equivalent of the original `chips(id)` but returning chip strings (e.g. 'HY CT-1') instead of HTML. */
export function chipList(id: string): string[] {
  return uniq(leaves(id).flatMap(l => ctOf[l] || []));
}

/** Subject display name without the Bangla parenthetical; falls back to the id when unknown. */
export function subjName(id: string): string {
  const s = subs.find(x => x.id === id);
  return s ? s.name.split(' (')[0] : id;
}

export const YEARS: Record<YearKey, string> = { 1: 'Year 1 (Class XI)', 2: 'Year 2 (Class XII)' };

/** Subject theme colours (and emoji icon) — exact values from the original line 73. */
export const SS: Record<string, SubjectStyle> = {
  bangla: { c: '#f43f5e', on: '#fff', i: '📜' },
  english: { c: '#a855f7', on: '#fff', i: '🗣️' },
  hmath: { c: '#fbbf24', on: '#1a1400', i: '♾️' },
  biology: { c: '#14b8a6', on: '#00201c', i: '🧬' },
  chemistry: { c: '#a3e635', on: '#142000', i: '⚗️' },
  physics: { c: '#3b82f6', on: '#fff', i: '⚡' },
  ict: { c: '#ec4899', on: '#fff', i: '💻' },
};

/** Term theme colours — exact values from the original line 74. */
export const TS: Record<TermKey, ThemeStyle> = {
  HY: { c: '#f97316', on: '#1f0d00' },
  YF: { c: '#ef4444', on: '#fff' },
  PT: { c: '#8b5cf6', on: '#fff' },
  TT: { c: '#06b6d4', on: '#001a1f' },
};

/** Year theme colours — exact values from the original line 75. */
export const YS: Record<YearKey, ThemeStyle> = {
  1: { c: '#22d3ee', on: '#001a1f' },
  2: { c: '#f472b6', on: '#2a0014' },
};

/** Terms a subject has in a given year, in TERMS order (original line 101). */
export function termsOfYear(sid: string, y: YearKey): TermKey[] {
  return TERMS.filter(k => {
    const v = subs.find(s => s.id === sid)?.terms[k];
    return Boolean(v) && v!.year === y;
  });
}

/** Total number of leaf topics covered by the given ids. */
export function countLeaves(ids: string[]): number {
  return ids.flatMap(leaves).length;
}

/** Completion percentage (0-100) of the leaf topics covered by `ids`, given a done map (original `pct`). */
export function pctOf(ids: string[], done: DoneMap): number {
  const l = ids.flatMap(leaves);
  return l.length ? Math.round(100 * l.filter(x => done[x]).length / l.length) : 0;
}
