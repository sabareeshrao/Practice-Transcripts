window.DEEPRESEARCH_DATA={
  "revision": "java-interview-001-v1",
  "palette": {
    "Primitive value": "#8aa9ef",
    "Object mutation": "#65c9a8",
    "Reference reassignment": "#efb675",
    "Conclusion": "#d2a1e6"
  },
  "descriptions": {
    "Primitive value": "A copied primitive parameter cannot change the caller's variable.",
    "Object mutation": "Two copied references can reach the same mutable object.",
    "Reference reassignment": "Rebinding a parameter cannot rebind the caller's variable.",
    "Conclusion": "Compare the three observed results."
  },
  "layerPalette": {
    "Java source": "#75c2a5",
    "Terminal commands": "#e6bd72",
    "Concept notes": "#a3d5ef"
  },
  "layerDescriptions": {
    "Java source": "Independent executable Java experiment.",
    "Terminal commands": "Locally verified compile and run replay.",
    "Concept notes": "Interview synthesis."
  },
  "manifest": {
    "primitive/PrimitiveProof.java": {
      "primary": "Primitive value",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Declare the experiment class",
          "domain": "Primitive value",
          "kind": "type",
          "comment": "మొదటి experiment లో ఒక int variable ని method కి పంపించి, method లో దాని value మార్చబోతున్నాం. దాని కోసం PrimitiveProof అనే separate class create చేస్తున్నాం. చివరికి caller లో ఉన్న original number మారిందా లేదా అనేది మనం output ద్వారా check చేస్తాం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-001"
        },
        {
          "start": 2,
          "end": 5,
          "name": "Define the parameter and change its value",
          "domain": "Primitive value",
          "kind": "method",
          "comment": "modify method కి int value అనే parameter ఉంది. మనం దీనిలో value = 50 అని assign చేస్తున్నాం. ఇక్కడ parameter అనేది method కి చెందిన local variable. దాని value print చేస్తే method లో assignment నిజంగా జరిగిందని తెలుస్తుంది. కానీ caller లో variable మారిందా అనేది ఇంకా check చేయాలి.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-002"
        },
        {
          "start": 6,
          "end": 8,
          "name": "Initialize the caller's variable",
          "domain": "Primitive value",
          "kind": "method",
          "comment": "ఇప్పుడు main method లో number అనే variable create చేసి 10 assign చేస్తున్నాం. Method call కి ముందు before=10 print చేస్తాం. ఇలా baseline output ఉంటే తర్వాత జరిగే change ని compare చేయడం సులభం. number, value రెండు వేర్వేరు variable names మాత్రమే కాదు; వేర్వేరు method contexts లో ఉంటాయి.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-003"
        },
        {
          "start": 9,
          "end": 10,
          "name": "Call modify and inspect the original",
          "domain": "Primitive value",
          "kind": "initializer",
          "comment": "ఇక్కడ number ని modify method కి పంపిస్తున్నాం. Java ఆ int లో ఉన్న 10 ని copy చేసి parameter value కి ఇస్తుంది. modify లో value 50 అయినా main లో number 10 గానే ఉంటుంది. Call పూర్తయ్యాక after output ద్వారా దీన్ని observe చేద్దాం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-004"
        },
        {
          "start": 11,
          "end": 13,
          "name": "Assert the caller's value and close the class",
          "domain": "Primitive value",
          "kind": "declaration",
          "comment": "Output చూడడంతో పాటు ఒక automatic check కూడా పెడదాం. number 10 కాకపోతే AssertionError throw చేస్తాం. ఈ check కి -ea flag అవసరం లేదు, ఎందుకంటే మనం if condition ద్వారా explicit గా error throw చేస్తున్నాం. ఇప్పుడు పూర్తి program compile చేయడానికి సిద్ధంగా ఉంది.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-005"
        }
      ]
    },
    "primitive/Terminal.txt": {
      "primary": "Primitive value",
      "layer": "Terminal commands",
      "blocks": [
        {
          "start": 1,
          "end": 2,
          "name": "Compile the primitive experiment",
          "domain": "Primitive value",
          "kind": "config",
          "comment": "ఇప్పుడు proof folder లో primitive directory కి వెళ్లి javac run చేద్దాం. --release 17 వల్ల Java 17 compatible class file generate అవుతుంది. Compilation success అయితే సాధారణంగా terminal output ఉండదు. ఇప్పుడు మన source valid అని నిర్ధారణ అయ్యింది.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Locally verified replay",
          "lessonId": "JAVA-INT-001-006"
        },
        {
          "start": 3,
          "end": 3,
          "name": "Run and observe unchanged primitive",
          "domain": "Primitive value",
          "kind": "config",
          "comment": "ఇప్పుడు output చూడండి: before=10, inside=50, after=10. Method లో assignment నిజంగా జరిగింది, కానీ caller లో number మారలేదు. అంటే original variable కి direct access ఇవ్వలేదు; దాని primitive value copy అయింది. Automatic check కూడా pass అయింది. ఇదే మొదటి evidence.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Locally verified replay",
          "lessonId": "JAVA-INT-001-007"
        }
      ]
    },
    "mutation/MutationProof.java": {
      "primary": "Object mutation",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Declare the second experiment",
          "domain": "Object mutation",
          "kind": "type",
          "comment": "Primitive experiment లో caller value మారలేదు. ఇప్పుడు object ని పంపిస్తే ఏం జరుగుతుందో చూద్దాం. MutationProof అనే independent class create చేస్తున్నాం. ఈసారి int variable బదులు mutable object లో int field ని store చేస్తాం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-008"
        },
        {
          "start": 2,
          "end": 5,
          "name": "Define a mutable Box type",
          "domain": "Object mutation",
          "kind": "type",
          "comment": "Box అనే చిన్న class లో value అనే field ఉంది. Constructor ద్వారా initial value assign చేస్తున్నాం. this.value అనేది object field; కుడి వైపు value constructor parameter. ఒక Box instance create చేసిన తర్వాత field ని మార్చవచ్చు. ఇక్కడ మన focus object mutable గా ఉండటం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-009"
        },
        {
          "start": 6,
          "end": 9,
          "name": "Mutate the object through a parameter",
          "domain": "Object mutation",
          "kind": "method",
          "comment": "mutate method కి Box type parameter copy ఉంది. Java ఇక్కడ object మొత్తాన్ని copy చేయదు. Object ని refer చేసే reference value ని copy చేస్తుంది. అందుకే copy.value = 50 అనేది copy అనే variable ని మార్చడం కాదు; అది refer చేస్తున్న object లో field ని మార్చడం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-010"
        },
        {
          "start": 10,
          "end": 12,
          "name": "Create the caller's object",
          "domain": "Object mutation",
          "kind": "method",
          "comment": "main లో new Box(10) ద్వారా object create చేస్తున్నాం. original అనే reference variable ఆ object ని refer చేస్తుంది. Field value మొదట 10. మనం reference ని method కి పంపినప్పుడు original, copy అనే రెండు variables ఒకే object ని refer చేయగలవు.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-011"
        },
        {
          "start": 13,
          "end": 14,
          "name": "Call mutate and inspect the field",
          "domain": "Object mutation",
          "kind": "initializer",
          "comment": "ఇప్పుడు mutate(original) call చేస్తున్నాం. Parameter copy లో original reference value యొక్క copy ఉంటుంది. రెండు references ఒకే Box object ని చేరతాయి కాబట్టి copy.value ని మార్చినప్పుడు original.value చదివినా కొత్త value కనిపిస్తుంది. ఇది pass-by-reference అనిపించవచ్చు, కానీ నిజంగా మారింది object state మాత్రమే.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-012"
        },
        {
          "start": 15,
          "end": 17,
          "name": "Assert shared mutation and close",
          "domain": "Object mutation",
          "kind": "declaration",
          "comment": "ఇక్కడ original.value 50 ఉండాలని expect చేస్తున్నాం. అది కాకపోతే explicit AssertionError throw చేస్తాం. Primitive experiment లో 10 unchanged గా ఉండాలని check చేశాం; ఈసారి shared object field 50 అవ్వాలని check చేస్తున్నాం. రెండు cases లోనూ Java value copy చేస్తుందనే విషయాన్ని తర్వాతి experiment మరింత స్పష్టంగా చూపిస్తుంది.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-013"
        }
      ]
    },
    "mutation/Terminal.txt": {
      "primary": "Object mutation",
      "layer": "Terminal commands",
      "blocks": [
        {
          "start": 1,
          "end": 2,
          "name": "Compile the object mutation experiment",
          "domain": "Object mutation",
          "kind": "config",
          "comment": "ఇప్పుడు primitive directory నుంచి mutation directory కి మారి రెండో program compile చేస్తున్నాం. Box nested class కాబట్టి compiler main class file తో పాటు MutationProof$Box.class కూడా generate చేస్తుంది. Source file ఒక్కటే ఉన్నా output files ఎక్కువ ఉండొచ్చు.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Locally verified replay",
          "lessonId": "JAVA-INT-001-014"
        },
        {
          "start": 3,
          "end": 3,
          "name": "Run and observe shared object mutation",
          "domain": "Object mutation",
          "kind": "config",
          "comment": "ఈసారి before=10, inside=50, after=50 వచ్చాయి. Caller ద్వారా చదివిన field కూడా 50 అయింది. ఎందుకంటే రెండు reference variables ఒకే object ని refer చేస్తున్నాయి. కానీ method కి original reference variable మీద control ఉందని దీని వల్ల prove కాదు. ఆ difference ని తెలుసుకోవడానికి ఇప్పుడు reference reassignment try చేద్దాం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Locally verified replay",
          "lessonId": "JAVA-INT-001-015"
        }
      ]
    },
    "reassignment/ReassignmentProof.java": {
      "primary": "Reference reassignment",
      "layer": "Java source",
      "blocks": [
        {
          "start": 1,
          "end": 1,
          "name": "Declare the third experiment",
          "domain": "Reference reassignment",
          "kind": "type",
          "comment": "ఇప్పటివరకు object state ని మార్చగలమని చూశాం. అసలు interview లో confusion ఇక్కడే వస్తుంది. Java నిజంగా pass-by-reference అయితే method లో parameter కి కొత్త object assign చేసినప్పుడు caller reference కూడా మారాలి కదా. ఆ idea ని test చేయడానికి మూడో experiment create చేస్తున్నాం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-016"
        },
        {
          "start": 2,
          "end": 5,
          "name": "Define another independent Box",
          "domain": "Reference reassignment",
          "kind": "type",
          "comment": "మళ్లీ Box అనే mutable type ఉపయోగిస్తున్నాం. ఇది ఈ experiment కి మాత్రమే చెందిన nested class. First object కి 10, కొత్త object కి 50 ఇవ్వగలిగేలా constructor ఉంది. రెండు objects ని distinct గా ఉంచితే reference reassignment effect చాలా clear గా కనిపిస్తుంది.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-017"
        },
        {
          "start": 6,
          "end": 9,
          "name": "Reassign the local reference",
          "domain": "Reference reassignment",
          "kind": "method",
          "comment": "ఈసారి copy.value = 50 అని చేయడం లేదు. copy = new Box(50) అని రాస్తున్నాం. కొత్త Box create చేసి దాని reference ని local parameter లో assign చేస్తున్నాం. కాబట్టి copy ఇప్పుడు కొత్త object ని refer చేస్తుంది. మొదటి object field ని మనం touch చేయలేదు. ఇదే mutation, reassignment మధ్య difference.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-018"
        },
        {
          "start": 10,
          "end": 13,
          "name": "Keep the original and an alias",
          "domain": "Reference reassignment",
          "kind": "method",
          "comment": "main లో original అనే reference తో Box(10) create చేస్తున్నాం. alias = original ద్వారా అదే object కి ఇంకో reference తీసుకుంటున్నాం. ఇది object identity check కోసం ఉపయోగపడుతుంది. ఇప్పటికి రెండు variables ఒకే object ని refer చేస్తున్నాయి. Method call తర్వాత కూడా అలాగే ఉంటాయా చూద్దాం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-019"
        },
        {
          "start": 14,
          "end": 16,
          "name": "Call reassign and inspect both value and identity",
          "domain": "Reference reassignment",
          "kind": "initializer",
          "comment": "reassign(original) call చేసిన తర్వాత original.value చదువుతున్నాం. Java copy parameter ని కొత్త object కి rebind చేసింది కానీ main లో original variable మారలేదు. == ద్వారా original, alias ఒకే object ని refer చేస్తున్నాయా check చేస్తున్నాం. true రావడం మన caller reference అలాగే ఉందని చూపిస్తుంది.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-020"
        },
        {
          "start": 17,
          "end": 19,
          "name": "Assert reference and field preservation",
          "domain": "Reference reassignment",
          "kind": "declaration",
          "comment": "ఇప్పుడు రెండు conditions check చేస్తున్నాం: original, alias వేర్వేరు objects ని refer చేస్తే error; లేదా original.value 10 కాకపోయినా error. రెండూ satisfy అయితే caller reference, మొదటి object state అలాగే ఉన్నాయని తెలుస్తుంది. ఇక్కడ original == alias అనేది identity check, object content comparison కాదు.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-021"
        }
      ]
    },
    "reassignment/Terminal.txt": {
      "primary": "Reference reassignment",
      "layer": "Terminal commands",
      "blocks": [
        {
          "start": 1,
          "end": 2,
          "name": "Compile the reassignment experiment",
          "domain": "Reference reassignment",
          "kind": "config",
          "comment": "ఇప్పుడు మూడో program ని compile చేస్తున్నాం. ఇందులో కూడా nested Box class ఉంది కాబట్టి రెండు class files generate అవుతాయి. Source లోని ==, != operators reference identity compare చేయడానికి valid. ఇక మన decisive test run చేద్దాం.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Locally verified replay",
          "lessonId": "JAVA-INT-001-022"
        },
        {
          "start": 3,
          "end": 3,
          "name": "Run and verify caller reference stays unchanged",
          "domain": "Reference reassignment",
          "kind": "config",
          "comment": "Output లో before=10, inside=50, after=10, same object=true వచ్చాయి. Method లో కొత్త object వచ్చింది కానీ caller reference పాత object నే refer చేస్తోంది. అందుకే Java object parameters ని pass-by-reference అని చెప్పడం తప్పు. Copy అయినది reference value; caller variable కాదు. మూడు experiments లోని explicit checks అన్నీ pass అయ్యాయి.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Locally verified replay",
          "lessonId": "JAVA-INT-001-023"
        }
      ]
    },
    "Conclusion.txt": {
      "primary": "Conclusion",
      "layer": "Concept notes",
      "blocks": [
        {
          "start": 1,
          "end": 3,
          "name": "Compare the three observations",
          "domain": "Conclusion",
          "kind": "declaration",
          "comment": "మూడు results ని ఒకేసారి compare చేద్దాం. Primitive లో copied number మారింది. Object mutation లో reference copy ద్వారా shared object field మారింది. Reassignment లో local reference కొత్త object కి మారింది కానీ caller reference అలాగే ఉంది. మూడు cases కి ఒకే rule సరిపోతుంది: Java method argument value ని parameter కి copy చేస్తుంది.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-024"
        },
        {
          "start": 4,
          "end": 7,
          "name": "Deliver the interview answer",
          "domain": "Conclusion",
          "kind": "declaration",
          "comment": "Interview లో మొదట direct answer చెప్పండి: Java is always pass-by-value. Primitive అయితే primitive value copy అవుతుంది; object అయితే reference value copy అవుతుంది. రెండు references ఒకే object ని refer చేస్తే mutation కనిపిస్తుంది, కానీ parameter ని reassign చేసినా caller reference మారదు. Example అడిగితే మన మూడు experiments లో చివరి రెండు compare చేస్తే confusion వెంటనే clear అవుతుంది.",
          "anchor": "JAVA-INT-001 · Original experiment",
          "status": "Original educational example",
          "lessonId": "JAVA-INT-001-025"
        }
      ]
    }
  },
  "sections": [
    [
      "JAVA-INT-001 · Pass-by-value",
      [
        "Primitive value",
        "Object mutation",
        "Reference reassignment",
        "Conclusion"
      ]
    ]
  ],
  "phases": [
    {
      "name": "01 · Primitive value",
      "ids": [
        "primitive/PrimitiveProof.java#L1-L1",
        "primitive/PrimitiveProof.java#L2-L5",
        "primitive/PrimitiveProof.java#L6-L8",
        "primitive/PrimitiveProof.java#L9-L10",
        "primitive/PrimitiveProof.java#L11-L13",
        "primitive/Terminal.txt#L1-L2",
        "primitive/Terminal.txt#L3-L3"
      ]
    },
    {
      "name": "02 · Object mutation",
      "ids": [
        "mutation/MutationProof.java#L1-L1",
        "mutation/MutationProof.java#L2-L5",
        "mutation/MutationProof.java#L6-L9",
        "mutation/MutationProof.java#L10-L12",
        "mutation/MutationProof.java#L13-L14",
        "mutation/MutationProof.java#L15-L17",
        "mutation/Terminal.txt#L1-L2",
        "mutation/Terminal.txt#L3-L3"
      ]
    },
    {
      "name": "03 · Reference reassignment",
      "ids": [
        "reassignment/ReassignmentProof.java#L1-L1",
        "reassignment/ReassignmentProof.java#L2-L5",
        "reassignment/ReassignmentProof.java#L6-L9",
        "reassignment/ReassignmentProof.java#L10-L13",
        "reassignment/ReassignmentProof.java#L14-L16",
        "reassignment/ReassignmentProof.java#L17-L19",
        "reassignment/Terminal.txt#L1-L2",
        "reassignment/Terminal.txt#L3-L3"
      ]
    },
    {
      "name": "04 · Interview-ready conclusion",
      "ids": [
        "Conclusion.txt#L1-L3",
        "Conclusion.txt#L4-L7"
      ]
    }
  ],
  "edges": [
    {
      "from": "primitive/PrimitiveProof.java#L9-L10",
      "to": "primitive/PrimitiveProof.java#L2-L5",
      "evidence": "modify(number) invokes the declared modify method.",
      "kind": "static source reference",
      "confidence": "high"
    },
    {
      "from": "mutation/MutationProof.java#L6-L9",
      "to": "mutation/MutationProof.java#L2-L5",
      "evidence": "mutate accepts a Box and accesses its field.",
      "kind": "static source reference",
      "confidence": "high"
    },
    {
      "from": "mutation/MutationProof.java#L10-L12",
      "to": "mutation/MutationProof.java#L2-L5",
      "evidence": "new Box(10) invokes the Box constructor.",
      "kind": "static source reference",
      "confidence": "high"
    },
    {
      "from": "mutation/MutationProof.java#L13-L14",
      "to": "mutation/MutationProof.java#L6-L9",
      "evidence": "mutate(original) invokes the mutation method.",
      "kind": "static source reference",
      "confidence": "high"
    },
    {
      "from": "reassignment/ReassignmentProof.java#L6-L9",
      "to": "reassignment/ReassignmentProof.java#L2-L5",
      "evidence": "reassign constructs a new Box.",
      "kind": "static source reference",
      "confidence": "high"
    },
    {
      "from": "reassignment/ReassignmentProof.java#L10-L13",
      "to": "reassignment/ReassignmentProof.java#L2-L5",
      "evidence": "original is initialized with a Box.",
      "kind": "static source reference",
      "confidence": "high"
    },
    {
      "from": "reassignment/ReassignmentProof.java#L14-L16",
      "to": "reassignment/ReassignmentProof.java#L6-L9",
      "evidence": "reassign(original) invokes the reference-rebinding method.",
      "kind": "static source reference",
      "confidence": "high"
    }
  ],
  "events": [
    "file:primitive/PrimitiveProof.java",
    "primitive/PrimitiveProof.java#L1-L1",
    "primitive/PrimitiveProof.java#L2-L5",
    "primitive/PrimitiveProof.java#L6-L8",
    "primitive/PrimitiveProof.java#L9-L10",
    "primitive/PrimitiveProof.java#L11-L13",
    "file:primitive/Terminal.txt",
    "primitive/Terminal.txt#L1-L2",
    "primitive/Terminal.txt#L3-L3",
    "file:mutation/MutationProof.java",
    "mutation/MutationProof.java#L1-L1",
    "mutation/MutationProof.java#L2-L5",
    "mutation/MutationProof.java#L6-L9",
    "mutation/MutationProof.java#L10-L12",
    "mutation/MutationProof.java#L13-L14",
    "mutation/MutationProof.java#L15-L17",
    "file:mutation/Terminal.txt",
    "mutation/Terminal.txt#L1-L2",
    "mutation/Terminal.txt#L3-L3",
    "file:reassignment/ReassignmentProof.java",
    "reassignment/ReassignmentProof.java#L1-L1",
    "reassignment/ReassignmentProof.java#L2-L5",
    "reassignment/ReassignmentProof.java#L6-L9",
    "reassignment/ReassignmentProof.java#L10-L13",
    "reassignment/ReassignmentProof.java#L14-L16",
    "reassignment/ReassignmentProof.java#L17-L19",
    "file:reassignment/Terminal.txt",
    "reassignment/Terminal.txt#L1-L2",
    "reassignment/Terminal.txt#L3-L3",
    "file:Conclusion.txt",
    "Conclusion.txt#L1-L3",
    "Conclusion.txt#L4-L7"
  ],
  "previousReplayEvents": [],
  "legacyReplayEvents": {},
  "legacyIdMap": {},
  "replayVersion": 1,
  "audit": {
    "files": 7,
    "blocks": 25,
    "steps": 32
  },
  "topics": [
    {
      "title": "01 · Primitive value",
      "id": "primitive/PrimitiveProof.java#L1-L1",
      "startStep": 2
    },
    {
      "title": "02 · Object mutation",
      "id": "mutation/MutationProof.java#L1-L1",
      "startStep": 11
    },
    {
      "title": "03 · Reference reassignment",
      "id": "reassignment/ReassignmentProof.java#L1-L1",
      "startStep": 21
    },
    {
      "title": "04 · Interview-ready conclusion",
      "id": "Conclusion.txt#L1-L3",
      "startStep": 31
    }
  ]
};
