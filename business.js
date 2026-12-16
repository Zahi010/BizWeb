// Marketing content and external destinations. No ERP session or customer data.
const config={login:'https://bizflowerp.vercel.app/',demo:'https://bizflowerp.vercel.app/',contactEmail:''}
const galleryItems=[
  [
    "Dashboard",
    [
      [
        "dashboard",
        "Business overview",
        "See what clients owe and which cases need attention."
      ]
    ]
  ],
  [
    "CRM",
    [
      [
        "kanban",
        "Lead pipeline",
        "Spot stalled inquiries before the next follow-up."
      ],
      [
        "customers",
        "Customers",
        "Find the right contact before you call."
      ],
      [
        "portalcontrol",
        "Client profile",
        "Review a client’s applications and invoices together."
      ]
    ]
  ],
  [
    "Services",
    [
      [
        "services",
        "Applications",
        "Check who owns each case and where it stands."
      ],
      [
        "milestones",
        "Case timeline",
        "Trace the steps behind the latest status update."
      ]
    ]
  ],
  [
    "Documents",
    [
      [
        "documents",
        "Document vault",
        "Find client files and check their verification status."
      ],
      [
        "milestones",
        "Verified files",
        "Check which supporting documents have cleared review."
      ]
    ]
  ],
  [
    "Finance",
    [
      [
        "quotes",
        "Quotations",
        "See which proposals are waiting for a decision."
      ],
      [
        "invoices",
        "Invoices",
        "Identify unpaid balances before following up."
      ],
      [
        "payments",
        "Payments",
        "Match recorded payments to the right invoices."
      ]
    ]
  ],
  [
    "Employees",
    [
      [
        "employees",
        "Employee directory",
        "Find the right person by department and role."
      ]
    ]
  ],
  [
    "Analytics",
    [
      [
        "analysis",
        "Operations",
        "Compare lead progress, service demand and team workload."
      ],
      [
        "profit",
        "Profit & loss",
        "See how expenses affect earnings over the financial year."
      ]
    ]
  ],
  [
    "Client Portal",
    [
      [
        "overview",
        "Client dashboard",
        "Clients can check their cases and bills in one visit."
      ],
      [
        "mobile",
        "Mobile view",
        "Clients can catch up on progress from their phone."
      ]
    ]
  ]
];
const modules=[
 ['CRM','Customer relationships','Keep the next conversation in sight.','Move from inquiry to onboarding without losing the notes, follow-up dates or consultant behind each conversation.','Kanban and table views|Customer history|Follow-ups and ownership','Inquiry received|Call scheduled|Customer onboarded','Website inquiry|Ravi Das · Friday at 10:30|Customer profile created'],
 ['Service Management','Operations centre','Know where every case stands.','See the service category, assigned consultant and complete application history together. Find the milestone that needs attention.','Service categories|Consultant assignments|Six-stage tracking','New|Documents Pending|Under Review|Processing|Waiting for Approval|Completed','Registration · #308|ID requested|Consultant review|Filing prepared|Decision pending|Client updated'],
 ['Document Management','Digital document vault','Give every file a home.','Organize customer KYC files by application. Reviewers can verify a submission or explain why a replacement is needed.','Controlled access|Verification history|Submission status','Submitted|Replacement requested|Resubmitted|Verified','Identity proof|Expired sample|Updated copy received|Linked to case #308'],
 ['Finance','Financial command centre','Follow the money.','Turn quotations into GST invoices. Check the client’s bank transfer reference, record the payment and issue a receipt. Track expenses and outstanding balances across the April–March year.','GST calculations|UTR verification|Profit and loss','Quotation Q-52|Invoice BF-108|UTR reviewed|Payment recorded|Financial report','₹18,000 + 18% GST|₹21,240 outstanding|Reference matched|Receipt R-108 · ₹0 due|₹15,000 profit after ₹3,000 costs'],
 ['Reports & Analytics','Business intelligence','See what changed.','Follow revenue, expenses and profit alongside outstanding payments and application statistics. Compare periods to spot where work or collections slow down.','Revenue trends|Expense analysis|Application statistics','Revenue|Expenses|Profit|Outstanding','₹18,000|₹3,000|₹15,000|₹0'],
 ['Client Portal','Customer experience','Keep clients in the loop.','Clients see milestones, their consultant and the next document request. They can review proposals, submit payment references and return for receipts.','Document submission|Quotes and invoices|Notifications','Application received|Document requested|Proposal ready|Under review|Invoice received|UTR submitted|Payment confirmed','Consultant · Ravi Das|Submit identity proof|Quote Q-52 · ₹21,240|ID verified · Milestone 3 of 6|Invoice BF-108|Awaiting verification|Receipt R-108 available'],
 ['Employee Management','Workforce centre','See who owns the work.','Use the employee directory to match applications with consultants. Compare open workloads and coordinate responsibilities between departments.','Staff profiles|Role permissions|Workload visibility','Operations|Consultancy|Finance','Neha Rao · Manager|Ravi Das · Consultant|Mira Paul · Accountant'],
 ['Headquarters','Business command centre','The business at a glance.','Review revenue, expenses, staff workloads and application progress together. Follow recent activity from first inquiry through final receipt.','Executive overview|Team activity|Operational insights','Applications|Consultants|Revenue|Costs','1 case completed|Ravi Das · 1 closed|₹18,000 before GST|₹3,000 filing costs']
]
const names=modules.map(m=>m[0]),short=['CRM','Services','Documents','Finance','Analytics','Client Portal','Team','HQ']
const tourSteps=[
 ['Connected business','A new company takes shape.','Apex Ventures needs help with registration. Follow the case across BizFlow.','Inquiry · Company formation'],
 ['Relationships','A conversation becomes a case.','Ravi schedules a call and converts the lead. The notes stay with the customer.','Inquiry → Follow-up → Customer'],
 ['Service operations','Everyone knows the next step.','Ravi coordinates the registration. Each milestone shows the team what still needs attention.','New · Documents pending · Under review · Processing · Waiting for approval · Completed'],
 ['Document management','One place for every file.','A reviewer requests a replacement ID. The new copy is verified and linked to application #308.','Submitted → Replaced → Verified'],
 ['Finance','From quote to receipt.','A fee of ₹18,000 plus ₹3,240 GST becomes an invoice. Finance checks the reference and records payment.','Q-52 → BF-108 → Paid · ₹21,240'],
 ['Client experience','An answer without a call.','The client checks progress on desktop and finds the payment confirmation on mobile.','Receipt R-108 · ₹0 outstanding'],
 ['Business intelligence','The whole case comes into focus.','With GST excluded, ₹18,000 in revenue less ₹3,000 in costs leaves ₹15,000 in profit.','1 completed case · ₹15,000 profit']]
const industries=[
  [
    "Corporate Services",
    0,
    "Client records · Billing",
    "Who can answer a client’s question when their consultant is away?",
    "Use the client record to find the assigned consultant, check filing documents and explain an outstanding invoice."
  ],
  [
    "Business Setup",
    1,
    "Onboarding · Applications",
    "A registration can stall over one missing file.",
    "Follow each company from onboarding through registration. Check documents and see which step needs attention."
  ],
  [
    "Document Clearing",
    3,
    "Collection · Verification",
    "Which files still need a check?",
    "Keep submissions with the right client, review verification status and let clients follow progress in the portal."
  ],
  [
    "Typing & E-Service Centres",
    6,
    "Applications · Billing",
    "A returning customer needs a copy of last month’s paperwork.",
    "Find their previous service requests, supporting files and invoices without starting a fresh record."
  ],
  [
    "Visa & Immigration",
    7,
    "Case tracking · Assignments",
    "Clients want a progress update between appointments.",
    "Assign a consultant, organize supporting documents and share the latest case status through the client portal."
  ],
  [
    "Compliance Services",
    4,
    "Review · Case history",
    "A new consultant picks up a filing mid-review.",
    "Keep the supporting records and application history together so the next reviewer can pick up where work stopped."
  ],
  [
    "Tax & Registration Services",
    5,
    "GST invoices · Payments",
    "The registration is complete. Has the client paid?",
    "Check the client’s service record, issue a GST invoice and match a recorded payment to the balance."
  ],
  [
    "Attestation & Documentation",
    2,
    "Verification · Completion",
    "Several documents arrive for the same client.",
    "Group files by client, review verification status and track each service request through completion."
  ]
]
const rs=v=>'₹'+Math.round(v).toLocaleString('en-IN')
let still=matchMedia('(prefers-reduced-motion:reduce)').matches

