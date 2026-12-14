export const packages = [
  {
    id: "build",
    serviceType: "Build",
    previousIds: ["business-website", "web-app"],
    stage: "Build",
    title: "Website Design, Custom Web Apps & SaaS MVPs",
    outcome: "Give prospects a clear way to enquire or get a first release in front of users.",
    description:
      "Website design and redesign, landing page development, customer portals, internal dashboards, and SaaS MVP development.",
    deliverables: ["Service pages and landing pages", "CMS setup and lead capture", "Customer portals and dashboards", "APIs and databases", "User roles and permissions", "Launch and handover"],
    action: "Discuss a Build",
    prompt: "What would you like to build, and who’s it for?",
  },
  {
    id: "workflow-integration",
    serviceType: "Integrate",
    stage: "Connect",
    title: "CRM & Ecommerce Integrations",
    outcome: "Send enquiries to sales and orders to fulfilment without copying details by hand.",
    description:
      "CRM lead routing, Shopify order sync, payment integration, and delivery estimates at checkout.",
    deliverables: ["Lead routing and CRM sync", "Shopify and checkout", "Payment integration", "Workflow automation", "Custom APIs"],
    action: "Discuss an Integration",
    prompt: "What would you like to connect or automate?",
  },
  {
    id: "fix-support",
    serviceType: "Fix/Support",
    previousIds: ["app-rescue", "ongoing-development"],
    stage: "Fix / Support",
    title: "Website Fixes, Performance Improvements & Maintenance",
    outcome: "Help customers enquire or finish checkout, and keep campaign pages up to date.",
    description:
      "Page speed improvements, form and checkout repair, bug fixes, and ongoing maintenance for websites and web apps.",
    deliverables: ["Website and app audits", "Page speed and bug fixes", "Form and checkout repair", "Campaign page updates", "Feature completion and development", "Software updates and release support"],
    action: "Discuss Fixes or Support",
    prompt: "What would you like fixed or improved? A link helps.",
  },
] as const;

export const audiences = [
  {
    title: "Small businesses and service firms",
    copy: "Your services have changed, and prospects still land on pages that describe the old business. A website redesign can show what you offer now and give them a clear way to enquire.",
  },
  {
    title: "Marketing teams and agencies",
    copy: "Campaign edits wait in a queue, and new enquiries still need forwarding. Give your team landing pages they can update and route enquiries straight to sales.",
  },
  {
    title: "Ecommerce teams",
    copy: "Shoppers reach checkout and still can’t tell when their order will arrive. Show a delivery estimate there and send Shopify order details to the tools your fulfilment team uses.",
  },
  {
    title: "Startups and product teams",
    copy: "You need to see customers use the product before committing to a full build. Put the first workflow in front of them with a SaaS MVP or customer portal.",
  },
] as const;

export const projectCopy: Record<string, { category: string; title: string; challenge: string; delivery: string }> = {
  "delivery-intelligence-the-sleep-company": {
    category: "Ecommerce · Delivery API",
    title: "More accurate delivery dates at checkout",
    challenge: "The Sleep Company needed checkout delivery dates its operations team could stand behind. Stock, warehouse, and courier data lived in separate systems.",
    delivery: "A single delivery-date API gave operations one place to validate, update, and restore delivery rules. I led the backend work that brought those inputs together.",
  },
  "leads-management-the-sleep-company": {
    category: "Ecommerce · Lead Capture & Integrations",
    title: "Lead activity moved out of spreadsheets",
    challenge: "The Sleep Company’s marketing and sales teams relied on spreadsheets and disconnected tools to capture and pass along lead activities.",
    delivery: "Marketing, sales, and analytics received consistent lead-activity records in their existing tools. I built the service that stored and routed the records and looked up the nearest store where applicable.",
  },
  horecah: {
    category: "Startup · Payments & Notifications",
    title: "Razorpay and push notifications for launch",
    challenge: "Horecah needed to release payments and push notifications across web, Android, and iOS for its hospitality hiring platform.",
    delivery: "I shipped Razorpay checkout with backend verification and push notifications that opened the right screen. Both features launched across web, Android, and iOS in the shared React and Capacitor app.",
  },
};

export const capabilities = [
  ["Websites & app interfaces", "Responsive pages, portals, and dashboards give customers and staff a way to finish tasks on phone or desktop. Built with React, Next.js, and TypeScript."],
  ["Backend & databases", "Role-based access gives people the records and tools they need. Node.js and NestJS handle APIs with PostgreSQL or MongoDB for storage."],
  ["Third-party integrations", "CRM, Shopify, and payment integrations route enquiries, orders, and payments using REST APIs, GraphQL, or event-driven workflows."],
  ["Deployment & maintenance", "Deployment on AWS or GCP with CI/CD and monitoring helps your team release updates and spot production issues."],
] as const;
