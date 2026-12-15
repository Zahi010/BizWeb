// Marketing content and external destinations. No ERP session or customer data.
const config={login:'https://bizflowerp.vercel.app/',demo:'https://bizflowerp.vercel.app/',contactEmail:''}
const galleryItems=[
 ['Portal access','portal.webp','Actual ERP capture · Choose a demo role under “Explore Demo Environment” or sign in with your account.'],
 ['Administrator dashboard','','See revenue, open cases and workload in the executive overview.'],
 ['CRM','','Follow inquiries through the lead pipeline and customer history.'],
 ['Service management','','Inspect the consultant and six application milestones.'],
 ['Documents','','Check KYC submissions, verification and rejection reasons.'],
 ['Finance','','Review quotes, GST invoices, payment references and receipts.'],
 ['Reports & analytics','','Compare income and expenses across the Indian financial year.'],
 ['Client portal','','Check service progress and billing from the customer’s side.']]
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
const perspectives=[
 ['Administrator','Executive view','₹18,000 revenue','Review income before GST and the updated outstanding balance.'],
 ['Manager','Operations view','Case #308 complete','Review the completed application and team workload.'],
 ['Accountant','Finance view','₹0 outstanding','Invoice BF-108 is paid. The receipt is linked to the payment.'],
 ['Consultant','Assigned work','Registration complete','Check the service history and the customer’s latest milestone.'],
 ['Client','My portal','Receipt R-108','See the payment confirmation and open the receipt for your own case.']]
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

