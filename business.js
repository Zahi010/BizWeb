// Marketing content and external destinations. No ERP session or customer data.
const config={login:'https://bizflowerp.vercel.app/',demo:'https://bizflowerp.vercel.app/',contactEmail:''}
const galleryItems=[
 [
  "Dashboard",
  [
   [
    "dashboard",
    "Business overview",
    "Compare revenue with expenses and see where applications stand."
   ],
   [
    "activity",
    "Recent activity",
    "Review milestones, pending work and recent payments together."
   ],
   [
    "search",
    "Global search",
    "Find a customer by name without leaving your current page."
   ],
   [
    "notifications",
    "Notifications",
    "Catch new assignments and payment references awaiting attention."
   ]
  ]
 ],
 [
  "CRM",
  [
   [
    "kanban",
    "Lead pipeline",
    "Follow an inquiry across the stages of the sales pipeline."
   ],
   [
    "leads",
    "Lead list",
    "Scan the table to compare open opportunities and their owners."
   ],
   [
    "customers",
    "Customer records",
    "Find the customer behind a service request."
   ],
   [
    "follow",
    "Follow-ups",
    "Check which conversations need a response."
   ],
   [
    "portalcontrol",
    "Portal access control",
    "Review a customer’s portal access and where an administrator can revoke it."
   ]
  ]
 ],
 [
  "Services",
  [
   [
    "services",
    "Applications",
    "Compare priorities and see who is handling each application."
   ],
   [
    "milestones",
    "Case history",
    "Trace status changes and check the files attached to a case."
   ],
   [
    "details",
    "Assignment details",
    "See how the case manager, target date and fees are recorded."
   ],
   [
    "categories",
    "Service catalogue",
    "Review the services your team offers and their fees."
   ]
  ]
 ],
 [
  "Documents",
  [
   [
    "documents",
    "Document vault",
    "Check customer KYC records, verification status and expiry flags in one place."
   ],
   [
    "milestones",
    "Case attachments",
    "See supporting documents alongside the application history."
   ]
  ]
 ],
 [
  "Finance",
  [
   [
    "quotes",
    "Quotations",
    "Review proposed fees before billing a client."
   ],
   [
    "invoices",
    "Invoices",
    "Check which invoices still have a balance due."
   ],
   [
    "payments",
    "Payment records",
    "Match recorded payments with their invoices."
   ],
   [
    "expenses",
    "Expenses",
    "Review spending by date and category."
   ],
   [
    "profit",
    "Profit and loss",
    "Compare income and costs for the selected financial year."
   ]
  ]
 ],
 [
  "Employees",
  [
   [
    "employees",
    "Team directory",
    "Find colleagues and see how responsibilities are divided by role."
   ],
   [
    "tasks",
    "Assignments",
    "Check how work is distributed across the team."
   ]
  ]
 ],
 [
  "Analytics",
  [
   [
    "analysis",
    "Operations report",
    "Compare the sales funnel, overdue balances and team workload."
   ],
   [
    "profit",
    "Financial results",
    "See how expenses affect the bottom line."
   ]
  ]
 ],
 [
  "Client Portal",
  [
   [
    "overview",
    "Client overview",
    "See current applications and billing from the customer’s perspective."
   ],
   [
    "applications",
    "My applications",
    "Check which services are underway."
   ],
   [
    "progress",
    "Application progress",
    "Follow the latest milestones without calling for an update."
   ],
   [
    "vault",
    "My documents",
    "Check the status of submitted documents."
   ],
   [
    "proposals",
    "Proposals",
    "Review the quoted cost of a service."
   ],
   [
    "billing",
    "Invoices and billing",
    "See which invoices still need attention."
   ],
   [
    "reference",
    "Payment reference",
    "See where clients submit a UTR for verification after paying separately."
   ],
   [
    "receipts",
    "Receipts",
    "Look up receipts for recorded payments."
   ],
   [
    "mobile",
    "Mobile overview",
    "Check the client dashboard on a phone."
   ],
   [
    "mobilecases",
    "Mobile applications",
    "Follow service requests on a smaller screen."
   ]
  ]
 ],
 [
  "Portal Access",
  [
   [
    "access",
    "Choose a demo role",
    "Explore the live ERP as an administrator or see what a client sees."
   ]
  ]
 ]
];
const modules=[
 ['CRM','Customer relationships','Keep the next conversation in sight.','Move from inquiry to onboarding without losing the notes, follow-up dates or consultant behind each conversation.','Kanban and table views|Customer history|Follow-ups and ownership','Inquiry received|Call scheduled|Customer onboarded','Website inquiry|Ravi Das · Friday at 10:30|Customer profile created'],
 ['Service Management','Operations centre','Know where every case stands.','See the service category, assigned consultant and complete application history together. Find the milestone that needs attention.','Service categories|Consultant assignments|Six-stage tracking','New|Documents Pending|Under Review|Processing|Waiting for Approval|Completed','Registration · #308|ID requested|Consultant review|Filing prepared|Decision pending|Client updated'],
 ['Document Management','Digital document vault','Give every file a home.','Organize customer KYC files by application. Reviewers can verify a submission or explain why a replacement is needed.','Controlled access|Verification history|Submission status','Submitted|Replacement requested|Resubmitted|Verified','Identity proof|Expired sample|Updated copy received|Linked to case #308'],
 ['Finance','Financial command centre','Follow the money.','Turn quotations into GST invoices. Check the client’s UTR, record the payment and issue a receipt. Track expenses and outstanding balances across the April–March year.','GST calculations|UTR verification|Profit and loss','Quotation Q-52|Invoice BF-108|UTR reviewed|Payment recorded|Financial report','₹18,000 + 18% GST|₹21,240 outstanding|Reference matched|Receipt R-108 · ₹0 due|₹15,000 profit after ₹3,000 costs'],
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
 ['Corporate service providers',7,'Coordinate recurring work','Keep client records, filing history and receivables in view across the team.'],
 ['Business setup consultancies',0,'Follow up on every inquiry','Assign the consultation, record the next call and turn an accepted proposal into a service case.'],
 ['Company formation agencies',1,'Track registration milestones','See which registrations need documents and which are waiting for approval.'],
 ['Document clearing centres',2,'Reduce repeat submissions','Keep files with the right customer and explain exactly which document needs replacement.'],
 ['Regulatory compliance providers',4,'See pending filings','Review application status and assign outstanding work to the right consultant.'],
 ['Professional consultancy firms',3,'Connect work with billing','Quote for an engagement, issue an invoice and reconcile the payment reference.'],
 ['Typing and business service centres',5,'Handle walk-in requests','Record each application once and give customers a place to check progress and collect receipts.']]
const rs=v=>'₹'+Math.round(v).toLocaleString('en-IN')
let still=matchMedia('(prefers-reduced-motion:reduce)').matches

