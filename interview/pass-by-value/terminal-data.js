window.TRANSCRIPT_TERMINAL={
  "JAVA-INT-001-006": [
    [
      "command",
      "$ cd primitive"
    ],
    [
      "command",
      "$ javac --release 17 PrimitiveProof.java"
    ],
    [
      "note",
      "Success (exit 0); PrimitiveProof.class generated. No compiler output."
    ]
  ],
  "JAVA-INT-001-007": [
    [
      "command",
      "$ java PrimitiveProof"
    ],
    [
      "output",
      "before=10"
    ],
    [
      "output",
      "inside=50"
    ],
    [
      "output",
      "after=10"
    ],
    [
      "note",
      "Exit 0; explicit assertion passed."
    ]
  ],
  "JAVA-INT-001-014": [
    [
      "command",
      "$ cd ../mutation"
    ],
    [
      "command",
      "$ javac --release 17 MutationProof.java"
    ],
    [
      "note",
      "Success (exit 0); MutationProof.class and MutationProof$Box.class generated."
    ]
  ],
  "JAVA-INT-001-015": [
    [
      "command",
      "$ java MutationProof"
    ],
    [
      "output",
      "before=10"
    ],
    [
      "output",
      "inside=50"
    ],
    [
      "output",
      "after=50"
    ],
    [
      "note",
      "Exit 0; explicit assertion passed."
    ]
  ],
  "JAVA-INT-001-022": [
    [
      "command",
      "$ cd ../reassignment"
    ],
    [
      "command",
      "$ javac --release 17 ReassignmentProof.java"
    ],
    [
      "note",
      "Success (exit 0); ReassignmentProof.class and ReassignmentProof$Box.class generated."
    ]
  ],
  "JAVA-INT-001-023": [
    [
      "command",
      "$ java ReassignmentProof"
    ],
    [
      "output",
      "before=10"
    ],
    [
      "output",
      "inside=50"
    ],
    [
      "output",
      "after=10"
    ],
    [
      "output",
      "same object=true"
    ],
    [
      "note",
      "Exit 0; explicit assertion passed."
    ]
  ]
};
